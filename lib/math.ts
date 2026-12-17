/** Clamp a number to [0, 1]. */
export const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Linearly interpolate between a and b by t. */
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Cubic Hermite interpolation between edges a and b. */
export const smoothstep = (a: number, b: number, x: number): number => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Configure an inline decorative <video> element for reliable muted autoplay
 * across browsers and forward it to a ref callback or ref slot.
 */
export function bindMutedVideo(
  el: HTMLVideoElement | null,
  assign: (node: HTMLVideoElement | null) => void,
): void {
  if (el) {
    el.muted = true;
    el.playsInline = true;
  }
  assign(el);
}
