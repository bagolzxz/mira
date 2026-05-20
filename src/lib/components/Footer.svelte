<script lang="ts">
  import MoonStar from './MoonStar.svelte';

  const year = new Date().getFullYear();
</script>

<footer class="mt-24 border-t rule bg-cream-100/70">
  <div class="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[1.2fr_1fr_1fr]">
    <div>
      <div class="inline-flex items-center gap-2">
        <span class="grid h-8 w-8 place-items-center rounded-xl bg-ink">
          <MoonStar size={18} tone="cream" />
        </span>
        <span class="font-display text-lg font-semibold">Mira</span>
      </div>
      <p class="mt-3 max-w-sm text-sm text-dusk-500">
        Personalised bedtime stories, written and narrated by AI in a calm voice.
        Built on the Xiaomi MiMo platform.
      </p>
    </div>

    <div>
      <div class="text-xs font-semibold uppercase tracking-[0.16em] text-dusk-400">
        Read
      </div>
      <ul class="mt-3 space-y-2 text-sm text-dusk-500">
        <li><a href="/library" class="ink-link">Library</a></li>
        <li><a href="/create" class="ink-link">Create a story</a></li>
        <li><a href="/how-it-works" class="ink-link">How it works</a></li>
        <li><a href="/about" class="ink-link">About Mira</a></li>
      </ul>
    </div>

    <div>
      <div class="text-xs font-semibold uppercase tracking-[0.16em] text-dusk-400">
        Quiet promises
      </div>
      <ul class="mt-3 space-y-2 text-sm text-dusk-500">
        <li>No scary content. Ever.</li>
        <li>No data on your child is stored.</li>
        <li>You can read along, or just listen.</li>
        <li>Endings are always gentle.</li>
      </ul>
    </div>
  </div>

  <div class="border-t rule">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-dusk-400 sm:flex-row sm:items-center">
      <div>© {year} Mira · Built for the Xiaomi MiMo Orbit creator program.</div>
      <div class="flex items-center gap-3">
        <a href="https://platform.xiaomimimo.com" target="_blank" rel="noreferrer" class="hover:text-dusk-500">MiMo platform</a>
        <span class="opacity-40">·</span>
        <span>EN · ID</span>
      </div>
    </div>
  </div>
</footer>
