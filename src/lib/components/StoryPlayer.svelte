<script lang="ts">
  import type { Story, StoryLine } from '$lib/types';
  import { onDestroy } from 'svelte';
  import { formatMinutes } from '$lib/utils';

  type Props = { story: Story };
  const { story }: Props = $props();

  /**
   * Two playback modes:
   *
   *  - "audio"  — we have a real MP3 from MiMo TTS (best quality).
   *  - "speech" — fall back to the browser's SpeechSynthesis API. Voice
   *               quality varies by OS, but it always works — perfect for
   *               demos that don't have a configured MiMo key.
   *
   * In both modes, we drive a `now` cursor (seconds since play started)
   * and derive the currently-highlighted line from each line's `startsAt`
   * + `duration`. That way the highlight feels alive even in fallback mode.
   */
  type Mode = 'audio' | 'speech';
  const mode: Mode = $derived(story.audioUrl ? 'audio' : 'speech');

  let audioEl: HTMLAudioElement | undefined = $state();
  let isPlaying = $state(false);
  let now = $state(0); // seconds since play start
  let rafId = 0;
  let playStartedAt = 0;
  let utterances: SpeechSynthesisUtterance[] = [];

  /** SSR-safe wrappers around the rAF API. */
  const isBrowser = typeof window !== 'undefined';
  const raf = (cb: FrameRequestCallback) => (isBrowser ? window.requestAnimationFrame(cb) : 0);
  const cancelRaf = (id: number) => {
    if (isBrowser) window.cancelAnimationFrame(id);
  };

  const total = $derived.by(() => {
    const last = story.lines.at(-1);
    return (last?.startsAt ?? 0) + (last?.duration ?? 0);
  });

  const activeLineId = $derived.by(() => {
    for (const line of story.lines) {
      const start = line.startsAt ?? 0;
      const end = start + (line.duration ?? 3);
      if (now >= start && now < end) return line.id;
    }
    return story.lines.at(-1)?.id;
  });

  function tick() {
    if (mode === 'audio') {
      now = audioEl?.currentTime ?? 0;
    } else {
      now = (performance.now() - playStartedAt) / 1000;
    }
    if (isPlaying) rafId = raf(tick);
  }

  function play() {
    if (mode === 'audio') {
      audioEl?.play();
      isPlaying = true;
      playStartedAt = performance.now() - (audioEl?.currentTime ?? 0) * 1000;
      rafId = raf(tick);
      return;
    }
    // SpeechSynthesis fallback — chain one utterance per line.
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    utterances = story.lines.map((l) => {
      const u = new SpeechSynthesisUtterance(l.text);
      u.rate = 0.92;
      u.pitch = 0.95;
      u.lang = story.meta.language === 'id' ? 'id-ID' : 'en-GB';
      return u;
    });
    const outroU = new SpeechSynthesisUtterance(story.outro);
    outroU.rate = 0.88;
    outroU.pitch = 0.95;
    outroU.lang = utterances[0]?.lang ?? 'en-GB';

    isPlaying = true;
    playStartedAt = performance.now();
    rafId = raf(tick);

    for (const u of utterances) window.speechSynthesis.speak(u);
    window.speechSynthesis.speak(outroU);

    outroU.onend = () => {
      isPlaying = false;
      cancelRaf(rafId);
      now = total;
    };
  }

  function pause() {
    if (mode === 'audio') {
      audioEl?.pause();
    } else if (isBrowser && window.speechSynthesis) {
      window.speechSynthesis.pause();
    }
    isPlaying = false;
    cancelRaf(rafId);
  }

  function reset() {
    pause();
    if (mode === 'audio' && audioEl) audioEl.currentTime = 0;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    now = 0;
  }

  function jumpTo(line: StoryLine) {
    const start = line.startsAt ?? 0;
    if (mode === 'audio' && audioEl) {
      audioEl.currentTime = start;
      now = start;
    } else {
      // Speech mode: cancel + replay starting at `line`.
      if (typeof window === 'undefined' || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const idx = story.lines.findIndex((l) => l.id === line.id);
      const tail = story.lines.slice(idx);
      utterances = tail.map((l) => {
        const u = new SpeechSynthesisUtterance(l.text);
        u.rate = 0.92;
        u.pitch = 0.95;
        u.lang = story.meta.language === 'id' ? 'id-ID' : 'en-GB';
        return u;
      });
      playStartedAt = performance.now() - start * 1000;
      now = start;
      isPlaying = true;
      rafId = raf(tick);
      for (const u of utterances) window.speechSynthesis.speak(u);
    }
  }

  onDestroy(() => {
    cancelRaf(rafId);
    if (isBrowser && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  });

  const progress = $derived(Math.min(1, total > 0 ? now / total : 0));
</script>

<section class="card overflow-hidden">
  <div class="border-b rule bg-cream-100/70 px-6 py-4">
    <div class="flex items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="grid h-12 w-12 place-items-center rounded-full bg-ink text-cream-50 shadow-pillow transition hover:bg-dusk-700"
          onclick={() => (isPlaying ? pause() : play())}
          aria-label={isPlaying ? 'Pause story' : 'Play story'}
        >
          {#if isPlaying}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          {:else}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          {/if}
        </button>
        <div>
          <div class="text-xs uppercase tracking-[0.16em] text-dusk-400">Bedtime story</div>
          <div class="font-display text-lg font-semibold">{story.title}</div>
        </div>
      </div>
      <div class="flex items-center gap-2 text-xs text-dusk-400">
        <span class="rounded-full bg-white px-2 py-0.5">{mode === 'audio' ? 'MiMo TTS' : 'browser narration'}</span>
        <span>{formatMinutes(total / 60)}</span>
      </div>
    </div>

    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-200">
      <div
        class="h-full rounded-full bg-peach-400 transition-[width] duration-200"
        style="width: {progress * 100}%"
      ></div>
    </div>

    <div class="mt-3 flex items-center justify-between">
      <button
        type="button"
        class="text-xs text-dusk-400 underline-offset-4 hover:underline"
        onclick={reset}
      >
        Restart from the beginning
      </button>
      <div class="text-xs tabular-nums text-dusk-400">
        {formatMinutes(now / 60)} / {formatMinutes(total / 60)}
      </div>
    </div>
  </div>

  {#if story.audioUrl}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    <audio bind:this={audioEl} src={story.audioUrl} preload="metadata" class="hidden"></audio>
  {/if}

  <div class="paper px-6 py-8 sm:px-10">
    <div class="mx-auto max-w-2xl">
      <div class="font-display ornament text-center text-xs uppercase tracking-[0.18em] text-dusk-400">
        Read aloud
      </div>

      <article class="mt-6 space-y-5 font-display text-[19px] leading-[1.7] text-ink">
        {#each story.lines as line (line.id)}
          <p
            class="story-line cursor-pointer rounded-md px-1 transition"
            data-active={line.id === activeLineId}
            onclick={() => jumpTo(line)}
          >
            {line.text}
          </p>
        {/each}

        <p class="pt-4 text-center font-display italic text-dusk-400">
          {story.outro}
        </p>
      </article>
    </div>
  </div>
</section>
