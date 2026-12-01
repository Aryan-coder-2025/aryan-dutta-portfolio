import { useEffect, type RefObject } from "react";

/**
 * Reveals elements matching `selector` inside `containerRef` as they enter or
 * sit above the viewport, ensuring sections are never stuck hidden on hash jumps.
 */
export function useRevealOnScroll(
  containerRef: RefObject<HTMLElement | null>,
  selector: string,
  visibleClass: string,
  threshold = 0.05
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const elements = Array.from(root.querySelectorAll(selector));
    if (elements.length === 0) return;

    const reveal = (el: Element) => el.classList.add(visibleClass);

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold }
    );

    for (const el of elements) {
      // Reveal immediately if already within or above the current viewport.
      if (el.getBoundingClientRect().top < window.innerHeight) {
        reveal(el);
      } else {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [containerRef, selector, visibleClass, threshold]);
}
