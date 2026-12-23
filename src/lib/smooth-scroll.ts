import Lenis from "lenis";

let lenis: Lenis | null = null;

/* Eased page scrolling, the same library landonorris.com uses. The page still scrolls
   natively underneath, so sticky sections, scroll-linked motion and anchor links keep working.
   Touch devices keep their own native momentum; people who ask for reduced motion get none. */
export function startSmoothScroll() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09,
    wheelMultiplier: 1,
  });
}

/* Carry on after a sideways swipe, the way a finger flick keeps a list moving. */
export function glideBy(distance: number) {
  const top = window.scrollY + distance;
  if (lenis) lenis.scrollTo(top, { duration: 0.7, easing: (t) => 1 - (1 - t) ** 3 });
  else window.scrollTo({ top });
}

/* Slow at both ends, so a long jump never starts or stops with a jolt. */
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/* Glide to a section from a menu, dock or hero link. Contact sits behind the page and is
   revealed at the very bottom, so its link goes to the end of the document.
   Longer trips get more time, from 0.9 s up to 1.8 s. A wheel or touch stops the glide. */
export function glideTo(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  const top =
    selector === "#contact"
      ? document.documentElement.scrollHeight - window.innerHeight
      : el.getBoundingClientRect().top + window.scrollY;

  if (!lenis) {
    window.scrollTo({ top, behavior: "auto" });
    return;
  }

  const screens = Math.abs(top - window.scrollY) / window.innerHeight;
  lenis.scrollTo(top, { duration: Math.min(1.8, 0.8 + screens * 0.15), easing: easeInOut });
}
