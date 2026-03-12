# AlasoGame Deployment Guide (Vercel + Supabase)

## 1) Environment variable audit

Set these in Vercel Project Settings → Environment Variables:

- `NEXT_PUBLIC_SUPABASE_URL` (required)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (required)
- `NEXT_PUBLIC_APP_URL` (recommended, e.g. `https://your-domain.com`)

> In production, the app now throws at startup if Supabase public env vars are missing.

## 2) Production build check

Run locally before deploy:

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

## 3) Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Confirm:
   - `public.profiles` table exists
   - `avatars` storage bucket exists and is public
   - RLS policies are present for profile and avatar writes

## 4) Auth configuration checklist

In Supabase Dashboard → Authentication:

- Enable **Email** provider.
- Enable **Phone** provider (if SMS flow needed).
- Set Site URL to your production URL.
- Add Redirect URLs:
  - `https://your-domain.com`
  - `https://your-domain.com/en`
  - `https://your-domain.com/fr`
  - `https://your-domain.com/ht`
- (Optional) customize email templates for sign-up/sign-in verification.

## 5) Image upload/storage notes

- Avatar uploads are stored in `avatars` bucket under `user_id/...` paths.
- Public read is enabled for avatar URLs.
- Write/update policies are scoped so users can only write to their own folder.
- Recommended limits:
  - Max file size policy in client/server checks (e.g. <= 5MB)
  - Restrict MIME types to `image/jpeg,image/png,image/webp`

## 6) Vercel deployment notes

1. Import repository into Vercel.
2. Framework preset: **Next.js**.
3. Add environment variables listed above for Production and Preview.
4. Deploy.
5. Verify:
   - Locale routes (`/en`, `/fr`, `/ht`) render.
   - Auth screens can sign in/up.
   - Profile setup saves city/country/avatar.
   - Invite/join links preserve locale (`/[locale]/join/[roomId]`).

## 7) Post-deploy smoke checks

- Home, lobby, friends, profile, leaderboard, tournaments load on mobile width.
- Sponsor placeholders render without blocking actions.
- Loading fallback appears while profile data is being fetched.
- Storage public URLs resolve for uploaded avatars.
