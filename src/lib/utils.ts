/**
 * Tiny, pure helpers shared between server and client.
 */

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function formatMinutes(min: number): string {
  const whole = Math.floor(min);
  const sec = Math.round((min - whole) * 60);
  return sec === 0 ? `${whole} min` : `${whole}:${sec.toString().padStart(2, '0')}`;
}

/** Approximate "duration of one TTS line" using average reading speed. */
export function approximateLineDuration(text: string): number {
  const words = text.trim().split(/\s+/).length;
  // Calm bedtime narration sits around ~140 wpm with pauses → ~0.43 sec/word.
  // We add a 0.6s tail per sentence boundary to feel sleepy.
  const sentenceTails = (text.match(/[.!?]/g)?.length ?? 0) * 0.6;
  return Math.max(2.4, (words / 140) * 60 + sentenceTails);
}

export function relativeDate(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const m = Math.floor(diff / 60_000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.floor(h / 24);
  if (d === 1) return 'yesterday';
  return `${d} days ago`;
}
