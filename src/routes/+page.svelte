<script lang="ts">
  import { SEED_STORIES } from '$lib/stories';
  import StoryCard from '$lib/components/StoryCard.svelte';
  import MoonStar from '$lib/components/MoonStar.svelte';

  const featured = SEED_STORIES.slice(0, 3);

  const promises = [
    { icon: '🌙', title: 'A new story every night', text: 'Personalised in your child\'s name. Five seconds to start.' },
    { icon: '🕊️', title: 'No scary content. Ever.', text: 'Endings are always gentle. Monsters never win.' },
    { icon: '🎧', title: 'Read aloud, beautifully', text: 'A calm voice narrates the whole story — hands-free.' },
    { icon: '🌏', title: 'English & Bahasa Indonesia', text: 'Mandarin coming. Cultural settings respected.' }
  ];

  const featureBullets = [
    { k: 'Multi-model AI', v: 'Three Xiaomi MiMo models in concert: reasoning, vision, TTS.' },
    { k: 'Hand-tuned prompts', v: 'A director model outlines four stages — no scary, no loud, soothing ending.' },
    { k: 'Synced transcript', v: 'See each line glow as the narrator reads it. Tap to jump.' },
    { k: 'Quiet by design', v: 'No notifications, no analytics, no child data stored anywhere.' }
  ];
</script>

<svelte:head>
  <title>Mira — bedtime stories, made for your kid</title>
</svelte:head>

