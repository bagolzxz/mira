<script lang="ts">
  /** Mira's brand mark — a crescent moon cradling a small star. */
  type Props = { size?: number; tone?: 'cream' | 'ink' };
  const { size = 28, tone = 'ink' }: Props = $props();

  const moonFill = tone === 'cream' ? '#fff3d6' : '#241e3d';
  const starFill = tone === 'cream' ? '#241e3d' : '#fff3d6';
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 32 32"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    d="M22 6a11 11 0 1 0 0 20 8.4 8.4 0 0 1 0-20z"
    fill={moonFill}
    stroke={moonFill}
    stroke-width="0.5"
    stroke-linejoin="round"
  />
  <path
    d="M11 12.6 12.1 15l2.4 1-2.4 1L11 19.4 9.9 17l-2.4-1 2.4-1Z"
    fill={starFill}
  />
</svg>
