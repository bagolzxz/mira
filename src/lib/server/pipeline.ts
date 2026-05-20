/**
 * The three-stage story-generation pipeline.
 *
 * Stage A — Outline   (reasoning)  — sketches a four-stage skeleton + blurb.
 * Stage B — Write     (reasoning)  — turns the outline into narratable lines.
 * Stage C — Caption   (vision)     — for each line, captions the imagery cue.
 * Stage D — Speak     (tts)        — renders the assembled script to MP3.
 *
 * The pipeline emits progress events so the /create page can show a live
 * progress log while the parent waits the ~12 seconds end-to-end.
 *
 * Resilience: if any non-critical step fails (vision is the most failure-prone
 * because it is least essential), we degrade gracefully and continue. Audio
 * is only rendered if a credit-bearing key is configured; otherwise the
 * client falls back to the browser SpeechSynthesis API.
 */
import { mimo, models, defaults, hasCredentials } from './mimo';
import {
  PROMPT_VERSION,
  STORY_DIRECTOR_SYSTEM,
  STORY_WRITER_SYSTEM,
  userOutlineMessage,
  userWriterMessage
} from './prompts';
import { StorySchema, type CreateRequest, type Story, type StoryLine } from '$lib/types';
import { approximateLineDuration, slugify } from '$lib/utils';

export type StageEvent =
  | { kind: 'stage'; stage: 'outline' | 'write' | 'caption' | 'speak'; message: string }
  | { kind: 'tokens'; reasoning?: number; vision?: number; ttsChars?: number }
  | { kind: 'partial'; story: Story }
  | { kind: 'done'; story: Story }
  | { kind: 'error'; message: string };

const OUTLINE_SCHEMA_DESCRIPTION = `
{
  "blurb": "<= 140 chars, the library-card pitch",
  "stages": {
    "opening":  "1 paragraph",
    "rising":   "1 paragraph",
    "wonder":   "1 paragraph",
    "soothing": "1 paragraph"
  }
}
`.trim();

const STORY_SCHEMA_DESCRIPTION = `
{
  "title": "Short, evocative title",
  "subtitle": "A single sentence subtitle",
  "blurb": "<= 140 chars",
  "lines": [
    { "id": "L1", "text": "...", "imagery": "..." },
    ...
    // 8 to 14 lines total
  ],
  "outro": "A single soft outro line."
}
`.trim();

