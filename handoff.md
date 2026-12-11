# Handoff: Unstable Diffusion (AI Ad Studio)

Supabase Builder Day San Salvador, Dec 10 2026. Build started 17:49 CST; 90 minutes. Full plan: `~/Descargas/plan.md`.

## State

- Repo: https://github.com/LemonMantis5571/Unstable-Diffusion (public). Local: `~/Proyectos/Unstable-Diffusion`.
- Supabase project **Diffusion**, ref `xyullxfmqjxkhddzmbcg`, linked. Run CLI commands with `--remote` (otherwise it targets a local stack).
- Migrations applied: `supabase/migrations/*` (ads, assets, kling_keys + RPCs, `media` bucket + policies, realtime).
- Secrets set: `OPENAI_API_KEY`, `OPENAI_MODEL=gpt-6-luna`. Never put keys in the frontend or the repo.
- Frontend env in `.env.local` (gitignored): `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`. Vercel needs the same two at build time.
- Stack: Vite + React + TS, Tailwind v4, shadcn (components in `src/components/ui`). Style: `DESIGN.md` (Suno analysis, dark). Fonts: Inter Tight + Instrument Serif. Don't add `baseUrl` to tsconfig (TS rejects it). shadcn `scroll-area` breaks the build (unused React import).

## Data contract

- `ads`: id, user_id, title, brief jsonb, prompts jsonb (output of write-prompts), caption, is_public, created_at.
- `assets`: id, ad_id, user_id, kind (`sheet`|`screen`|`take`), path (in bucket `media`), status (`pending`|`ready`|`failed`), kling_task_id, error. One pending take per user (unique index).
- Storage bucket `media` (private). Path: `<user_id>/<ad_id>/<kind>-<Date.now()>.<ext>`. Always a new file name. Anon can read files of public ads (policy joins assets→ads).
- RPCs (authenticated): `set_kling_key(p_api_key text) → last4`, `kling_key_last4() → text|null`, `delete_kling_key()`. Browser can never select `kling_keys`.

## Edge Functions

- `write-prompts` POST Brief `{product, what, character, joke, language, seconds, format: "16:9"|"9:16"|"1:1", script?, reference?, noDialogue, hasScreen?}` → `{title, caption, sheet_prompt, dialogue[], video{...}, video_prompt, seconds, format}`. Guards in `_shared/guard.ts`.
- `make-video` POST `{ad_id, seconds?, resolution?}` with the user's JWT → `{take_id, task_id}`. Uses Kling 3.0 Omni: `POST https://api-singapore.klingai.com/omni-video/kling-4.0`, `Authorization: Bearer <user's api key>`, `contents: [{type:"prompt",text}, {type:"refer_image",url,id:"image_1"}, {type:"refer_image",url,id:"image_2"}]`, `settings: {aspect_ratio, duration, audio:"native"}`, `options.callback_url`.
- `check-video` POST `{take_id}` (user JWT) or Kling callback → polls `GET /tasks?task_ids=<id>`; status `succeeded` → download `outputs[type=video].url` to Storage, take `ready`.
- Kling docs: https://kling.ai/document-api/llms.txt

## Done (18:05)

- Live: https://unstable-diffusion-gamma.vercel.app (Vercel project `unstable-diffusion`, env vars set; `vercel --prod --yes` to redeploy). Repo pushed.
- Confirm email is OFF. RLS smoke test passed (other users and anon can't see private ads; keys write-only).
- Free first video: `make-video` uses secret `KLING_API_KEY` when the user has no key, 5 s/720p, capped by `FREE_VIDEO_LIMIT` (15) via `free_videos`. `assets.free` marks those takes; `check-video` uses the house key for them.
- ElevenLabs: users save keys via `set_elevenlabs_key`; secret `ELEVENLABS_API_KEY` is set. No `make-voice` function yet.
- `my_keys()` RPC → `{kling_last4, elevenlabs_last4, free_video_available}`.
- Character: original "Vexa" sheet at `~/Imágenes/vexa-sheet.png` (don't use copyrighted characters).

## Done (18:15)

- Kling models: owner IDs in secret `KLING_PRO_USER_IDS` → `/omni-video/kling-4.0`; everyone else → `/omni-video/kling-4.0-flash`. The API resource pack only covers Kling 4.0 / 4.0 Flash (check with `GET /account/costs`).
- Showcase account `showcase@unstable-diffusion.dev` (password in the scratchpad file `showcase-login.txt`; ask the user). Its ad "Vexa builds on Supabase" is public with a ready Kling 4.0 take; the home page plays it.
- Perf: WebP images, video poster `/showcase/vexa-poster.webp`, lazy-loaded app pages. Main bundle ~177 kB gzip.

## Remaining (plan.md order)

1. Functions are deployed. Redeploy: `supabase functions deploy write-prompts make-video --remote --yes --use-api` and `supabase functions deploy check-video --no-verify-jwt --remote --yes --use-api` (Kling's callback has no JWT).
2. Turn off Confirm email (Dashboard → Auth → Providers → Email).
3. Frontend: Home (Suno-style landing, public ad video in the background), sign in, brief → write prompts → save ad, ad page (sheet/screen upload, Copy for Kling, Generate, Upload take, make public), library (realtime), settings (Kling key).
4. Deploy to Vercel (`vercel --prod`, add the two VITE_ env vars). Push to GitHub.
5. Tests from plan.md. README. Submit by minute 80–85.
6. Optional: `mcp` Edge Function (see plan.md).
