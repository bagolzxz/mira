<script lang="ts">
  import { SEED_STORIES } from '$lib/stories';
  import StoryCard from '$lib/components/StoryCard.svelte';

  const stories = SEED_STORIES;

  const byMood = ['gentle', 'adventurous', 'cosy', 'wondrous'] as const;
  let activeMood: (typeof byMood)[number] | 'all' = $state('all');

  const filtered = $derived(
    activeMood === 'all'
      ? stories
      : stories.filter((s) => s.meta.mood === activeMood)
  );
</script>

<svelte:head>
  <title>Library — Mira</title>
</svelte:head>

<section class="mx-auto max-w-6xl px-5 pb-20 pt-12">
  <div class="font-display text-xs uppercase tracking-[0.18em] text-dusk-400">
    Mira's library
  </div>
  <h1 class="mt-2 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
    Every bedtime story Mira has ever read.
  </h1>
  <p class="mt-4 max-w-xl text-dusk-500">
    Each story stays here forever — yours to replay tomorrow night, or three
    years from now when your kid finds it on their own.
  </p>

  <div class="mt-8 flex flex-wrap items-center gap-2">
    <button
      type="button"
      class="rounded-full border rule px-3 py-1 text-xs font-medium transition {activeMood === 'all' ? 'bg-ink text-cream-50' : 'bg-white hover:bg-cream-100'}"
      onclick={() => (activeMood = 'all')}
    >
      All moods
    </button>
    {#each byMood as mood}
      <button
        type="button"
        class="rounded-full border rule px-3 py-1 text-xs font-medium capitalize transition {activeMood === mood ? 'bg-ink text-cream-50' : 'bg-white hover:bg-cream-100'}"
        onclick={() => (activeMood = mood)}
      >
        {mood}
      </button>
    {/each}
  </div>

  <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {#each filtered as story, i (story.id)}
      <StoryCard {story} index={i} />
    {/each}
    {#if filtered.length === 0}
      <div class="col-span-full rounded-2xl border rule bg-white p-10 text-center text-sm text-dusk-500">
        No stories in that mood yet. <a href="/create" class="ink-link">Make the first one →</a>
      </div>
    {/if}
  </div>
</section>
