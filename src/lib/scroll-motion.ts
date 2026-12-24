import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const desktop = "(min-width: 1024px)";
const headingSelector = 'main h2, section h2, [data-motion="rise"], [data-motion="panel"]';
const gridSelector = '[data-motion="cards"]';

// Only animate new content entering from below. Leave the first screen, deep
// links, keyboard focus and restored browser scroll positions alone.
function reveal(context: gsap.Context, elements: Element[], cards = false) {
  const targets = elements.filter((element) => {
    const { top, height } = element.getBoundingClientRect();
    return height > 0 && top >= window.innerHeight;
  });
  if (!targets.length) return;

  ScrollTrigger.batch(targets, {
    start: "clamp(top bottom)",
    once: true,
    interval: 0.016,
    batchMax: 5,
    onEnter(batch) {
      if (context.isReverted) return;
      const visible = batch.filter((element) =>
        element.isConnected && !element.matches(":focus-within") &&
        element.getBoundingClientRect().top > 0
      );
      if (!visible.length) return;

      context.add(() => {
        const wide = window.matchMedia(desktop).matches;
        gsap.fromTo(visible, {
          opacity: 0.18,
          y: wide ? (cards ? 32 : 22) : 15,
          scale: (_, element: Element) => element.matches('[data-motion="panel"]') ? 0.98 : 1,
          transitionProperty: "none",
        }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: wide ? 0.68 : 0.48,
          stagger: cards ? 0.075 : 0,
          ease: "power3.out",
          clearProps: "opacity,transform,transitionProperty",
        });
      });
    },
  });
}

function animateGrid(grid: HTMLElement) {
  return gsap.context((context) => {
    reveal(context, Array.from(grid.children), true);

    const frames = grid.querySelectorAll<HTMLElement>('[data-motion="media"]');
    if (!frames.length) return;
    const media = gsap.matchMedia();
    media.add(desktop, () => {
      frames.forEach((frame) => {
        const image = frame.querySelector("img");
        if (!image) return;
        gsap.fromTo(image, { scale: 1.1, yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    return () => media.revert();
  });
}

export function mountScrollMotion(progress: HTMLElement) {
  const page = gsap.context((context) => {
    const headings = Array.from(document.querySelectorAll(headingSelector)).filter(
      (element) => !element.closest('[hidden], [role="dialog"], .sr-only') &&
        !element.parentElement?.closest("[data-motion]")
    );
    reveal(context, headings);

    gsap.to(progress, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });

    const showcase = document.querySelector('[data-motion="showcase"]');
    if (!showcase) return;
    const media = gsap.matchMedia();
    media.add(desktop, () => {
      gsap.to(showcase, {
        y: -38,
        scale: 0.96,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
    });
    media.add("(width < 1024px)", (mobile) => reveal(mobile, [showcase]));
    return () => media.revert();
  });

  // Coalesce layout changes from filters, expanded cards, fonts and accordions.
  let frame = 0;
  function scheduleRefresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => ScrollTrigger.refresh());
  }
  const resize = new ResizeObserver(scheduleRefresh);
  resize.observe(document.body);

  // Filters replace cards. Rebind only that list, never the entire document.
  const grids = new Map<HTMLElement, gsap.Context>();
  const changes = new MutationObserver((records) => {
    const changed = new Set(records.map(({ target }) => target as HTMLElement));
    for (const grid of changed) {
      grids.get(grid)?.revert();
      grids.set(grid, animateGrid(grid));
    }
    scheduleRefresh();
  });
  document.querySelectorAll<HTMLElement>(gridSelector).forEach((grid) => {
    grids.set(grid, animateGrid(grid));
    changes.observe(grid, { childList: true });
  });

  function finishOnFocus(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest(`${gridSelector} > *, [data-motion="rise"], [data-motion="panel"]`);
    if (target) gsap.getTweensOf(target).forEach((tween) => tween.progress(1));
  }
  document.addEventListener("focusin", finishOnFocus);

  return () => {
    document.removeEventListener("focusin", finishOnFocus);
    resize.disconnect();
    changes.disconnect();
    cancelAnimationFrame(frame);
    grids.forEach((grid) => grid.revert());
    page.revert();
  };
}
