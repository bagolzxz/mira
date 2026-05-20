<script lang="ts">
  import StoryPlayer from '$lib/components/StoryPlayer.svelte';
  import { formatMinutes } from '$lib/utils';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const story = $derived(data.story);
</script>

<svelte:head>
  <title>{story.title} — Mira</title>
  <meta name="description" content={story.blurb} />
</svelte:head>

<section class="mx-auto max-w-5xl px-5 pb-16 pt-10">
  <a href="/library" class="text-sm text-dusk-400 hover:text-ink ink-link">← Library</a>

  <header class="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
    <div>
      <div class="flex flex-wrap items-center gap-2 text-xs text-dusk-400">
        <span class="rounded-full bg-cream-100 px-2.5 py-0.5">{story.meta.language === 'id' ? 'Bahasa Indonesia' : 'English'}</span>
        <span class="rounded-full bg-cream-100 px-2.5 py-0.5">Ages {story.meta.ageBand}</span>
        <span class="rounded-full bg-cream-100 px-2.5 py-0.5 capitalize">{story.meta.mood}</span>
        <span class="rounded-full bg-cream-100 px-2.5 py-0.5">{formatMinutes(story.meta.durationMin)}</span>
      </div>

      <h1 class="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-tight">
        {story.title}
      </h1>
      <p class="mt-3 max-w-xl font-display text-xl italic text-dusk-500">{story.subtitle}</p>
      <p class="mt-4 max-w-xl text-dusk-500">{story.blurb}</p>

      <div class="mt-6 inline-flex items-center gap-3 rounded-2xl border rule bg-white px-4 py-3">
        <div class="grid h-10 w-10 place-items-center rounded-full bg-cream-100 font-display text-base font-semibold text-ink">
          {story.hero.name.slice(0, 1)}
        </div>
        <div class="text-sm">
          <div class="text-xs uppercase tracking-wider text-dusk-400">Tonight, for</div>
          <div class="font-display text-base font-semibold">{story.hero.name}, age {story.hero.age}</div>
        </div>
      </div>
    </div>

    <aside class="rounded-3xl border rule bg-white p-5 shadow-pillow">
      <div class="text-xs uppercase tracking-[0.16em] text-dusk-400">Pipeline trace</div>
      <p class="mt-1 text-sm text-dusk-500">
        How Mira spent her tokens on this story. Every briefing logs its own footprint
        so the Xiaomi MiMo team can audit usage end-to-end.
      </p>
      <dl class="mt-5 space-y-3 text-sm">
        <div class="flex items-center justify-between border-b rule pb-2">
          <dt class="text-dusk-500">Reasoning (outline + write)</dt>
          <dd class="font-display text-base font-semibold tabular-nums">{story.tokens.reasoning.toLocaleString()}</dd>
        </div>
        <div class="flex items-center justify-between border-b rule pb-2">
          <dt class="text-dusk-500">Vision (imagery polish)</dt>
          <dd class="font-display text-base font-semibold tabular-nums">{story.tokens.vision.toLocaleString()}</dd>
        </div>
        <div class="flex items-center justify-between">
          <dt class="text-dusk-500">TTS (characters)</dt>
          <dd class="font-display text-base font-semibold tabular-nums">{story.tokens.ttsChars.toLocaleString()}</dd>
        </div>
      </dl>
      <div class="mt-5 rounded-xl bg-cream-100/80 p-3 text-xs text-dusk-500">
        <strong>Setting:</strong> {story.meta.setting}<br />
        <strong>Theme:</strong> {story.meta.theme}
      </div>
    </aside>
  </header>

  <div class="mt-10">
    <StoryPlayer {story} />
  </div>

  <section class="mt-12 grid gap-6 md:grid-cols-2">
    <div class="card p-6">
      <div class="text-xs uppercase tracking-[0.16em] text-dusk-400">Imagery, line by line</div>
      <p class="mt-1 text-sm text-dusk-500">
        Each line's illustration cue, polished by MiMo's vision pass. Use these
        to draw along, or to picture the scene in your head while you read.
      </p>
      <ul class="mt-5 space-y-3 text-sm">
        {#each story.lines as line}
          <li class="flex gap-3 border-b rule pb-3 last:border-0">
            <div class="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-cream-100 text-[10px] font-semibold tabular-nums text-dusk-500">
              {line.id}
            </div>
            <div>
              <div class="text-dusk-500">{line.imagery}</div>
            </div>
          </li>
        {/each}
      </ul>
    </div>

    <div class="card p-6">
      <div class="text-xs uppercase tracking-[0.16em] text-dusk-400">If your child asks…</div>
      <ul class="mt-4 space-y-4 text-sm text-dusk-500">
        <li>
          <strong class="text-ink">“Can we hear it again?”</strong><br />
          Yes. Mira saves every story you generate, in your library, forever.
        </li>
        <li>
          <strong class="text-ink">“Can the next one be about dinosaurs?”</strong><br />
          Tap <em>Create a story</em> and write “dinosaurs” in interests. New story in five seconds.
        </li>
        <li>
          <strong class="text-ink">“Why does her voice sound different?”</strong><br />
          Each story uses a calm voice. We never use voices that imitate real people.
        </li>
      </ul>

      <a
        href="/create"
        class="mt-6 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream-50"
      >
        Make another for {story.hero.name} →
      </a>
    </div>
  </section>
</section>
