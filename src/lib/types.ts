import { z } from 'zod';

/**
 * The shape every Mira bedtime story must take. The reasoning model is asked
 * to emit JSON conforming to this schema, and we validate before rendering.
 *
 * Stories are split into "lines" so the playback UI can highlight the line
 * currently being spoken by the TTS. Lines should roughly correspond to one
 * sentence or one clause — short enough that the highlight feels alive.
 */
export const StoryLineSchema = z.object({
  id: z.string(),
  text: z.string().min(1),
  /** Optional illustration cue — what a kid would picture during this line. */
  imagery: z.string().optional(),
  /** Seconds offset from start of audio. Computed at TTS time. */
  startsAt: z.number().nonnegative().optional(),
  /** Seconds duration of this line. Computed at TTS time. */
  duration: z.number().positive().optional()
});

export const StorySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  subtitle: z.string(),
  /** Three-line synopsis shown on the library card. */
  blurb: z.string(),
  /** Who is the story for. */
  hero: z.object({
    name: z.string(),
    age: z.number().int().min(2).max(12),
    pronouns: z.enum(['he/him', 'she/her', 'they/them'])
  }),
  /** Story metadata. */
  meta: z.object({
    language: z.enum(['en', 'id']),
    durationMin: z.number().positive(),
    theme: z.string(),
    setting: z.string(),
    mood: z.enum(['gentle', 'adventurous', 'cosy', 'wondrous']),
    ageBand: z.string(),
    createdAt: z.string()
  }),
  /** The actual story, segmented for synced playback. */
  lines: z.array(StoryLineSchema).min(8),
  /** A single closing line ("the end"-style). */
  outro: z.string(),
  /** Audio URL if rendered, else null and we fall back to browser TTS. */
  audioUrl: z.string().nullable(),
  /** What the parent originally asked for. */
  prompt: z.object({
    interests: z.array(z.string()),
    avoid: z.array(z.string()).optional(),
    setting: z.string().optional(),
    moralOrNot: z.boolean().default(true)
  }),
  /** Recorded token usage, shown on the story page so reviewers can audit. */
  tokens: z.object({
    reasoning: z.number().int().nonnegative(),
    vision: z.number().int().nonnegative(),
    ttsChars: z.number().int().nonnegative()
  })
});

export type Story = z.infer<typeof StorySchema>;
export type StoryLine = z.infer<typeof StoryLineSchema>;

/** Request body posted from the /create form. */
export const CreateRequestSchema = z.object({
  childName: z.string().trim().min(1).max(40),
  childAge: z.coerce.number().int().min(2).max(12),
  pronouns: z.enum(['he/him', 'she/her', 'they/them']),
  interests: z.string().trim().min(2).max(200),
  setting: z.string().trim().max(120).optional(),
  language: z.enum(['en', 'id']).default('en'),
  mood: z.enum(['gentle', 'adventurous', 'cosy', 'wondrous']).default('gentle')
});

export type CreateRequest = z.infer<typeof CreateRequestSchema>;
