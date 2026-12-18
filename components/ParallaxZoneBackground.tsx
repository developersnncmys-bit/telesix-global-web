"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * ParallaxZoneBackground — a GSAP parallax backdrop that appears
 * fixed to the viewport ONLY while the children are in view.
 *
 * Instead of nested sticky positioning (which fights with the outer
 * ScrollBackground's own sticky image), this uses a fixed-position
 * backdrop with opacity driven by ScrollTrigger. The backdrop fades
 * in as the zone enters view and fades out as it leaves, giving the
 * illusion of a shared parallax without any stacking-context issues.
 */

export default function ParallaxZoneBackground({
  children,
  src = "/hero1.png",
  baseColor = "#050811",
}: {
  children: ReactNode;
  src?: string;
  baseColor?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const wrapper = wrapperRef.current;
    const backdrop = backdropRef.current;
    const img = imgRef.current;
    if (!wrapper || !backdrop || !img) return;

    const triggers: ScrollTrigger[] = [];

    const build = () => {
      triggers.forEach((t) => t.kill());
      triggers.length = 0;
      gsap.set(img, { clearProps: "transform" });
      gsap.set(backdrop, { clearProps: "opacity,visibility" });

      // Opacity fade — in as the zone enters viewport, out as it leaves.
      const fade = gsap.fromTo(
        backdrop,
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom", // when wrapper top hits viewport bottom
            end: "top top",       // when wrapper top hits viewport top
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      if (fade.scrollTrigger) triggers.push(fade.scrollTrigger);

      const fadeOut = gsap.fromTo(
        backdrop,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "bottom bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      if (fadeOut.scrollTrigger) triggers.push(fadeOut.scrollTrigger);

      if (reduce) return;

      // Parallax tween on the image itself — translate as the user
      // scrolls through the whole zone.
      const vh = window.innerHeight;
      const imgH = img.offsetHeight || img.naturalHeight;
      const yRange = Math.max(0, imgH - vh);

      const parallax = gsap.fromTo(
        img,
        { y: 0, scale: 1 },
        {
          y: -yRange,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        },
      );
      if (parallax.scrollTrigger) triggers.push(parallax.scrollTrigger);
    };

    if (img.complete && img.naturalWidth > 0) {
      build();
    } else {
      img.addEventListener("load", build, { once: true });
    }

    const onResize = () => {
      ScrollTrigger.refresh();
      build();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* Fixed backdrop — rendered at document root (visually) via
          position:fixed. Opacity is scrubbed by GSAP based on where
          the zone wrapper is in the viewport. Negative z-index pushes
          it BEHIND all normal-flow content, which is what we want:
          sections painted ON TOP of a parallax backdrop. */}
      <div
        ref={backdropRef}
        aria-hidden
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ background: baseColor, zIndex: -1, opacity: 0 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt=""
          draggable={false}
          className="absolute max-w-none will-change-transform select-none"
          style={{
            width: "110vw",
            height: "auto",
            left: "-5vw",
            top: 0,
          }}
        />

        {/* Scrim — heavy, so the image reads as atmospheric backdrop
            not foreground artwork. Darkens overall + an extra floor
            at the bottom for text readability. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.78) 50%, rgba(0,0,0,0.88) 100%)",
          }}
        />
      </div>

      {/* The zone wrapper — children render normally in standard flow.
          Backdrop fades in/out based on this wrapper's viewport
          position. No z-index needed; the backdrop is at zIndex: -1
          so default stacking already puts content on top. */}
      <div ref={wrapperRef} className="relative">
        {children}
      </div>
    </>
  );
}
