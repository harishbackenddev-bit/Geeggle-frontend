import { useEffect } from "react";

/** Scroll-reveal from the designer's HTML: adds .gg-reveal then .is-visible when the element enters the viewport.
 *  Re-run by passing deps (e.g. when API data finishes loading). */
export function useReveal(selectors: string[], deps: any[] = []) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-motion");
    const items: Element[] = [];
    selectors.forEach((sel) =>
      document.querySelectorAll(sel).forEach((el, i) => {
        if (!el.classList.contains("gg-reveal")) {
          el.classList.add("gg-reveal");
          (el as HTMLElement).style.transitionDelay = `${(i % 5) * 90}ms`;
        }
        items.push(el);
      })
    );
    if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries, obs) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach((el) => { if (!el.classList.contains("is-visible")) io.observe(el); });
    return () => { io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => () => { document.documentElement.classList.remove("js-motion"); }, []);
}
