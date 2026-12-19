"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Options = {
  revealSelector?: string;
  parallaxSelector?: string;
  revealY?: number;
  revealDuration?: number;
  revealStagger?: number;
  start?: string;
};

export function useGsapReveal(
  sectionRef: RefObject<HTMLElement | null>,
  options: Options = {},
) {
  const {
    revealSelector = "[data-reveal]",
    parallaxSelector = "[data-parallax]",
    revealY = 60,
    revealDuration = 1.1,
    revealStagger = 0.12,
    start = "top 85%",
  } = options;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>(revealSelector);

      reveals.forEach((target, i) => {
        const customY = target.dataset.revealY;
        const customDelay = target.dataset.revealDelay;
        const customDuration = target.dataset.revealDuration;

        gsap.fromTo(
          target,
          {
            opacity: 0,
            y: customY ? Number(customY) : revealY,
            filter: "blur(8px)",
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: customDuration ? Number(customDuration) : revealDuration,
            delay: customDelay ? Number(customDelay) : i * revealStagger,
            ease: "power3.out",
            scrollTrigger: {
              trigger: target,
              start,
              toggleActions: "play none none none",
            },
          },
        );
      });

      const parallaxLayers = gsap.utils.toArray<HTMLElement>(parallaxSelector);

      parallaxLayers.forEach((layer) => {
        const speed = Number(layer.dataset.parallaxSpeed ?? "0.3");
        const distance = 200 * speed;

        gsap.fromTo(
          layer,
          { yPercent: -distance / 10 },
          {
            yPercent: distance / 10,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, [sectionRef, revealSelector, parallaxSelector, revealY, revealDuration, revealStagger, start]);
}
