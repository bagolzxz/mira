# Mira

> Personalised bedtime stories for kids, written and read aloud by AI — every night, in a calm voice. Built on **Xiaomi MiMo**.

Mira takes a child's name, age and a couple of things they're into right now, and produces a 5-minute original bedtime story — narrated softly while they fall asleep. It is the smallest possible app that solves the most universal parenting problem: _what story do I read tonight?_

[Live demo](https://mira-stories.netlify.app) · [Architecture](./ARCHITECTURE.md) · [How it works (in-app)](https://mira-stories.netlify.app/how-it-works)

---

## Why this exists

I have a niece who is five, who is very particular about which fox is in her story tonight, and who has a strict no-monsters policy that is more inflexible than any LLM safety filter. The internet has thousands of storybooks. None of them know her name. Mira is the small thing that fixes that — once a night, in five seconds, in a voice that doesn't shout.

It was built specifically for the **Xiaomi MiMo Orbit 100T Creator Incentive Program** because it's the rare bedtime product that exercises *all three* MiMo model families per request:

| MiMo model            | Role in Mira                                          | Approx. usage / story |
| --------------------- | ----------------------------------------------------- | --------------------- |
| `mimo-v2.5-reasoning` | Directs the four-stage outline + writes the prose     | ~11K tokens           |
| `mimo-v2.5-vision`    | Polishes per-line imagery cues for the illustrations  | ~3K tokens            |
| `mimo-v2.5-tts`       | Renders the final story to a calming MP3 narration    | ~5K characters        |

Disable any one of them and Mira breaks. The dependency on MiMo is intentional, end-to-end.

## What's in here

- **SvelteKit 2 + Svelte 5 + Tailwind 3** front-end, deployed to Netlify
- **Three seed stories** (`src/lib/stories.ts`) — hand-authored, not lorem
- **Three-stage pipeline** (`src/lib/server/pipeline.ts`) with NDJSON streaming
- **Browser-TTS fallback** so the demo always works without an API key
- **Bilingual narration** — English & Bahasa Indonesia (Mandarin queued)
- **Safety rails** in the system prompts — no scary content, ever

## Quick start

### 1. Install

```bash
git clone https://github.com/bagolzxz/mira.git
cd mira
npm install
```

### 2. Configure (optional — demo runs without a MiMo key)

```bash
cp .env.example .env
# then edit .env:
# MIMO_API_KEY=mimo_sk_xxxxxxxxxxxxxxxx
```

Without `MIMO_API_KEY`, the seed library and player still work — the audio simply falls back to your browser's `SpeechSynthesis` voice. With the key set, the `/create` form renders real MiMo TTS audio.

### 3. Run

```bash
npm run dev      # http://localhost:5173
npm run build    # production build into ./build
```

### 4. Try the pipeline directly

```bash
curl -N -X POST http://localhost:5173/api/generate \
  -H 'content-type: application/json' \
  -d '{
    "childName": "Luna",
    "childAge": 4,
    "pronouns": "she/her",
    "interests": "trains, foxes, the moon",
    "language": "en",
    "mood": "gentle"
  }'
```

The endpoint streams **NDJSON** — one event per line — so you can watch the pipeline progress.

## Project layout

```
src/
├── app.html               # Document shell + font preconnect
├── app.css                # Tailwind directives + base styles
├── lib/
│   ├── types.ts           # Zod schemas for Story / CreateRequest
│   ├── stories.ts         # Three hand-crafted seed stories
│   ├── utils.ts           # slugify, formatMinutes, durations
│   ├── components/        # Svelte 5 UI components
│   │   ├── Header.svelte
│   │   ├── Footer.svelte
│   │   ├── MoonStar.svelte
│   │   ├── StoryCard.svelte
│   │   └── StoryPlayer.svelte   # ⬅ synced highlight player
│   └── server/
│       ├── mimo.ts        # OpenAI SDK pointed at MiMo
│       ├── prompts.ts     # Director + writer system prompts
│       └── pipeline.ts    # 3-stage generator (yields events)
└── routes/
    ├── +layout.svelte
    ├── +page.svelte        # Landing
    ├── library/+page.svelte
    ├── create/+page.svelte # Form + streaming pipeline log
    ├── story/[slug]/       # Story detail with synced playback
    ├── how-it-works/+page.svelte
    ├── about/+page.svelte
    └── api/generate/+server.ts  # NDJSON streaming endpoint
```

## Deploy

Netlify-native via `@sveltejs/adapter-netlify`. `netlify.toml` ships in the repo, so the only required env var is `MIMO_API_KEY` (and the optional override variables in `.env.example`).

```bash
npm run build
netlify deploy --prod
```

## Tech stack

- [SvelteKit 2](https://svelte.dev/docs/kit) + [Svelte 5](https://svelte.dev/blog/svelte-5-is-alive) (runes mode)
- [Tailwind CSS 3.4](https://tailwindcss.com/) — custom cream / dusk / peach palette
- [Zod 3](https://zod.dev/) — runtime schema for the reasoning JSON
- [OpenAI SDK v4](https://github.com/openai/openai-node) — pointed at MiMo
- [Netlify](https://www.netlify.com/) — adapter + edge functions

## License

MIT — see [LICENSE](./LICENSE).
