import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

export const runtime = 'nodejs';

type CartItem = { id: string; quantity: number; date: string; time?: string; bungeeTime?: string; raftingTime?: string; name?: string; price?: number; detail?: string };
const CATALOG: Record<string, { name: string; price: number }> = {
  'bungee-230': { name: '230-Metre Bungee Jump', price: 5499 },
  'bungee-55-solo': { name: '55-Metre Bungee Jump — Solo', price: 2200 },
  'bungee-55-couple': { name: '55-Metre Bungee Jump — Couple', price: 3999 },
  'freestyle-bungee-160': { name: '160-Foot Freestyle Bungee Jump', price: 1999 },
  'rafting-12-km': { name: '12 KM River Rafting', price: 1190 },
  'rafting-16-km': { name: '16 KM River Rafting', price: 1490 },
  'rafting-26-km': { name: '26 KM River Rafting', price: 2390 },
  'bungee-rafting-combo': { name: 'Bungee + 16 KM River Rafting Combo', price: 3999 },
};

function env(name: string) { const value = process.env[name]; if (!value) throw new Error('Missing server environment variable: ' + name); return value; }
function validDate(value: string) { return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= new Date().toISOString().slice(0, 10); }

async function getPhonePeToken() {
  const production = env('PHONEPE_ENV').toUpperCase() === 'PRODUCTION';
  const url = production ? 'https://api.phonepe.com/apis/identity-manager/v1/oauth/token' : 'https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token';
  const form = new URLSearchParams({
    client_id: env('PHONEPE_CLIENT_ID'),
    client_version: env('PHONEPE_CLIENT_VERSION'),
    client_secret: env('PHONEPE_CLIENT_SECRET'),
    grant_type: 'client_credentials',
  });
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form, cache: 'no-store' });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) throw new Error('PhonePe authentication failed. Check the server credentials and environment mode.');
  return { token: data.access_token as string, base: production ? 'https://api.phonepe.com/apis/pg' : 'https://api-preprod.phonepe.com/apis/pg-sandbox' };
}

