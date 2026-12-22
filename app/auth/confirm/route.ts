import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '../../../lib/supabase/server';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const token_hash = url.searchParams.get('token_hash');
  const type = url.searchParams.get('type');

  if (!token_hash || type !== 'recovery') {
    return NextResponse.redirect(new URL('/admin/login?error=invalid_recovery_link', url.origin));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ token_hash, type: 'recovery' });

  if (error) {
    return NextResponse.redirect(new URL('/admin/login?error=expired_recovery_link', url.origin));
  }

  return NextResponse.redirect(new URL('/admin/reset-password', url.origin));
}
