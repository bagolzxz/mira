<script lang="ts">
  import { page } from '$app/state';
  import MoonStar from './MoonStar.svelte';
  import { cx } from '$lib/utils';

  const links = [
    { href: '/library', label: 'Library' },
    { href: '/create', label: 'Create a story' },
    { href: '/how-it-works', label: 'How it works' },
    { href: '/about', label: 'About' }
  ];

  const isActive = (href: string) =>
    href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);
</script>

<header class="sticky top-0 z-30 border-b rule bg-cream-50/85 backdrop-blur">
  <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
    <a
      href="/"
      class="group inline-flex items-center gap-2.5 text-ink"
      aria-label="Mira home"
    >
      <span class="grid h-9 w-9 place-items-center rounded-2xl bg-ink shadow-pillow">
        <MoonStar size={20} tone="cream" />
      </span>
      <span class="flex items-baseline gap-2">
        <span class="font-display text-xl font-semibold tracking-tight">Mira</span>
        <span class="hidden text-[11px] uppercase tracking-[0.16em] text-dusk-400 sm:inline">
          bedtime stories
        </span>
      </span>
    </a>

    <nav class="hidden items-center gap-1 md:flex">
      {#each links as link}
        <a
          href={link.href}
          class={cx(
            'rounded-full px-3.5 py-1.5 text-sm transition',
            isActive(link.href)
              ? 'bg-ink text-cream-50'
              : 'text-dusk-500 hover:bg-cream-100'
          )}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <a
      href="/create"
      class="inline-flex items-center gap-1.5 rounded-full bg-peach-400 px-4 py-2 text-sm font-medium text-ink shadow-pillow transition hover:bg-peach-300"
    >
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14"/>
      </svg>
      Tonight
    </a>
  </div>
</header>
