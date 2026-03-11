export type UserProfile = {
  id: string;
  display_name: string;
  city: string;
  country: string;
  avatar_url: string | null;
  created_at?: string;
  updated_at?: string;
};

export type ProfilePayload = {
  display_name: string;
  city: string;
  country: string;
  avatar_url?: string | null;
};
