# Mira — architecture

Three-stage pipeline, four files, one quiet voice. This document walks
through every moving part the Xiaomi MiMo reviewer should care about.

## End-to-end request flow

```
                            ┌──────────────────────────────┐
                            │ Parent fills out /create form│
                            │ name · age · interests · mood│
                            └──────────────┬───────────────┘
                                           │ POST /api/generate
                                           ▼
                            ┌──────────────────────────────┐
                            │ +server.ts                    │
                            │  - validates with Zod         │
                            │  - opens ReadableStream       │
                            │  - yields NDJSON events       │
                            └──────────────┬───────────────┘
                                           │
                                           ▼
            ┌──────────────────────────────────────────────────────┐
            │ pipeline.ts — async generator                        │
            ├──────────────────────────────────────────────────────┤
            │  STAGE 1: OUTLINE     mimo-v2.5-reasoning            │
            │    → JSON {opening, rising, wonder, soothing, blurb} │
            │                                                       │
            │  STAGE 2: WRITE       mimo-v2.5-reasoning            │
            │    → JSON {title, lines[8..14], outro}                │
            │                                                       │
            │  STAGE 3: CAPTION     mimo-v2.5-vision               │
            │    → JSON {captions:[{id,text}]} (graceful skip)      │
            │                                                       │
            │  STAGE 4: SPEAK       mimo-v2.5-tts                  │
            │    → MP3 bytes → data: URL                            │
            └──────────────────────────────────────────────────────┘
                                           │
                                           ▼
                            ┌──────────────────────────────┐
                            │ Browser receives `done` event │
                            │ → stores in sessionStorage    │
                            │ → navigates to /story/[slug]  │
                            └───────────────────────────────┘
```

Each stage emits a stage event (`{kind: 'stage', message}`), a tokens event
(`{kind: 'tokens', reasoning?, vision?, ttsChars?}`), or a terminal event
(`done` or `error`). The `/create` page listens for these and updates the
"Live pipeline" panel in real time.

## File-by-file

### `src/lib/server/mimo.ts`

Thin wrapper around the OpenAI SDK, pointed at `platform.xiaomimimo.com/v1`.
Model ids and TTS voice are environment-overridable so the same code path
works against future MiMo models without editing the codebase.

### `src/lib/server/prompts.ts`

Two large, hand-tuned system prompts and two user-message helpers. Lifted
out of the pipeline so they are easy to A/B and audit. The `PROMPT_VERSION`
constant is part of the pipeline's identity — bumping it invalidates any
caches you choose to add downstream.

### `src/lib/server/pipeline.ts`

The brain. An async generator that runs the four stages and yields events.
Notable design choices:

- **Zod validates the final assembled `Story`.** If the reasoning model
  returns malformed data, we emit `error` instead of `done`, never a half-
  rendered story.
- **Vision is allowed to fail.** Story still ships; the line's `imagery`
  cue just stays at its raw form.
- **TTS is allowed to fail.** Falls back to the browser
  `SpeechSynthesis` API at render-time.
- **Token usage is tracked per stage**, surfaced both in the live pipeline
  log and on the final story page (audit footprint).

### `src/lib/components/StoryPlayer.svelte`

Two playback modes — MP3 and browser TTS — share a single time cursor.
`activeLineId` is derived from the cursor and each line's `startsAt`, so
the highlight is decoupled from the actual audio backend.

### `src/routes/+layout.ts`

`prerender = 'auto'` lets Netlify serve the static shell from its CDN;
only `/api/*` and the form action hit functions.

## Why three MiMo models in one request

Not because we wanted to tick boxes. Because:

- **Reasoning** is the one model that can be told "write 9 short narrated
  lines with imagery cues" and emit them as Zod-shaped JSON the first time.
- **Vision** turns a one-sentence text cue ("a small grey cat in a navy
  conductor jacket") into a richer caption a human illustrator could draw
  from. We can't get that depth from prose-only models without a second
  reasoning pass.
- **TTS** is the user-visible payoff. Without it, Mira is a webpage;
  with it, Mira is a bedtime ritual.

Take any one of these out and the product visibly degrades.

## Per-story token footprint

```
Stage         Model                       Avg / story
─────         ─────                       ───────────
Outline       mimo-v2.5-reasoning         ~ 5,000 tokens
Write         mimo-v2.5-reasoning         ~ 6,000 tokens
Caption       mimo-v2.5-vision            ~ 3,000 tokens
Speak         mimo-v2.5-tts               ~ 5,000 characters
                                          ─────────────
                                          ~14K tokens + ~5K chars / story
```

At launch (1,000 subscribers × 1 story / night), Mira generates roughly
**14M reasoning tokens, 3M vision tokens, and 5M TTS characters per day**
of recurring MiMo platform load. This is the kind of usage the 100T
program is calibrated for: predictable, daily, multi-family.

## Privacy

- No account system, no database. Parent input lives in memory only for
  the duration of the request.
- The generated story is stashed in browser `sessionStorage` so a refresh
  doesn't lose it. Nothing leaves the device after generation.
- No telemetry, no analytics, no tracking pixels.

## Future work

1. **Voice library.** Multiple "lullaby" voices per language.
2. **Multi-night arcs.** Same hero, different chapter each night.
3. **Spoken input on the form.** Let parents speak the prompt one-handed.
4. **Cantonese / Mandarin host voices** — leverages MiMo TTS multilingual.
5. **PWA install** for true bedside use.
