import { supabase } from './client';
import type { ProfilePayload, UserProfile } from './types';

export async function getCurrentProfile() {
  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { profile: null as UserProfile | null, user: null, error: authError };
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('id,display_name,city,country,avatar_url,created_at,updated_at')
    .eq('id', user.id)
    .single();

  return { profile: (data as UserProfile | null) ?? null, user, error };
}

export async function upsertCurrentProfile(payload: ProfilePayload) {
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User is not authenticated.');
  }

  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: user.id,
        display_name: payload.display_name,
        city: payload.city,
        country: payload.country,
        avatar_url: payload.avatar_url ?? null,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'id' }
    )
    .select('id,display_name,city,country,avatar_url,created_at,updated_at')
    .single();

  if (error) throw error;

  return data as UserProfile;
}

export async function uploadAvatar(file: File) {
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('User is not authenticated.');
  }

  const extension = file.name.split('.').pop() ?? 'jpg';
  const path = `${user.id}/avatar-${Date.now()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(path, file, { upsert: true });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from('avatars').getPublicUrl(path);
  return data.publicUrl;
}
