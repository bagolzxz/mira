/**
 * Thin server-side wrapper around Xiaomi MiMo's OpenAI-compatible API.
 *
 * MiMo exposes three model families that Mira uses in concert:
 *   - mimo-v2.5-reasoning  → drafts the story plot and final narrated script.
 *   - mimo-v2.5-vision     → captions the illustration prompts we attach to each line.
 *   - mimo-v2.5-tts        → renders the final story to a calming MP3 narration.
 *
 * Because they all sit behind the same v1 base URL with the same auth model,
 * we use the official `openai` SDK and just point it at MiMo.
 */
import OpenAI from 'openai';
import { env } from '$env/dynamic/private';

let cached: OpenAI | null = null;

export function mimo(): OpenAI {
  if (cached) return cached;
  const apiKey = env.MIMO_API_KEY;
  const baseURL = env.MIMO_BASE_URL ?? 'https://platform.xiaomimimo.com/v1';
  if (!apiKey) {
    throw new Error(
      'MIMO_API_KEY is not configured. Set it in .env.local (dev) or as a Netlify environment variable (prod).'
    );
  }
  cached = new OpenAI({ apiKey, baseURL });
  return cached;
}

export const models = {
  reasoning: () => env.MIMO_REASONING_MODEL ?? 'mimo-v2.5-reasoning',
  vision: () => env.MIMO_VISION_MODEL ?? 'mimo-v2.5-vision',
  tts: () => env.MIMO_TTS_MODEL ?? 'mimo-v2.5-tts'
};

export const defaults = {
  ttsVoice: () => env.MIMO_TTS_VOICE ?? 'lullaby'
};

/** True if we have credentials wired up — used to gate the /create form. */
export function hasCredentials(): boolean {
  return Boolean(env.MIMO_API_KEY);
}
