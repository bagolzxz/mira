<script lang="ts">
  import MoonStar from '$lib/components/MoonStar.svelte';

  const moods = [
    { id: 'gentle', label: 'Gentle', desc: 'Soft, drifting, perfect for an over-stimulated day.' },
    { id: 'cosy', label: 'Cosy', desc: 'A warm story about kindness, family, small things.' },
    { id: 'wondrous', label: 'Wondrous', desc: 'A pinch of magic — talking moons, stars, hidden doors.' },
    { id: 'adventurous', label: 'Adventurous', desc: 'A small quest, never scary, always returns home.' }
  ] as const;

  let mood: (typeof moods)[number]['id'] = $state('gentle');
  let language: 'en' | 'id' = $state('en');
  let pronouns: 'he/him' | 'she/her' | 'they/them' = $state('she/her');
  let childName = $state('');
  let childAge = $state(5);
  let interests = $state('');
  let setting = $state('');

  let status: 'idle' | 'pending' | 'streaming' = $state('idle');
  let log: { stage: string; message: string }[] = $state([]);
  let lastError = $state('');

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    status = 'pending';
    log = [];
    lastError = '';

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ childName, childAge, pronouns, interests, setting, mood, language })
      });

      if (!res.ok || !res.body) {
        throw new Error(`Request failed (${res.status})`);
      }

      status = 'streaming';
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = '';

      // Parse NDJSON line by line as the pipeline emits stage events.
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          const raw = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!raw) continue;
          const event = JSON.parse(raw);
          if (event.kind === 'stage') {
            log = [...log, { stage: event.stage, message: event.message }];
          } else if (event.kind === 'done') {
            log = [...log, { stage: 'done', message: 'Story ready. Opening…' }];
            // We use sessionStorage to hand the generated story to the story page.
            sessionStorage.setItem(`mira:story:${event.story.slug}`, JSON.stringify(event.story));
            setTimeout(() => (window.location.href = `/story/${event.story.slug}`), 500);
          } else if (event.kind === 'error') {
            lastError = event.message;
            status = 'idle';
          }
        }
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      status = 'idle';
    }
  }
</script>

<svelte:head>
  <title>Create a story — Mira</title>
</svelte:head>

