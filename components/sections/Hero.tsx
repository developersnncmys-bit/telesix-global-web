"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import WorldMapBackground from "../WorldMapBackground";

/* Globe3D is client-only (WebGL needs `window`); dynamic + ssr:false
   avoids a hydration mismatch on the <Canvas> element. */
const Globe3D = dynamic(() => import("../Globe3D"), { ssr: false });

/**
 * Hero — rebuilt on brand surfaces (Edition 01, Dec 2026).
 *
 * Content follows the brand doc exactly:
 *   • Eyebrow: Chivo caps, Royal Gold — locates the brand.
 *   • Headline: Syne — the primary tagline
 *     "Six Capabilities. One Global Partner."
 *   • Supporting line: Chivo caps, Royal Gold, widely tracked —
 *     "Human expertise. AI scale."
 *   • Body: Jost Light — the "About Telesix Global" opener.
 *
 * Surface: Espresso (#1C1512) base that warms toward Umber (#2A201C) as
 * the user scrolls into the expansion. No blue. No plain white. Globe
 * accents sit on this warm-dark palette.
 */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Gate reveal animations on the Preloader finishing its minimum-visible
  // window — otherwise the headline unmasks under the black overlay and
  // the "animation" is gone the moment the user first sees the page.
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const w = window as unknown as { __preloaderDone?: boolean };
    if (w.__preloaderDone) {
      setRevealed(true);
      return;
    }
    const onDone = () => setRevealed(true);
    window.addEventListener("telesix:preloader-done", onDone, { once: true });
    return () => window.removeEventListener("telesix:preloader-done", onDone);
  }, []);

  // Timings aligned with Globe3D PUSH_IN_START = 0.15, PUSH_IN_END = 0.55
  // so the hero animation (text fade + globe push-in + bg/star fade)
  // completes well before the next section slides over the Hero.
  const yText = useTransform(scrollYProgress, [0.15, 0.3], [0, -40]);
  const opacityText = useTransform(scrollYProgress, [0.15, 0.25], [1, 0]);
  const bgOpacity = useTransform(scrollYProgress, [0.45, 0.55], [1, 0]);
  const starOpacity = useTransform(scrollYProgress, [0.48, 0.58], [0, 1]);

  // Section bg: warm dark that drifts from Espresso toward Umber — the two
  // brand "dark" neutrals, so even the colour shift stays on-palette.
  const bgColor = useTransform(
    scrollYProgress,
    [0.15, 0.35, 0.55],
    ["#1C1512", "#231A16", "#2A201C"],
  );

  return (
    <section
      ref={ref}
      id="top"
      className="relative w-full"
      style={{ height: "420vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Hero no longer paints its own background — the body's
            Espresso → near-black vertical gradient shows through so the
            whole page shares one cinematic surface. */}

        {/* Globe3D — now a full-viewport background layer behind the
            text column, oversized (~110vh diameter) and positioned off
            the right edge for the cinematic composition. */}
        <div className="absolute inset-0 z-0">
          <Globe3D scrollRef={ref} scrollYProgress={scrollYProgress} />
        </div>

        {/* Faint world-map backdrop — stays visible, fades late. */}
        <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0">
          <WorldMapBackground className="absolute inset-0 w-full h-full" />
        </motion.div>
        {/* Brighter continent-dot field — fades in as the globe dissolves,
            tinted Royal Gold so it reads as the brand's "core". */}
        <motion.div
          style={{ opacity: starOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <WorldMapBackground
            className="absolute inset-0 w-full h-full"
            dotOpacity={0.04}
            dotRadius={0.7}
            dotFill="#C8A855"
          />
        </motion.div>

        {/* Hero content — pinned, drifts up and fades. z-10 so it sits
            above the Globe3D background layer. */}
        <div className="relative z-10 h-full mx-auto max-w-[1440px] px-6 lg:px-10 pt-24 lg:pt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            style={{ y: yText, opacity: opacityText }}
            className="lg:col-span-8 lg:ml-[90px] -mt-[30px]"
          >
            {/* Eyebrow — small Chivo caps, Royal Gold. Locates the brand
                above the massive display headline. */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ color: "#F4ECDC" }}
              className="text-eyebrow mb-6"
            >
              Telesix Global · India
            </motion.div>

            {/* Headline — massive caps, stacked line-by-line, extra-bold.
                Primary tagline "Six Capabilities. One Global Partner." broken
                across four lines so each word reads as its own beat and the
                block fills the viewport vertically. */}
            <h1
              style={{ fontFamily: "var(--font-hero), system-ui, sans-serif", fontWeight: 700}}
              className="uppercase text-[44px] md:text-[68px] lg:text-[96px] leading-[0.85] tracking-[-0.01em] text-brand-ivory"
            >
              {["Six", "Capabilities.", "One Global Partner."].map((line, lineIdx) => {
                const words = line.split(" ");
                return (
                  <span key={lineIdx} className="block whitespace-nowrap">
                    {words.map((word, wordIdx) => {
                      const globalIdx =
                        lineIdx === 0
                          ? wordIdx
                          : lineIdx === 1
                            ? 1 + wordIdx
                            : 2 + wordIdx;
                      return (
                        <span
                          key={wordIdx}
                          className="inline-block overflow-hidden align-bottom pb-[0.1em]"
                        >
                          <motion.span
                            initial={{ y: "110%", opacity: 0 }}
                            animate={revealed ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                            transition={{
                              duration: 0.9,
                              delay: 0.15 + globalIdx * 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="inline-block"
                            style={
                              lineIdx === 2 && wordIdx >= 1
                                ? {
                                    backgroundImage:
                                      "linear-gradient(90deg, #3D50D0, #6541BB, #9C2A4C, #C8A855, #488865, #437A8F)",
                                    WebkitBackgroundClip: "text",
                                    backgroundClip: "text",
                                    color: "transparent",
                                    WebkitTextFillColor: "transparent",
                                  }
                                : undefined
                            }
                          >
                            {word}
                            {wordIdx < words.length - 1 ? " " : ""}
                          </motion.span>
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>

            {/* Body — one tight sentence under the headline, matches the
                reference's minimal sub-copy. Brand tone: specific, calm. */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.7, delay: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-10 max-w-sm text-brand-ivory leading-[1.6] text-[14px]"
            >
              Six connected capabilities, delivered as one
              accountable partnership. Across borders, around
              the clock.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.7, delay: 1, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-8 flex items-center gap-3"
            >
              <a href="#enquiry" className="btn-primary text-[16px] px-8 py-4">
                Talk with us
              </a>
              <a href="#day" className="btn-ghost text-[16px] px-8 py-4">
                Our services
              </a>
            </motion.div>
          </motion.div>

          {/* Right grid column intentionally empty — the Globe3D now
              renders as the full-viewport background behind this grid. */}
          <div className="hidden lg:block lg:col-span-4" aria-hidden />
        </div>
      </div>
    </section>
  );
}
