import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently under the reading line
 * (35% from the top of the viewport). At the very bottom of the page
 * the last section wins, so short final sections can still become active.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const key = sectionIds.join(",");
  const [active, setActive] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const ids = key.split(",").filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      let current = ids[0] ?? "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      if (atBottom) current = ids[ids.length - 1] ?? current;

      setActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return active;
}