<section class="mx-auto max-w-5xl px-5 pb-20 pt-12">
  <div class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
    <div>
      <span class="pill">
        <MoonStar size={14} />
        Five seconds, one story
      </span>
      <h1 class="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
        Tell Mira about your kid.
      </h1>
      <p class="mt-3 max-w-md text-dusk-500">
        Mira keeps it short and warm. None of this is stored — it lives in
        memory just long enough to write the story, then it's gone.
      </p>

      <form class="mt-8 space-y-5" onsubmit={submit}>
        <fieldset class="grid gap-4 sm:grid-cols-[2fr_1fr_1.2fr]">
          <label class="block">
            <span class="text-xs uppercase tracking-wider text-dusk-400">Their name</span>
            <input
              type="text"
              required
              maxlength="40"
              bind:value={childName}
              placeholder="Luna"
              class="mt-1 w-full rounded-xl border rule bg-white px-3.5 py-2.5 font-display text-lg shadow-pillow focus:border-dusk-300 focus:outline-none"
            />
          </label>
          <label class="block">
            <span class="text-xs uppercase tracking-wider text-dusk-400">Age</span>
            <input
              type="number"
              min="2"
              max="12"
              required
              bind:value={childAge}
              class="mt-1 w-full rounded-xl border rule bg-white px-3.5 py-2.5 font-display text-lg shadow-pillow focus:border-dusk-300 focus:outline-none"
            />
          </label>
          <label class="block">
            <span class="text-xs uppercase tracking-wider text-dusk-400">Pronouns</span>
            <select
              bind:value={pronouns}
              class="mt-1 w-full rounded-xl border rule bg-white px-3.5 py-2.5 font-display text-base shadow-pillow focus:border-dusk-300 focus:outline-none"
            >
              <option value="she/her">she / her</option>
              <option value="he/him">he / him</option>
              <option value="they/them">they / them</option>
            </select>
          </label>
        </fieldset>

        <label class="block">
          <span class="text-xs uppercase tracking-wider text-dusk-400">Things they love right now</span>
          <input
            type="text"
            required
            maxlength="200"
            bind:value={interests}
            placeholder="trains, foxes, the moon"
            class="mt-1 w-full rounded-xl border rule bg-white px-3.5 py-2.5 text-base shadow-pillow focus:border-dusk-300 focus:outline-none"
          />
          <span class="mt-1 block text-xs text-dusk-400">Comma-separated. Three things is the sweet spot.</span>
        </label>

        <label class="block">
          <span class="text-xs uppercase tracking-wider text-dusk-400">Setting (optional)</span>
          <input
            type="text"
            maxlength="120"
            bind:value={setting}
            placeholder="a bamboo forest, a small fishing village, the moon"
            class="mt-1 w-full rounded-xl border rule bg-white px-3.5 py-2.5 text-base shadow-pillow focus:border-dusk-300 focus:outline-none"
          />
        </label>

        <fieldset>
          <span class="text-xs uppercase tracking-wider text-dusk-400">Mood for tonight</span>
          <div class="mt-2 grid gap-2 sm:grid-cols-2">
            {#each moods as m}
              <label class={`flex cursor-pointer items-start gap-3 rounded-2xl border rule bg-white p-3 transition ${mood === m.id ? 'ring-2 ring-ink' : 'hover:border-dusk-200'}`}>
                <input type="radio" name="mood" value={m.id} bind:group={mood} class="mt-1 h-3.5 w-3.5 accent-ink" />
                <span>
                  <span class="block font-display text-base font-semibold">{m.label}</span>
                  <span class="block text-xs text-dusk-500">{m.desc}</span>
                </span>
              </label>
            {/each}
          </div>
        </fieldset>

        <fieldset>
          <span class="text-xs uppercase tracking-wider text-dusk-400">Language</span>
          <div class="mt-2 inline-flex rounded-full border rule bg-white p-1">
            <button
              type="button"
              class={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${language === 'en' ? 'bg-ink text-cream-50' : 'text-dusk-500 hover:bg-cream-100'}`}
              onclick={() => (language = 'en')}
            >English</button>
            <button
              type="button"
              class={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${language === 'id' ? 'bg-ink text-cream-50' : 'text-dusk-500 hover:bg-cream-100'}`}
              onclick={() => (language = 'id')}
            >Bahasa Indonesia</button>
          </div>
        </fieldset>

        <div class="pt-2">
          <button
            type="submit"
            disabled={status !== 'idle'}
            class="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream-50 shadow-pillow transition hover:bg-dusk-700 disabled:cursor-wait disabled:opacity-70"
          >
            {#if status === 'idle'}
              Write tonight's story →
            {:else if status === 'pending'}
              Asking Mira…
            {:else}
              Writing in real time…
            {/if}
          </button>
          {#if lastError}
            <p class="mt-3 max-w-md text-sm text-peach-600">{lastError}</p>
          {/if}
        </div>
      </form>
    </div>

    <aside class="rounded-3xl border rule bg-white p-5 shadow-pillow lg:sticky lg:top-24">
      <div class="text-xs uppercase tracking-[0.16em] text-dusk-400">Live pipeline</div>
      <p class="mt-1 text-sm text-dusk-500">
        Three Xiaomi MiMo models run in sequence. You'll see each step as it lands.
      </p>

      <ol class="mt-5 space-y-3 text-sm">
        {#each ['outline', 'write', 'caption', 'speak'] as step, i}
          {@const event = log.find((l) => l.stage === step)}
          <li class="flex items-start gap-3">
            <div class={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-xs font-semibold ${event ? 'bg-ink text-cream-50' : 'bg-cream-100 text-dusk-400'}`}>
              {i + 1}
            </div>
            <div>
              <div class="font-display text-sm font-semibold capitalize">{step}</div>
              <div class="text-xs text-dusk-500">{event?.message ?? 'waiting…'}</div>
            </div>
          </li>
        {/each}
      </ol>

      {#if log.find((l) => l.stage === 'done')}
        <p class="mt-5 rounded-xl bg-peach-100 p-3 text-xs text-peach-600">
          Story ready. Opening reader…
        </p>
      {/if}

      <div class="mt-6 border-t rule pt-4 text-xs text-dusk-400">
        <strong class="text-dusk-500">No data is stored.</strong>
        Once the story renders, the request you typed is discarded.
      </div>
    </aside>
  </div>
</section>
