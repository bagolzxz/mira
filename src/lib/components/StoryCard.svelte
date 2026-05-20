<script lang="ts">
  import type { Story } from '$lib/types';
  import { formatMinutes } from '$lib/utils';

  type Props = { story: Story; index?: number };
  const { story, index = 0 }: Props = $props();

  // Subtle visual hash so each card on the library page feels lightly different.
  const accent = ['from-peach-200 to-cream-200', 'from-dusk-100 to-cream-200', 'from-peach-100 to-dusk-100'];
  const hue = accent[index % accent.length];

  const initials = story.hero.name.slice(0, 1).toUpperCase();
</script>

<a
  href={`/story/${story.slug}`}
  class="group relative block overflow-hidden rounded-3xl border rule bg-white p-5 shadow-pillow transition hover:-translate-y-0.5 hover:shadow-[0_30px_80px_-20px_rgba(53,44,85,0.25)]"
>
  <div
    class="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br {hue} opacity-50 blur-2xl transition group-hover:opacity-80"
  ></div>

  <div class="flex items-start justify-between">
    <div class="flex items-center gap-2 text-xs text-dusk-400">
      <span class="rounded-full bg-cream-100 px-2 py-0.5">{story.meta.ageBand}</span>
      <span class="opacity-50">·</span>
      <span>{formatMinutes(story.meta.durationMin)}</span>
      <span class="opacity-50">·</span>
      <span class="capitalize">{story.meta.mood}</span>
    </div>
    <div class="grid h-9 w-9 place-items-center rounded-full bg-cream-100 font-display text-base font-semibold text-ink">
      {initials}
    </div>
  </div>

  <h3 class="mt-4 font-display text-xl leading-tight tracking-tight">
    {story.title}
  </h3>
  <p class="mt-1 text-sm italic text-dusk-400">{story.subtitle}</p>
  <p class="mt-3 line-clamp-3 text-sm text-dusk-500">{story.blurb}</p>

  <div class="mt-5 flex items-center justify-between text-xs text-dusk-400">
    <span class="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M10 9v6l5-3z" fill="currentColor" stroke="none" />
      </svg>
      Play
    </span>
    <span>
      for <strong class="font-medium text-ink">{story.hero.name}</strong>
    </span>
  </div>
</a>