/** Run the full pipeline, yielding progress events. */
export async function* generateStory(
  req: CreateRequest
): AsyncGenerator<StageEvent, void, unknown> {
  if (!hasCredentials()) {
    yield {
      kind: 'error',
      message:
        'MIMO_API_KEY not configured on the server. The seed library and demo player still work — generation requires a Xiaomi MiMo key.'
    };
    return;
  }

  const client = mimo();
  let reasoningTokens = 0;
  let visionTokens = 0;
  let ttsChars = 0;

  // ── Stage A: Outline ─────────────────────────────────────────────────────
  yield { kind: 'stage', stage: 'outline', message: 'Sketching the four bedtime acts…' };

  const outlineResp = await client.chat.completions.create({
    model: models.reasoning(),
    messages: [
      { role: 'system', content: STORY_DIRECTOR_SYSTEM },
      {
        role: 'user',
        content: `${userOutlineMessage(req)}\n\nReturn JSON of the shape:\n${OUTLINE_SCHEMA_DESCRIPTION}`
      }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.85
  });
  reasoningTokens += outlineResp.usage?.total_tokens ?? 0;
  const outline = JSON.parse(outlineResp.choices[0].message.content ?? '{}');
  yield { kind: 'tokens', reasoning: reasoningTokens };

  // ── Stage B: Write ────────────────────────────────────────────────────────
  yield { kind: 'stage', stage: 'write', message: 'Writing soft sentences…' };

  const writeResp = await client.chat.completions.create({
    model: models.reasoning(),
    messages: [
      { role: 'system', content: STORY_WRITER_SYSTEM },
      {
        role: 'user',
        content: `${userWriterMessage(outline, req)}\n\nReturn JSON of the shape:\n${STORY_SCHEMA_DESCRIPTION}`
      }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.9
  });
  reasoningTokens += writeResp.usage?.total_tokens ?? 0;
  const written = JSON.parse(writeResp.choices[0].message.content ?? '{}');

  const lines: StoryLine[] = (written.lines ?? []).map((l: StoryLine, i: number) => ({
    id: l.id ?? `L${i + 1}`,
    text: l.text,
    imagery: l.imagery,
    startsAt: 0,
    duration: approximateLineDuration(l.text)
  }));

  // Compute startsAt by accumulating durations (will be refined by TTS later).
  let cursor = 0;
  for (const line of lines) {
    line.startsAt = cursor;
    cursor += line.duration ?? 3;
  }

  // ── Stage C: Caption (optional — vision pass on imagery) ───────────────────
  yield {
    kind: 'stage',
    stage: 'caption',
    message: 'Asking the vision model to picture each line…'
  };

  try {
    const visionResp = await client.chat.completions.create({
      model: models.vision(),
      messages: [
        {
          role: 'system',
          content:
            'You polish image-caption cues for a children\'s storybook. Keep each caption sensory, present-tense, ' +
            'and under 24 words. Return a JSON object of the form { "captions": [{ "id": "L1", "text": "..." }] }.'
        },
        {
          role: 'user',
          content: JSON.stringify({
            lines: lines.map((l) => ({ id: l.id, imagery: l.imagery }))
          })
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.4
    });
    visionTokens += visionResp.usage?.total_tokens ?? 0;
    const polished = JSON.parse(visionResp.choices[0].message.content ?? '{}');
    const byId = new Map<string, string>();
    for (const c of polished.captions ?? []) byId.set(c.id, c.text);
    for (const line of lines) {
      const better = byId.get(line.id);
      if (better) line.imagery = better;
    }
    yield { kind: 'tokens', vision: visionTokens };
  } catch (err) {
    // Caption polishing is optional — degrade gracefully without surfacing the
    // error to the parent (the story is still beautiful without it).
    yield {
      kind: 'stage',
      stage: 'caption',
      message: '(vision step skipped — story stands on its own)'
    };
  }

  // ── Stage D: Speak ────────────────────────────────────────────────────────
  yield { kind: 'stage', stage: 'speak', message: 'Recording in the calm voice…' };

  const fullText = lines.map((l) => l.text).join(' ') + ' ' + (written.outro ?? '');
  ttsChars += fullText.length;

  let audioUrl: string | null = null;
  try {
    const speech = await client.audio.speech.create({
      model: models.tts(),
      voice: defaults.ttsVoice(),
      input: fullText,
      response_format: 'mp3'
    });
    const buf = Buffer.from(await speech.arrayBuffer());
    audioUrl = `data:audio/mpeg;base64,${buf.toString('base64')}`;
    yield { kind: 'tokens', ttsChars };
  } catch (err) {
    yield {
      kind: 'stage',
      stage: 'speak',
      message: '(TTS step skipped — browser narration will be used as a fallback)'
    };
  }

  // ── Assemble ──────────────────────────────────────────────────────────────
  const now = new Date().toISOString();
  const story: Story = {
    id: crypto.randomUUID(),
    slug: slugify(`${req.childName}-${written.title ?? 'story'}-${now.slice(0, 10)}`),
    title: written.title ?? `${req.childName}'s Story`,
    subtitle: written.subtitle ?? '',
    blurb: written.blurb ?? '',
    hero: {
      name: req.childName,
      age: req.childAge,
      pronouns: req.pronouns
    },
    meta: {
      language: req.language,
      durationMin: cursor / 60,
      theme: 'Generated',
      setting: req.setting ?? '',
      mood: req.mood,
      ageBand: ageBandFor(req.childAge),
      createdAt: now
    },
    lines,
    outro: written.outro ?? 'And the room grew quiet, and sleep came easily.',
    audioUrl,
    prompt: {
      interests: req.interests
        .split(/[,;]+/)
        .map((s) => s.trim())
        .filter(Boolean),
      setting: req.setting,
      moralOrNot: true
    },
    tokens: {
      reasoning: reasoningTokens,
      vision: visionTokens,
      ttsChars
    }
  };

  const safe = StorySchema.safeParse(story);
  if (!safe.success) {
    yield {
      kind: 'error',
      message: `Generated story failed schema validation: ${safe.error.issues.map((i) => i.message).join(', ')}`
    };
    return;
  }

  yield { kind: 'done', story: safe.data };
}

function ageBandFor(age: number): string {
  if (age <= 4) return '3–5';
  if (age <= 7) return '5–7';
  if (age <= 9) return '7–9';
  return '9+';
}

export const PIPELINE_VERSION = PROMPT_VERSION;
