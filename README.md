# Unstable Diffusion: AI Ad Studio

Built in 90 minutes at **Supabase Builder Day, San Salvador (Dec 10, 2026)**.

Making a character ad means juggling an LLM, an image tool and a video model, each with its own prompt. Unstable Diffusion puts them in one place: write a brief, get the character-sheet prompt, the script and a guarded Kling video prompt, then render the video right in the app with **your own Kling API key**.

The home page plays the featured ad: a developer at this hackathon, struggling until Supabase makes it click. Her laptop shows this project's own Table Editor.

## How it works

1. **Brief:** product, what it does, character, the joke, language, length, format, an optional locked script, and a **No dialogue** switch.
2. **Write prompts:** the `write-prompts` Edge Function asks OpenAI for a strict JSON schema: a character-sheet prompt, dialogue, and a timed one-shot Kling video prompt.
3. **Guards in code:** the model's output is rewritten before anyone sees it.
   - Silent beats keep the mouth closed, and spoken beats move in sync with every word.
   - Face-stiffening words ("restrained", "subtle", "lip flap", and so on) are removed.
   - Script lines are final, and the screen stays in view.
   - No logos or readable text.
   - Reference images are named `@image_1` (character sheet) and `@image_2` (screen).
4. **Generate:** `make-video` starts a Kling 3.0 Omni job with the user's key and saves a pending take. `check-video`, triggered by Kling's callback or by polling, stores the MP4 in Storage, and Realtime updates the library.
5. **No key?** Copy the prompt to Kling, then upload the take.

## Supabase pieces

| Piece | Use |
| --- | --- |
| Auth | Email and password sign-in |
| Postgres + RLS | `ads`, `assets` (sheets, screens, takes), `kling_keys` |
| Storage | Private `media` bucket, one folder per user; files of public ads are readable by anyone |
| Edge Functions | `write-prompts`, `make-video` and `check-video` hold every key. The OpenAI key is a project secret, and users' Kling keys never reach the browser. They're written through a `security definer` RPC and can't be selected back. |
| Realtime | The library and ad page update when a take finishes |

One pending take per user, enforced by a partial unique index, so a double click never spends credits twice.

## Run it

```bash
npm install
cp .env.example .env.local   # VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev

supabase link --project-ref <ref>
supabase db push
supabase secrets set OPENAI_API_KEY=... OPENAI_MODEL=...
supabase functions deploy write-prompts make-video
supabase functions deploy check-video --no-verify-jwt
```

Stack: Vite, React, TypeScript, Tailwind, shadcn/ui, Supabase, Vercel. The visual style follows a Suno design analysis from getdesign.md (see `DESIGN.md`).
