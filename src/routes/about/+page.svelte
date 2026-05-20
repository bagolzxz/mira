<script lang="ts">
  import MoonStar from '$lib/components/MoonStar.svelte';
</script>

<svelte:head>
  <title>About Mira</title>
</svelte:head>

<section class="mx-auto max-w-3xl px-5 pb-20 pt-14">
  <span class="pill">
    <MoonStar size={14} />
    A small note from the maker
  </span>

  <h1 class="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
    Mira was built for a tired five-year-old, in Bekasi, on a Tuesday night.
  </h1>

  <div class="prose-mira mt-8 space-y-5 font-display text-lg leading-[1.7] text-ink">
    <p>
      I wanted a story for my niece that didn't end in a chase, didn't end in
      tears, and didn't end in a moral I had to explain afterwards. I wanted
      a story that pictured her — by name — in a small adventure she could
      hold like a warm cup while she drifted off.
    </p>
    <p>
      The internet has many storybooks. None of them know her name. None of
      them know that this week, she really loves trains, and a particular fox
      from a Studio Ghibli film, and very small things.
    </p>
    <p>
      Mira is the smallest possible app that fixes that — once a night, in
      five seconds, in a calm voice.
    </p>
    <p>
      Under the hood, Mira chains three of Xiaomi's MiMo models: a reasoning
      model directs and writes, a vision model polishes the imagery, and a
      TTS model reads the story aloud. The pipeline is short on purpose. The
      story is short on purpose. The voice is calm on purpose.
    </p>
    <p class="ornament text-center text-dusk-400">
      <em>Built for the Xiaomi MiMo Orbit creator program, May 2026.</em>
    </p>
  </div>

  <hr class="my-12 border-dusk-100" />

  <div class="grid gap-5 sm:grid-cols-2">
    <div class="card p-5">
      <div class="font-display text-base font-semibold">For parents</div>
      <p class="mt-2 text-sm text-dusk-500">
        Mira will never store the prompt you type. We don't have an account
        system. The library you see is the same library every visitor sees —
        seed stories, not personal data.
      </p>
    </div>
    <div class="card p-5">
      <div class="font-display text-base font-semibold">For the MiMo reviewer</div>
      <p class="mt-2 text-sm text-dusk-500">
        Pipeline trace is available on every story page. The repo includes a
        ready-to-run script that posts to <code class="rounded bg-cream-100 px-1.5 py-0.5 text-xs">/api/generate</code> with a sample request — copy/paste from <code class="rounded bg-cream-100 px-1.5 py-0.5 text-xs">README.md</code>.
      </p>
    </div>
  </div>

  <div class="mt-10 text-center">
    <a
      href="/create"
      class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream-50"
    >
      Make tonight's story →
    </a>
  </div>
</section>
