import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';
function env(name: string) { const value = process.env[name]; if (!value) throw new Error('Missing server environment variable: ' + name); return value; }

async function getToken() {
  const production = env('PHONEPE_ENV').toUpperCase() === 'PRODUCTION';
  const url = production ? 'https://api.phonepe.com/apis/identity-manager/v1/oauth/token' : 'https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token';
  const form = new URLSearchParams({ client_id: env('PHONEPE_CLIENT_ID'), client_version: env('PHONEPE_CLIENT_VERSION'), client_secret: env('PHONEPE_CLIENT_SECRET'), grant_type: 'client_credentials' });
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form, cache: 'no-store' });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) throw new Error('PhonePe authentication failed.');
  return { token: data.access_token as string, base: production ? 'https://api.phonepe.com/apis/pg' : 'https://api-preprod.phonepe.com/apis/pg-sandbox' };
}

export async function GET(request: NextRequest) {
  try {
    const orderId = request.nextUrl.searchParams.get('orderId') || '';
    if (!/^JUMP-[A-Z0-9-]{10,60}$/.test(orderId)) return NextResponse.json({ error: 'Invalid order reference.' }, { status: 400 });
    const supabase = createSupabaseClient(env('NEXT_PUBLIC_SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: transactions, error } = await supabase.from('payment_transactions').select('id,booking_id,amount,status').eq('gateway', 'phonepe').eq('gateway_order_id', orderId);
    if (error || !transactions?.length) return NextResponse.json({ error: 'Booking reference not found.' }, { status: 404 });
    const depositAmount = transactions.reduce((sum, row) => sum + Number(row.amount), 0);
    const { data: bookingRows, error: bookingError } = await supabase.from('bookings').select('id,total_amount').in('id', transactions.map((row) => row.booking_id));
    if (bookingError || !bookingRows?.length) throw new Error('Could not load booking totals for payment verification.');
    const totalAmount = bookingRows.reduce((sum, row) => sum + Number(row.total_amount), 0);
    const expectedPaise = Math.round(depositAmount * 100);
    const { token, base } = await getToken();
    const response = await fetch(base + '/checkout/v2/order/' + encodeURIComponent(orderId) + '/status?details=true', {
      headers: { 'Authorization': 'O-Bearer ' + token, 'Content-Type': 'application/json' }, cache: 'no-store',
    });
    const statusData = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error('Could not verify the payment with PhonePe. Please refresh in a moment.');
    const state = String(statusData.state || 'PENDING').toUpperCase();
    const returnedAmount = Number(statusData.amount);
    if (state === 'COMPLETED') {
      if (!Number.isFinite(returnedAmount) || returnedAmount !== expectedPaise) {
        return NextResponse.json({ state: 'PENDING', message: 'Payment is being checked. Please contact support if the status does not update.' });
      }
      const now = new Date().toISOString();
      const { error: updateError } = await supabase.from('payment_transactions').update({ status: 'paid', paid_at: now, notes: 'PhonePe payment verified via Order Status API' }).eq('gateway', 'phonepe').eq('gateway_order_id', orderId);
      if (updateError) throw new Error('Payment was received but booking records need reconciliation. Contact support with your order reference.');
      return NextResponse.json({ state: 'COMPLETED', orderId, depositAmount, totalAmount, balanceAmount: Math.max(0, totalAmount - depositAmount) });
    }
    if (state === 'FAILED') {
      await supabase.from('payment_transactions').update({ status: 'failed', notes: 'PhonePe reported payment failure' }).eq('gateway', 'phonepe').eq('gateway_order_id', orderId).eq('status', 'pending');
      return NextResponse.json({ state: 'FAILED', orderId });
    }
    return NextResponse.json({ state: 'PENDING', orderId });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to verify payment.' }, { status: 502 });
  }
}
