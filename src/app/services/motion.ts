/**
 * Reduced-motion helpers.
 *
 * The global `@media (prefers-reduced-motion: reduce)` block in styles.scss
 * handles CSS transitions and animations. These helpers cover the JavaScript
 * side, which CSS cannot reach: programmatic smooth scrolling, video autoplay,
 * and carousel auto-advance.
 */

/** True when the user has asked the OS to reduce motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * `'smooth'` normally, `'auto'` (instant) when the user prefers reduced motion.
 * Pass straight into `window.scrollTo({ behavior: scrollBehavior() })`.
 */
export function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

/** Current height of the sticky header, falling back to the CSS token value. */
export function headerOffset(): number {
  if (typeof document === 'undefined') return 80;
  return document.querySelector<HTMLElement>('.header')?.clientHeight ?? 80;
}

/**
 * Scroll a section into view below the sticky header, honouring reduced motion.
 * Replaces the three hand-rolled copies of this logic that hardcoded `80`.
 */
export function scrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (!element) return;
  window.scrollTo({
    top: element.offsetTop - headerOffset(),
    behavior: scrollBehavior(),
  });
}
