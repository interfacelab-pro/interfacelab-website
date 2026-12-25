"use client";

import { useEffect } from "react";

/** How far below the screen a block is moved to its starting position. */
const APPROACH = "0px 0px 50% 0px";
/** A block arrives once this much of the screen is above its top edge. */
const ENTER = "0px 0px -6% 0px";
/** Layered objects wait until enough of them shows for the settling to be seen. */
const OBJECTS = ".showcase-stage, .study-stage, .artefact";
const ENTER_OBJECT = "0px 0px -28% 0px";
const MAX_ORDER = 4;

/**
 * Sets data-motion on [data-reveal] blocks and layered objects; styles/motion.css does the moving.
 *
 * Nothing happens until the visitor scrolls, and only a block that is still
 * below the screen is offset. A block that is already visible is left alone, so
 * without JavaScript, after a jump, or if an observer fails, the text is there.
 */
export function MotionObserver() {
  useEffect(() => {
    const allowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const blocks = document.querySelectorAll<HTMLElement>(`[data-reveal], ${OBJECTS}`);
    let approach: IntersectionObserver | undefined;
    let enter: IntersectionObserver | undefined;
    let enterObject: IntersectionObserver | undefined;

    const clear = (block: HTMLElement) => {
      delete block.dataset.motion;
      block.style.removeProperty("--motion-order");
    };

    const play = (block: HTMLElement, order: number) => {
      block.style.setProperty("--motion-order", String(Math.min(order, MAX_ORDER)));
      block.dataset.motion = "play";
      const running = block.getAnimations({ subtree: true }).map((animation) => animation.finished);
      void Promise.allSettled(running).then(() => clear(block));
    };

    const start = () => {
      if (!allowed.matches) return;

      const onEnter: IntersectionObserverCallback = (entries, observer) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            observer.unobserve(entry.target);
            play(entry.target as HTMLElement, order);
          });
      };
      enter = new IntersectionObserver(onEnter, { rootMargin: ENTER });
      enterObject = new IntersectionObserver(onEnter, { rootMargin: ENTER_OBJECT });

      approach = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const block = entry.target as HTMLElement;
            approach?.unobserve(block);
            if (block.getBoundingClientRect().top < window.innerHeight) continue;
            block.dataset.motion = "held";
            (block.matches(OBJECTS) ? enterObject : enter)?.observe(block);
          }
        },
        { rootMargin: APPROACH },
      );

      blocks.forEach((block) => approach?.observe(block));
    };

    const stop = () => {
      window.removeEventListener("scroll", start);
      approach?.disconnect();
      enter?.disconnect();
      enterObject?.disconnect();
      blocks.forEach(clear);
    };

    window.addEventListener("scroll", start, { once: true, passive: true });
    allowed.addEventListener("change", stop);
    return () => {
      allowed.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return null;
}
