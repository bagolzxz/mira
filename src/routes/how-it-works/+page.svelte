<script lang="ts">
  const stages = [
    {
      n: '01',
      name: 'Outline',
      model: 'mimo-v2.5-reasoning',
      blurb:
        'A director prompt asks the reasoning model for a four-stage skeleton — Opening, Rising, Wonder, Soothing — plus a one-line library-card blurb. Strictly typed JSON; we never trust prose.',
      detail: '~5K tokens · ~1.4s'
    },
    {
      n: '02',
      name: 'Write',
      model: 'mimo-v2.5-reasoning',
      blurb:
        'A writer prompt turns the skeleton into 8–14 short narrated lines. Each line is one or two sentences, with an imagery cue describing what the child sees in their head.',
      detail: '~6K tokens · ~3.2s'
    },
    {
      n: '03',
      name: 'Caption',
      model: 'mimo-v2.5-vision',
      blurb:
        'The vision model polishes the imagery cues — keeping them sensory, present-tense, under 24 words. Optional: if it fails, the story still ships beautifully.',
      detail: '~3K tokens · ~1.8s'
    },
    {
      n: '04',
      name: 'Speak',
      model: 'mimo-v2.5-tts',
      blurb:
        'The TTS model renders the assembled script to a calm MP3 narration. Voice defaults to "lullaby". Bilingual: English and Bahasa Indonesia today; Mandarin queued.',
      detail: '~5K characters · ~4s'
    }
  ];

  const safetyRails = [
    { k: 'No scary content.', v: 'The director system prompt forbids monsters that actually hurt anyone, loud sudden action in the Soothing stage, or the child\'s real-world fears.' },
    { k: 'No fake voices.', v: 'We use generic, calming voices. No imitation of public figures or family members.' },
    { k: 'No child data stored.', v: 'The prompt the parent types is held in memory only as long as it takes to render. Then discarded.' },
    { k: 'Pronouns are absolute.', v: 'The child\'s pronouns are propagated into both prompts; the model is told never to use generic "the boy / the girl".' }
  ];

  const tokens = [
    { stage: 'Reasoning', usage: '~11,000 tokens / story', model: 'mimo-v2.5-reasoning' },
    { stage: 'Vision', usage: '~3,000 tokens / story', model: 'mimo-v2.5-vision' },
    { stage: 'TTS', usage: '~5,000 chars / story', model: 'mimo-v2.5-tts' }
  ];
</script>

<svelte:head>
  <title>How Mira works — pipeline + safety</title>
</svelte:head>

<section class="mx-auto max-w-5xl px-5 pb-20 pt-12">
  <div class="font-display text-xs uppercase tracking-[0.18em] text-dusk-400">
    How Mira works
  </div>
  <h1 class="mt-2 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
    Three Xiaomi MiMo models, one quiet pipeline.
  </h1>
  <p class="mt-5 max-w-2xl text-dusk-500">
    Every bedtime story Mira reads aloud is the output of a four-stage pipeline
    designed end-to-end against the Xiaomi MiMo platform. It is deterministic
    enough to audit, soft enough to put a child to sleep, and small enough to
    fit on one page.
  </p>

  <ol class="mt-12 space-y-4">
    {#each stages as s}
      <li class="grid gap-5 rounded-3xl border rule bg-white p-6 shadow-pillow sm:grid-cols-[110px_1fr_180px]">
        <div class="font-display text-5xl font-semibold tracking-tight text-peach-400">{s.n}</div>
        <div>
          <div class="font-display text-xl font-semibold tracking-tight">{s.name}</div>
          <p class="mt-2 max-w-md text-sm text-dusk-500">{s.blurb}</p>
        </div>
        <div class="self-start text-right">
          <div class="rounded-lg bg-cream-100 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-dusk-500">
            {s.model}
          </div>
          <div class="mt-2 text-xs text-dusk-400 tabular-nums">{s.detail}</div>
        </div>
      </li>
    {/each}
  </ol>

  <section class="mt-16">
    <h2 class="font-display text-2xl font-semibold tracking-tight">Per-story footprint</h2>
    <p class="mt-2 max-w-2xl text-dusk-500">
      Mira deliberately exercises all three MiMo families per request. This
      is the average load one bedtime story produces on the platform.
    </p>

    <div class="mt-6 grid gap-4 md:grid-cols-3">
      {#each tokens as t}
        <div class="card p-5">
          <div class="text-xs uppercase tracking-wider text-dusk-400">{t.stage}</div>
          <div class="mt-2 font-display text-3xl font-semibold tracking-tight">{t.usage.split(' ')[0]}</div>
          <div class="mt-1 text-xs text-dusk-500">{t.usage.split(' ').slice(1).join(' ')}</div>
          <div class="mt-4 rounded-lg bg-cream-100 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-dusk-500">
            {t.model}
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section class="mt-16">
    <h2 class="font-display text-2xl font-semibold tracking-tight">Safety rails</h2>
    <p class="mt-2 max-w-2xl text-dusk-500">
      A bedtime story has a higher bar than most LLM use cases. The
      system prompts, schema, and rendering all enforce these rules.
    </p>

    <div class="mt-6 grid gap-4 md:grid-cols-2">
      {#each safetyRails as r}
        <div class="card p-5">
          <div class="font-display text-base font-semibold">{r.k}</div>
          <p class="mt-2 text-sm text-dusk-500">{r.v}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="mt-16 rounded-3xl border rule bg-dusk-gradient p-8 text-cream-50">
    <div class="text-xs uppercase tracking-[0.18em] text-peach-200/80">In production</div>
    <h2 class="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight">
      One MiMo key in, one fall-asleep moment out.
    </h2>
    <p class="mt-4 max-w-2xl text-cream-50/75">
      All Mira needs to switch on the full pipeline is a single
      <code class="rounded bg-white/10 px-1.5 py-0.5 text-cream-50">MIMO_API_KEY</code>
      environment variable. The demo you see today already runs the pipeline
      structurally — the difference with the key set is that the audio is
      rendered by MiMo TTS instead of falling back to your browser's voice.
    </p>

    <pre class="mt-5 overflow-auto rounded-2xl border border-white/10 bg-black/30 p-4 text-xs leading-relaxed text-cream-50/90"><code>{`const mimo = new OpenAI({
  apiKey: process.env.MIMO_API_KEY,
  baseURL: 'https://platform.xiaomimimo.com/v1'
});

// Stages 1+2: reasoning
const story = await mimo.chat.completions.create({
  model: 'mimo-v2.5-reasoning',
  response_format: { type: 'json_object' },
  messages: [...]
});

// Stage 4: TTS
const mp3 = await mimo.audio.speech.create({
  model: 'mimo-v2.5-tts',
  voice: 'lullaby',
  input: assembledScript
});`}</code></pre>
  </section>
</section>
