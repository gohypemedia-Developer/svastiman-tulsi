/**
 * Unified Smooth Scroll Utility for Svastimān
 * Bridges programmatically triggered scrolls (buttons, anchor clicks, hash jumps)
 * with the active Lenis virtual scroll instance.
 */

export function scrollToTarget(
  target: HTMLElement | string,
  options?: { offset?: number; duration?: number }
) {
  if (typeof window === "undefined") return;

  const offset = options?.offset ?? -88;
  const duration = options?.duration ?? 1.2;

  const element =
    typeof target === "string"
      ? document.getElementById(target.replace("#", ""))
      : target;

  if (!element) return;

  const win = window as unknown as {
    lenis?: {
      scrollTo: (
        target: Element | number | string,
        opts?: { offset?: number; duration?: number; immediate?: boolean }
      ) => void;
    };
  };

  if (win.lenis && typeof win.lenis.scrollTo === "function") {
    win.lenis.scrollTo(element, { offset, duration });
  } else {
    const top = element.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }
}
