import { supabase } from './client';

export type SignUpPayload = {
  email?: string;
  phone?: string;
  password?: string;
  locale: string;
};

export async function signUp({ email, phone, password, locale }: SignUpPayload) {
  if (email) {
    return supabase.auth.signUp({
      email,
      password: password ?? '',
      options: {
        data: { preferred_locale: locale }
      }
    });
  }

  if (phone) {
    return supabase.auth.signInWithOtp({
      phone,
      options: {
        shouldCreateUser: true,
        data: { preferred_locale: locale }
      }
    });
  }

  throw new Error('Email or phone is required.');
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signInWithPhone(phone: string) {
  return supabase.auth.signInWithOtp({ phone });
}

export async function verifyPhoneOtp(phone: string, token: string) {
  return supabase.auth.verifyOtp({
    phone,
    token,
    type: 'sms'
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}
