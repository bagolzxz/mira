# 100T Creator Incentive — Mira application draft

> Copy-paste ready text for the Xiaomi MiMo Orbit form. Update bracketed
> placeholders before sending.

---

## Project name

**Mira — personalised AI bedtime stories for kids**

## One-line pitch

A new bedtime story every night, written and read aloud by AI in a calm voice — personalised in five seconds in your child's name, age, and the things they're into right now. Powered end-to-end by Xiaomi MiMo (Reasoning + Multimodal + TTS).

## Live demo / proof links

- **Live demo:** https://mira-stories.netlify.app  <!-- update after Netlify deploy -->
- **GitHub repo:** https://github.com/bagolzxz/mira
- **Architecture write-up:** in-app at `/how-it-works`, plus [`ARCHITECTURE.md`](https://github.com/bagolzxz/mira/blob/main/ARCHITECTURE.md)
- **Sample story:** https://mira-stories.netlify.app/story/sleepy-cloud-train

## Project description (form field 04)

```
Mira — a bedtime story engine for children — built end-to-end inside Windsurf/Cascade, on top of Xiaomi MiMo.

Problem: Every parent improvises a story at bedtime. After a long day, that story is usually short, recycled, or skipped — and a child who hears their own name in a story falls asleep faster than one who hears about "the boy" or "the girl". There is no calm, personalised, bedtime-safe AI product for this — most LLM products are productivity tools, not lullabies.

Core logic flow — a four-stage pipeline runs per request, ~12s end-to-end:
1. Outline — mimo-v2.5-reasoning emits a four-stage skeleton (Opening, Rising, Wonder, Soothing) as Zod-validated JSON.
2. Write — the reasoning model fleshes the skeleton into 8–14 narrated lines with imagery cues, in EN or ID.
3. Caption — mimo-v2.5-vision polishes each line's imagery cue (sensory, present tense, < 24 words). Optional; degrades gracefully.
4. Speak — mimo-v2.5-tts renders the assembled script to a calming MP3 narration. Voice defaults to "lullaby".

Why MiMo: Mira deliberately uses all three MiMo model families per request. Disable any one and the product visibly degrades. Per-story footprint: ~14K reasoning tokens + ~3K vision tokens + ~5K TTS chars. At 1,000 nightly subscribers × 1 story / night the daily MiMo load is ~14M reasoning + 3M vision tokens + 5M TTS chars — predictable, recurring, not a one-shot demo.

Safety: bedtime stories have a higher bar than most LLM use cases. The director prompt forbids scary content, loud action in the Soothing stage, and substituting Western settings for Indonesian ones. The child IS the protagonist; pronouns are propagated through every prompt. No parent data is stored — input lives in memory only for the duration of the request.

Live: https://mira-stories.netlify.app
Repo: https://github.com/bagolzxz/mira
```

(Character count under 1,200.)

## Agent tool / model series (form fields 02-03)

- **02 Agent tool:** Windsurf
- **03 Model series:** MiMo

## Proof attachments (form field 05)

- 🔗 **Link:** `https://mira-stories.netlify.app`
- Upload screenshots:
  1. `/` landing page (hero with crescent moon illustration)
  2. `/story/sleepy-cloud-train` showing synced playback in progress
  3. `/how-it-works` architecture page with the pipeline diagram
  4. Terminal screenshot of the local build succeeding (`npm run build`)

## Roadmap (next 30 days, if approved)

1. Multi-night arcs — same hero, a new chapter every night.
2. Mandarin TTS — leverages MiMo's multilingual coverage.
3. Spoken parent input — say "make a story about dragons for Mira, 6" one-handed.
4. Per-child library on-device (no account, no server storage).
5. PWA install + tablet-bedside reader.

## Team & contact

- **[Your name]** — full-stack engineer, Bekasi.
- Email: `apriansyahbagol23@gmail.com`
- GitHub: https://github.com/bagolzxz

---

## Pre-submit checklist

- [ ] Live URL loads, hero visible.
- [ ] `/story/sleepy-cloud-train` plays via browser TTS (no API key needed for demo).
- [ ] `/create` form posts to `/api/generate` and the live pipeline log animates.
- [ ] `/how-it-works` shows the four-stage diagram.
- [ ] Repo public, `README.md` and `ARCHITECTURE.md` render on GitHub.
- [ ] At least one screenshot attached to the form upload field.
