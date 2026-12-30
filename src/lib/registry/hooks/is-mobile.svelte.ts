import { MediaQuery } from 'svelte/reactivity';

const DEFAULT_MOBILE_BREAKPOINT = 768;

export class IsMobile extends MediaQuery {
  constructor(breakpoint: number = DEFAULT_MOBILE_BREAKPOINT) {
    // In rem, like Tailwind's `md` (48rem), so JS and CSS switch at the same width
    // whatever the browser's default font size is.
    super(`(width < ${breakpoint / 16}rem)`);
  }
}