<!-- ── Hero ─────────────────────────────────────────────────────────────── -->
<section class="relative overflow-hidden">
  <div class="pointer-events-none absolute inset-0">
    <div class="absolute -left-32 top-10 h-72 w-72 rounded-full bg-peach-200/60 blur-3xl"></div>
    <div class="absolute right-0 top-40 h-80 w-80 rounded-full bg-dusk-100/60 blur-3xl"></div>
  </div>

  <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
    <div>
      <span class="pill">
        <MoonStar size={14} />
        Powered by Xiaomi MiMo
      </span>

      <h1 class="mt-5 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.04] tracking-tight">
        A new bedtime story <br />
        <em class="font-display italic text-peach-500">just for your kid</em>,
        <br />
        every single night.
      </h1>

      <p class="mt-5 max-w-xl text-lg text-dusk-500">
        Tell Mira your child's name, age and a couple of things they're into right now.
        In five seconds, she writes a calm, original story — and reads it aloud
        in a soft voice while your child falls asleep.
      </p>

      <div class="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="/create"
          class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream-50 shadow-pillow transition hover:bg-dusk-700"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7"/>
          </svg>
          Make tonight's story
        </a>
        <a
          href="/story/sleepy-cloud-train"
          class="inline-flex items-center gap-2 rounded-full border rule bg-white px-5 py-3 text-sm font-medium text-ink transition hover:border-dusk-200"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          Listen to one first
        </a>
      </div>

      <dl class="mt-10 grid max-w-md grid-cols-3 gap-5 text-sm">
        <div>
          <dt class="text-xs uppercase tracking-wider text-dusk-400">Length</dt>
          <dd class="mt-1 font-display text-2xl font-semibold">5 min</dd>
        </div>
        <div>
          <dt class="text-xs uppercase tracking-wider text-dusk-400">Languages</dt>
          <dd class="mt-1 font-display text-2xl font-semibold">EN · ID</dd>
        </div>
        <div>
          <dt class="text-xs uppercase tracking-wider text-dusk-400">Ages</dt>
          <dd class="mt-1 font-display text-2xl font-semibold">3–9</dd>
        </div>
      </dl>
    </div>

    <!-- Hero illustration: layered crescent + stars + a tiny story card. -->
    <div class="relative">
      <div class="relative aspect-[5/6] overflow-hidden rounded-[2rem] bg-dusk-gradient p-8 shadow-pillow">
        <svg viewBox="0 0 320 380" class="h-full w-full" aria-hidden="true">
          <!-- stars -->
          <g fill="#fff3d6">
            {#each Array(40) as _, i}
              <circle
                cx={(i * 53) % 320}
                cy={(i * 91) % 380}
                r={(i % 4) * 0.7 + 0.5}
                opacity={0.3 + (i % 7) * 0.08}
              />
            {/each}
          </g>
          <!-- crescent moon -->
          <g transform="translate(220 110)">
            <circle r="62" fill="#fff3d6" />
            <circle r="62" cx="-22" cy="-10" fill="#241e3d" />
          </g>
          <!-- gentle hills -->
          <path d="M-10 320 Q60 270 130 310 T270 295 T330 320 V400 H-10 Z" fill="#352c55" opacity="0.85" />
          <path d="M-10 350 Q90 310 200 345 T330 350 V400 H-10 Z" fill="#241e3d" />
          <!-- little house with lit window -->
          <g transform="translate(150 280)">
            <path d="M0 30 L20 14 L40 30 V52 H0 Z" fill="#fff3d6" opacity="0.95" />
            <rect x="14" y="34" width="12" height="14" fill="#ffae80" />
          </g>
        </svg>

        <!-- floating story card overlay -->
        <div class="absolute bottom-5 left-5 right-5 rounded-2xl border rule bg-white/95 p-4 shadow-pillow backdrop-blur">
          <div class="flex items-start gap-3">
            <div class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink">
              <MoonStar size={20} tone="cream" />
            </div>
            <div>
              <div class="text-[10px] uppercase tracking-[0.16em] text-dusk-400">Now reading</div>
              <div class="font-display text-base font-semibold leading-tight">The Sleepy Cloud Train</div>
              <div class="mt-1 text-xs text-dusk-400">for Luna, age 4 · 4:30 left</div>
            </div>
          </div>
          <div class="mt-3 h-1 overflow-hidden rounded-full bg-cream-200">
            <div class="h-full w-1/3 rounded-full bg-peach-400"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ── Quiet promises ───────────────────────────────────────────────────── -->
<section class="border-y rule bg-cream-100/60 py-14">
  <div class="mx-auto max-w-6xl px-5">
    <div class="font-display text-xs uppercase tracking-[0.18em] text-dusk-400">Quiet promises</div>
    <h2 class="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
      Built for the bedtime hour, not for engagement.
    </h2>

    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {#each promises as p}
        <div class="card p-5">
          <div class="text-2xl">{p.icon}</div>
          <div class="mt-3 font-display text-base font-semibold">{p.title}</div>
          <p class="mt-1 text-sm text-dusk-500">{p.text}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- ── Featured stories ─────────────────────────────────────────────────── -->
<section class="py-14">
  <div class="mx-auto max-w-6xl px-5">
    <div class="flex items-end justify-between gap-4">
      <div>
        <div class="font-display text-xs uppercase tracking-[0.18em] text-dusk-400">From the library</div>
        <h2 class="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Three stories you can read tonight.
        </h2>
      </div>
      <a href="/library" class="hidden text-sm text-dusk-500 underline underline-offset-4 hover:text-ink sm:inline">
        See all →
      </a>
    </div>

    <div class="mt-8 grid gap-5 md:grid-cols-3">
      {#each featured as story, i}
        <StoryCard {story} index={i} />
      {/each}
    </div>
  </div>
</section>

<!-- ── How it works (short) ─────────────────────────────────────────────── -->
<section class="bg-cream-100/60 py-14">
  <div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.1fr]">
    <div>
      <div class="font-display text-xs uppercase tracking-[0.18em] text-dusk-400">How Mira works</div>
      <h2 class="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Three Xiaomi MiMo models, one quiet voice.
      </h2>
      <p class="mt-4 max-w-md text-dusk-500">
        Mira chains MiMo's reasoning, vision, and TTS models into a single
        pipeline. The reasoning model directs and writes the story; the vision
        model polishes its imagery so each line could be illustrated; the TTS
        model reads it aloud in a calming voice.
      </p>
      <a
        href="/how-it-works"
        class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink ink-link"
      >
        See the full pipeline →
      </a>
    </div>

    <ul class="space-y-3">
      {#each featureBullets as b, i}
        <li class="flex items-start gap-4 rounded-2xl border rule bg-white p-4">
          <div class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink font-display text-sm font-semibold text-cream-50">
            {i + 1}
          </div>
          <div>
            <div class="font-display text-base font-semibold">{b.k}</div>
            <div class="mt-0.5 text-sm text-dusk-500">{b.v}</div>
          </div>
        </li>
      {/each}
    </ul>
  </div>
</section>

<!-- ── Final CTA ────────────────────────────────────────────────────────── -->
<section class="py-20">
  <div class="mx-auto max-w-3xl px-5 text-center">
    <div class="inline-grid h-12 w-12 place-items-center rounded-2xl bg-ink shadow-pillow">
      <MoonStar size={26} tone="cream" />
    </div>
    <h2 class="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
      Tonight, you don't have to make it up.
    </h2>
    <p class="mt-4 text-dusk-500">
      Tell Mira a few small things about your child. She'll do the rest.
    </p>
    <a
      href="/create"
      class="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-cream-50 shadow-pillow transition hover:bg-dusk-700"
    >
      Make tonight's story →
    </a>
  </div>
</section>
