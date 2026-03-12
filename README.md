# AlasoGame (Scaffold)

Mobile-first multiplayer web app scaffold for Haitian strategy games using Next.js, TypeScript, Tailwind, and Supabase.

## Main product screens included

- Splash screen
- Onboarding
- Home screen
- Games lobby
- Profile page + profile setup
- Friends / invite area
- Leaderboard page
- Tournaments page
- Settings page

## Reusable product UI components

- Sponsor cards
- Action tiles
- Friends invite panel
- Leaderboard rows
- Tournament cards
- Player cards
- Shared screen card container

## Architecture highlights

- Mobile-first app shell for handset layouts
- Trilingual i18n architecture (`ht`, `fr`, `en`) with typed translation keys
- Supabase auth (email/password + phone OTP architecture)
- Supabase profile persistence and avatar uploads via Storage
- Premium Haitian visual direction with warm gradients and elegant dark textures


## Domino MVP implemented

- 2-player and 4-player mode setup
- private room creation + invite link structure
- random matchmaking room structure
- match lobby with player cards (photo/location ready)
- polished domino board area with warm Haitian-inspired styling
- turn system + pass logic
- score display
- winner state + rematch flow

## Kay MVP implemented

- authentic mancala-style two-row pit board
- solo vs AI mode
- 2-player online room structure (private + random matchmaking)
- turn highlighting and capture tracking
- seed movement visual animation cues
- winner state + rematch
- translated in-game instructions in Creole, French, and English

## Mab MVP implemented

- solo mode and 2-player duel structure
- flick gesture aiming from shooter marble
- aiming guide line and force control slider
- collision-focused marble physics feel
- score tracking and winner/rematch loop
- Haitian outdoor play atmosphere styling
- multilingual in-game rules/instructions


## Osselets MVP implemented

- toss, pickup, and catch core loop
- round progression with timer pressure
- combo multiplier and score system
- solo mode and challenge mode
- private room + random matchmaking scaffold (multiplayer-ready)
- winner/rematch flow
- premium Haitian-styled gameplay panel
- multilingual in-game instructions


## Social layer implemented

- friend list and recent opponents sections
- invite room creation with shareable join links
- WhatsApp-friendly invite sharing and copy link UX
- join-room link handling via locale-aware `/join/[roomId]` redirect
- profile cards with avatar, location, and online/offline presence
- polished mobile-first cards and action controls


## Progression systems implemented

- XP, level, and streak progression summary
- non-pay-to-win badge milestones (earned through play)
- per-game stats (matches, wins, points)
- leaderboard ranking integration in home and leaderboard screens
- favorite-game tracking derived from most-played game
- daily challenge structure with progress and XP reward


## Sponsor placements implemented

- elegant home banner sponsor placement
- tournament sponsor card placement
- loading/interstitial sponsor placeholder
- community partner section with premium placeholders
- UX-safe spacing and non-intrusive visual hierarchy


## App audit and polish pass

- fixed locale loading state to avoid route-param dependency issues
- refactored repeated profile-fetch logic into a shared `useCurrentProfile` hook
- added reusable loading card for profile-bound screens
- translated tournament card labels previously hardcoded in English
- tightened page consistency across Home, Friends, Lobby, and Profile


## Deployment readiness

### Environment variable audit

Required in production:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Recommended:

- `NEXT_PUBLIC_APP_URL` (public app domain for link generation and environment parity)

### Production build check

Before deploying:

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

### Supabase setup instructions

- Create Supabase project and run `supabase/schema.sql`.
- Verify `profiles` table, `avatars` bucket, and RLS policies.
- Configure Auth providers (Email, optional Phone OTP).

### Vercel deployment notes

- Import project in Vercel with Next.js preset.
- Add production env vars from `.env.example`.
- Set Supabase Auth site URL + redirect URLs for locale paths.
- Deploy and smoke-check `/en`, `/fr`, `/ht`, auth, profile upload, and invite routes.

### Image upload/storage notes

- Avatars are stored in Supabase Storage bucket `avatars` with user-scoped write policies.
- URLs are public-readable by policy; keep folder path scoped to user id.
- Add client-side validation for type and size before upload in production hardening.

### Auth configuration checklist

- [ ] Email auth enabled in Supabase
- [ ] Phone auth enabled (if SMS sign-in is required)
- [ ] Site URL configured to production domain
- [ ] Redirect URLs include locale variants
- [ ] Email/SMS templates customized for brand voice

See full deployment guide: `docs/deployment.md`.

## Supabase setup notes

Run `supabase/schema.sql` in Supabase SQL editor to create:

- `public.profiles` table + RLS policies
- `avatars` storage bucket + object policies

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.
