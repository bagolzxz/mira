<script lang="ts">
  import { page } from '$app/state';
  import MoonStar from '$lib/components/MoonStar.svelte';
</script>

<section class="mx-auto max-w-xl px-5 py-24 text-center">
  <div class="inline-grid h-14 w-14 place-items-center rounded-2xl bg-ink shadow-pillow">
    <MoonStar size={28} tone="cream" />
  </div>
  <h1 class="mt-6 font-display text-5xl font-semibold tracking-tight">{page.status}</h1>
  <p class="mt-3 text-dusk-500">{page.error?.message ?? 'This page must have wandered off into the garden.'}</p>
  <a href="/" class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium ink-link">← Back home</a>
</section>
