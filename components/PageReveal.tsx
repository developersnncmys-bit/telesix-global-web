"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";

/**
 * PageReveal — a one-shot GSAP cascade reveal that plays AFTER the
 * Preloader dismisses. Direct children (or any descendant tagged with
 * data-page-reveal) start hidden (opacity 0, slight downward offset,
 * blur) and tween into place in a staggered sequence, giving the page
 * a unified "arrival" moment rather than a bunch of independent
 * whileInView reveals triggering as the user scrolls.
 *
 * Fires on the `telesix:preloader-done` window event (the same signal
 * the Hero's existing reveal state waits on), so Hero's text animation
 * and the page cascade kick off at the exact same moment.
 */

export default function PageReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Targets — any element tagged with data-page-reveal. If none is
    // tagged, fall back to the root's direct children.
    const tagged = root.querySelectorAll<HTMLElement>("[data-page-reveal]");
    const targets: HTMLElement[] =
      tagged.length > 0
        ? Array.from(tagged)
        : (Array.from(root.children) as HTMLElement[]);

    if (targets.length === 0) return;

    // Initial hidden state — set immediately so there's no flash of
    // content before the reveal plays.
    gsap.set(targets, {
      opacity: 0,
      y: 40,
      filter: "blur(12px)",
    });

    const play = () => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: reduce ? 0 : 1.1,
        ease: "power3.out",
        stagger: reduce ? 0 : 0.12,
        clearProps: "filter,transform",
      });
    };

    // If the preloader is already gone by the time this component
    // mounts (fast path, cached assets, or no preloader at all), play
    // immediately. Otherwise wait for the dismiss event.
    const done =
      typeof window !== "undefined" &&
      (window as unknown as { __preloaderDone?: boolean }).__preloaderDone;

    if (done) {
      play();
    } else {
      window.addEventListener("telesix:preloader-done", play, { once: true });
    }

    return () => {
      window.removeEventListener("telesix:preloader-done", play);
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