export async function POST(request: NextRequest) {
  let createdBookingIds: string[] = [];
  let createdCustomerId: string | null = null;
  try {
    const body = await request.json();
    const fullName = String(body.name || '').trim().slice(0, 120);
    const phone = String(body.phone || '').replace(/[^\d+]/g, '').slice(0, 16);
    const digits = phone.replace(/\D/g, '');
    const email = String(body.email || '').trim().slice(0, 254) || null;
    const extraNotes = String(body.notes || '').trim().slice(0, 1000);
    const paymentMode = body.paymentMode === 'full' ? 'full' : 'advance';
    const items = body.items as CartItem[];
    if (fullName.length < 2 || digits.length < 10 || digits.length > 13) return NextResponse.json({ error: 'Enter a valid name and mobile number.' }, { status: 400 });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    if (!Array.isArray(items) || items.length < 1 || items.length > 12) return NextResponse.json({ error: 'Your cart is empty or contains too many items.' }, { status: 400 });

    const normalizedItems = items.map((item) => {
      const product = CATALOG[item.id];
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20 || !validDate(String(item.date || ''))) throw new Error('One or more cart items have invalid details. Please review the dates and quantities.');
      const isCombo = item.id === 'bungee-rafting-combo';
      const isRafting = item.id.startsWith('rafting-');
      const selectedTimes = isCombo ? [item.bungeeTime, item.raftingTime] : [item.time];
      if (selectedTimes.some((time) => typeof time !== 'string' || !time)) throw new Error('Please select a time for every activity.');
      const allowedBungee = ['09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM'];
      const allowedRafting = ['08:30 AM','11:00 AM','02:30 PM'];
      if (isCombo && (!allowedBungee.includes(String(item.bungeeTime)) || !allowedRafting.includes(String(item.raftingTime)))) throw new Error('Choose a valid bungee and rafting time.');
      if (isRafting && !allowedRafting.includes(String(item.time))) throw new Error('Choose a valid rafting departure.');
      if (!isCombo && !isRafting && !allowedBungee.includes(String(item.time))) throw new Error('Choose a valid bungee time.');
      return { id: item.id, name: product.name, price: product.price, quantity, date: item.date, time: isCombo ? 'Bungee: ' + item.bungeeTime + ' | Rafting: ' + item.raftingTime : String(item.time), detail: String(item.detail || '').slice(0, 200) };
    });
    const totalRupees = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalPaise = totalRupees * 100;
    const amountPaise = paymentMode === 'full' ? totalPaise : Math.round(totalPaise * 0.10);
    if (!Number.isSafeInteger(totalPaise) || !Number.isSafeInteger(amountPaise) || amountPaise < 100) return NextResponse.json({ error: 'Invalid advance payment amount.' }, { status: 400 });

    const supabase = createSupabaseClient(env('NEXT_PUBLIC_SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false, autoRefreshToken: false } });
    const normalizedPhone = digits.length === 10 ? '91' + digits : digits;
    const customerPayload = {
      full_name: fullName, phone, email, country: 'India',
      notes: extraNotes || null,
    };
    // Resolve an existing customer first; this avoids fragile PostgREST upsert
    // conflict-target inference when the unique search_phone index is present
    // without a separately named table constraint.
    const { data: existingCustomer, error: lookupError } = await supabase
      .from('customers').select('id').eq('search_phone', normalizedPhone).maybeSingle();
    if (lookupError) {
      console.error('Jumping.in customer lookup failed', { code: lookupError.code, message: lookupError.message, details: lookupError.details, hint: lookupError.hint });
      throw new Error('We could not access the customer record. Please try again shortly.');
    }
    let customerId = existingCustomer?.id as string | undefined;
    if (customerId) {
      const { error: updateCustomerError } = await supabase.from('customers').update(customerPayload).eq('id', customerId);
      if (updateCustomerError) {
        console.error('Jumping.in customer update failed', { code: updateCustomerError.code, message: updateCustomerError.message, details: updateCustomerError.details, hint: updateCustomerError.hint });
        throw new Error('We could not update your customer details. Please try again.');
      }
    } else {
      const { data: insertedCustomer, error: insertCustomerError } = await supabase.from('customers').insert(customerPayload).select('id').single();
      if (insertCustomerError || !insertedCustomer) {
        console.error('Jumping.in customer insert failed', { code: insertCustomerError?.code, message: insertCustomerError?.message, details: insertCustomerError?.details, hint: insertCustomerError?.hint });
        // A simultaneous checkout may have created the same phone record.
        if (insertCustomerError?.code === '23505') {
          const { data: racedCustomer, error: racedLookupError } = await supabase.from('customers').select('id').eq('search_phone', normalizedPhone).maybeSingle();
          if (racedLookupError || !racedCustomer) throw new Error('Could not save customer details. Please try again.');
          customerId = racedCustomer.id;
          const { error: retryUpdateError } = await supabase.from('customers').update(customerPayload).eq('id', customerId);
          if (retryUpdateError) throw new Error('We could not update your customer details. Please try again.');
        } else {
          throw new Error('Could not save customer details. Please check your details and try again.');
        }
      } else customerId = insertedCustomer.id;
    }
    if (!customerId) throw new Error('Could not save customer details. Please try again.');
    createdCustomerId = customerId;

    const merchantOrderId = 'JUMP-' + Date.now().toString(36).toUpperCase() + '-' + randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase();
    const bookings = normalizedItems.map((item) => ({
      customer_id: customerId, activity_name: item.name, activity_date: item.date, quantity: item.quantity,
      unit_price: item.price, total_amount: item.price * item.quantity, discount_amount: 0,
      amount_paid: 0, booking_status: 'inquiry',
      payment_status: 'pending', source: 'website_phonepe', notes: [item.detail, 'Preferred time: ' + item.time, extraNotes].filter(Boolean).join('\n').slice(0, 1500),
    }));
    const { data: bookingRows, error: bookingError } = await supabase.from('bookings').insert(bookings).select('id,total_amount');
    if (bookingError || !bookingRows || bookingRows.length !== bookings.length) {
      console.error('Jumping.in booking insert failed', {
        code: bookingError?.code || null,
        message: bookingError?.message || null,
        details: bookingError?.details || null,
        hint: bookingError?.hint || null,
        expectedRows: bookings.length,
        returnedRows: bookingRows?.length || 0,
      });
      throw new Error('We could not create your booking record. Please try again shortly. If this continues, contact our booking team.');
    }
    createdBookingIds = bookingRows.map((row) => row.id);

    const transactions = bookingRows.map((row) => ({
      booking_id: row.id, amount: paymentMode === 'full' ? Number(row.total_amount) : Math.round(Number(row.total_amount) * 10) / 100, method: 'phonepe', status: 'pending',
      gateway: 'phonepe', gateway_order_id: merchantOrderId, notes: (paymentMode === 'full' ? '100% full payment' : '10% booking advance') + ' · PhonePe Standard Checkout v2',
    }));
    const { error: transactionError } = await supabase.from('payment_transactions').insert(transactions);
    if (transactionError) {
      console.error('Jumping.in payment transaction insert failed', { code: transactionError.code, message: transactionError.message, details: transactionError.details, hint: transactionError.hint });
      throw new Error('Could not initialise the payment record. Please try again.');
    }

    const { token, base } = await getPhonePeToken();
    const redirectUrl = 'https://jumping.co.in/payment/return?orderId=' + encodeURIComponent(merchantOrderId);
    const payResponse = await fetch(base + '/checkout/v2/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'O-Bearer ' + token },
      body: JSON.stringify({
        merchantOrderId, amount: amountPaise, expireAfter: 900,
        paymentFlow: { type: 'PG_CHECKOUT', message: paymentMode === 'full' ? 'Full booking payment for Jumping.in' : '10% booking advance for Jumping.in', merchantUrls: { redirectUrl } },
        metaInfo: { udf1: customerId, udf2: 'Jumping.in website booking' },
        prefillUserLoginDetails: { phoneNumber: normalizedPhone.slice(-10) },
      }),
      cache: 'no-store',
    });
    const payData = await payResponse.json().catch(() => ({}));
    const checkoutUrl = typeof payData.redirectUrl === 'string' ? payData.redirectUrl : '';
    let checkoutHost = '';
    try { checkoutHost = new URL(checkoutUrl).hostname.toLowerCase(); } catch {}
    const trustedPhonePeHost = checkoutHost === 'phonepe.com' || checkoutHost.endsWith('.phonepe.com') || checkoutHost === 'phonepe.in' || checkoutHost.endsWith('.phonepe.in');
    if (!payResponse.ok || !checkoutUrl || !checkoutUrl.startsWith('https://') || !trustedPhonePeHost) {
      console.error('PhonePe checkout creation failed', { status: payResponse.status, code: payData.code || null, message: payData.message || null });
      throw new Error('PhonePe could not create a secure checkout session. Please try again in a moment.');
    }
    return NextResponse.json({ redirectUrl: checkoutUrl, orderId: merchantOrderId, totalAmount: totalRupees, paidAmount: amountPaise / 100, paymentMode, balanceAmount: (totalPaise - amountPaise) / 100 });
  } catch (error) {
    if (createdBookingIds.length) {
      try {
        const supabase = createSupabaseClient(env('NEXT_PUBLIC_SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false, autoRefreshToken: false } });
        await supabase.from('payment_transactions').delete().in('booking_id', createdBookingIds);
        await supabase.from('bookings').delete().in('id', createdBookingIds);
      } catch {}
    }
    const message = error instanceof Error ? error.message : 'Unable to start checkout. Please try again.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
