export const motionQuery = "(prefers-reduced-motion: no-preference)";

export function preferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia(motionQuery).matches ? "smooth" : "instant";
}

type MountMotion = (progress: HTMLElement) => () => void;

export function watchScrollMotion(
  progress: HTMLElement,
  preference = window.matchMedia(motionQuery),
  load: () => Promise<{ mountScrollMotion: MountMotion }> = () => import("./scroll-motion"),
) {
  let cleanup: (() => void) | undefined;
  let disposed = false;

  async function syncMotion() {
    cleanup?.();
    cleanup = undefined;
    if (!preference.matches) return;

    try {
      const { mountScrollMotion } = await load();
      // A route or preference change may have happened during the import.
      if (!disposed && preference.matches && !cleanup) cleanup = mountScrollMotion(progress);
    } catch (error) {
      // The server-rendered page stays readable if the optional chunk fails.
      console.warn("Scroll animation unavailable", error);
    }
  }

  void syncMotion();
  preference.addEventListener("change", syncMotion);
  return () => {
    disposed = true;
    preference.removeEventListener("change", syncMotion);
    cleanup?.();
  };
}
