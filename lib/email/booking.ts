import nodemailer from 'nodemailer';

const FROM_NAME = 'Jumping.in';
const ADMIN_EMAIL = process.env.BOOKING_NOTIFICATION_EMAIL || process.env.GMAIL_SENDER_EMAIL || 'indiajumping.in@gmail.com';

function requiredEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error('Missing email configuration: ' + name);
  return value;
}
function escapeHtml(value: unknown) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] || char);
}
function money(value: unknown) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(value || 0));
}
function transporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user: requiredEnv('GMAIL_SENDER_EMAIL'), pass: requiredEnv('GMAIL_APP_PASSWORD').replace(/\s/g, '') },
  });
}
export type BookingEmailItem = {
  bookingCode: string | number; activityName: string; activityDate: string;
  quantity: number; totalAmount: number; paidAmount: number; balanceAmount: number;
};
export async function sendBookingEmails(input: {
  customerName: string; customerEmail: string | null; customerPhone: string; orderId: string; items: BookingEmailItem[];
}) {
  const mailer = transporter();
  const rows = input.items.map((item) =>
    '<tr><td style="padding:10px;border-bottom:1px solid #ddd">' + escapeHtml(item.activityName) +
    '<br><small>' + escapeHtml(item.activityDate) + ' · ' + escapeHtml(item.quantity) + ' guest(s)</small></td>' +
    '<td style="padding:10px;text-align:right;border-bottom:1px solid #ddd">' + money(item.totalAmount) + '</td></tr>'
  ).join('');
  const total = input.items.reduce((sum, item) => sum + item.totalAmount, 0);
  const paid = input.items.reduce((sum, item) => sum + item.paidAmount, 0);
  const balance = input.items.reduce((sum, item) => sum + item.balanceAmount, 0);
  const ref = escapeHtml(input.orderId);
  const customerHtml = '<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#202124"><h1>Payment confirmed</h1><p>Hi ' + escapeHtml(input.customerName) + ',</p><p>We have verified your payment with PhonePe. Your booking request is recorded; our team will contact you to confirm activity availability and final arrangements.</p><table style="width:100%;border-collapse:collapse">' + rows + '</table><p><b>Booking total:</b> ' + money(total) + '<br><b>Paid online:</b> ' + money(paid) + '<br><b>Balance at activity location:</b> ' + money(balance) + '</p><p><b>Payment reference:</b> ' + ref + '</p><p>Need help? WhatsApp +91 78895 87969.</p><p>— Team Jumping.in</p></div>';
  const adminHtml = '<div style="font-family:Arial,sans-serif;color:#202124"><h2>New paid booking · Jumping.in</h2><p><b>Customer:</b> ' + escapeHtml(input.customerName) + '<br><b>Phone:</b> ' + escapeHtml(input.customerPhone) + '<br><b>Email:</b> ' + escapeHtml(input.customerEmail || 'Not provided') + '<br><b>Payment reference:</b> ' + ref + '</p><table style="width:100%;border-collapse:collapse">' + rows + '</table><p><b>Total:</b> ' + money(total) + ' · <b>Paid:</b> ' + money(paid) + ' · <b>Balance:</b> ' + money(balance) + '</p><p>Confirm availability and contact the customer.</p></div>';
  const from = { name: FROM_NAME, address: requiredEnv('GMAIL_SENDER_EMAIL') };
  const results = await Promise.allSettled([
    input.customerEmail ? mailer.sendMail({ from, to: input.customerEmail, replyTo: ADMIN_EMAIL, subject: 'Payment confirmed · Jumping.in · ' + input.orderId, html: customerHtml, text: 'Your Jumping.in payment is confirmed. Reference: ' + input.orderId + '. Our team will contact you to confirm availability.' }) : Promise.resolve(null),
    mailer.sendMail({ from, to: ADMIN_EMAIL, subject: 'New paid booking · ' + input.orderId, html: adminHtml, text: 'New paid booking ' + input.orderId + '. Customer: ' + input.customerName + ', phone: ' + input.customerPhone + ', paid: ' + money(paid) }),
  ]);
  if (results.some((result) => result.status === 'rejected')) throw new Error('One or more booking notification emails could not be sent.');
  return { customerEmailSent: Boolean(input.customerEmail), adminEmailSent: true };
}
