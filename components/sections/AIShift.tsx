"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * AIShift — "Explore the shift" editorial section (Dec 2026 BPO pivot).
 *
 * Direct echo of Concentrix's "New Realities" block: light teal-washed
 * surface, two-column layout (editorial copy on the left, device mockup
 * on the right), teal eyebrow + dark display headline + body + gold
 * pill CTA with an arrow. Slots in after ScaleMetrics to give the page
 * a bright, paper-feeling break between the stat strip and the services
 * grid below.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const INK = "#181B3C";
const TEAL = "#437A8F";
const GOLD = "#C8A855";

export default function AIShift() {
  // Headline typing loop — types in char-by-char, holds, erases in
  // reverse, pauses, retypes. Runs forever (no viewport-pause) so the
  // loop keeps cycling continuously while the component is mounted.
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const controls = useAnimation();

  useEffect(() => {
    let active = true;
    const run = async () => {
      try {
        while (active) {
          await controls.start("visible");
          if (!active) return;
          await new Promise((r) => setTimeout(r, 1200)); // hold typed
          if (!active) return;
          await controls.start("hidden");
          if (!active) return;
          await new Promise((r) => setTimeout(r, 300));  // pause before retype
        }
      } catch {
        /* animation cancelled on unmount — ignore */
      }
    };
    run();
    return () => {
      active = false;
      controls.stop();
    };
  }, [controls]);

  return (
    <section className="relative overflow-hidden">
      {/* Background intentionally transparent — the shared ScrollBackground
          sapphire-glass backdrop shows through this section. */}

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 pt-24 lg:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        {/* Left column — editorial copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="lg:col-span-5 lg:pb-24"
        >
          <div
            className="mb-6 text-[11px] font-semibold uppercase"
            style={{ color: TEAL, letterSpacing: "0.3em" }}
          >
            The AI shift
          </div>

          <motion.h2
            ref={h2Ref}
            initial="hidden"
            animate={controls}
            variants={{
              // Reverse stagger on erase so the last char disappears
              // first (right-to-left) — reads as a natural "backspace".
              hidden: {
                transition: { staggerChildren: 0.015, staggerDirection: -1 },
              },
              // Forward stagger on type-in (left-to-right).
              visible: {
                transition: { staggerChildren: 0.025, delayChildren: 0.05 },
              },
            }}
            className="text-[40px] md:text-[52px] lg:text-[60px] leading-[1.03] tracking-[-0.02em] font-semibold"
            style={{ fontFamily: "var(--font-headline), var(--font-hero), system-ui" }}
          >
            <span style={{ color: "#FFFFFF" }}>
              {Array.from("AI is rewriting enterprise operations. ").map((char, i) => (
                <motion.span
                  key={`l1-${i}`}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.15, ease: EASE } },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="font-light" style={{ color: TEAL }}>
              {Array.from("Most won’t keep up.").map((char, i) => (
                <motion.span
                  key={`l2-${i}`}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.15, ease: EASE } },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </motion.h2>

          <p
            className="mt-7 text-[15px] md:text-[16px] leading-[1.7] max-w-[480px] font-light"
            style={{ color: "rgba(255, 255, 255, 0.75)" }}
          >
            Find out how Telesix helps enterprises close the gap between AI
            ambition and production — real deployments, governance baked in,
            and outcomes measured every week, not every quarter.
          </p>

          <a
            href="#insights"
            className="group relative mt-10 inline-flex items-center rounded-full py-3 pl-14 pr-7 font-semibold text-[14px] overflow-hidden"
            style={{
              background: "#FFFFFF",
              color: INK,
              boxShadow: "0 10px 24px -10px rgba(255,255,255,0.35)",
            }}
          >
            {/* Arrow circle — starts at the LEFT, slides to the right
                edge (next to the text) when the button is hovered. */}
            <span
              className="absolute top-1/2 -translate-y-1/2 h-9 w-9 rounded-full inline-flex items-center justify-center transition-[left] duration-500 ease-out left-[6px] group-hover:left-[calc(100%-42px)]"
              style={{ background: INK, color: "#FFFFFF" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </span>

            <span className="transition-transform duration-500 ease-out group-hover:-translate-x-6">
              Explore the shift
            </span>
          </a>
        </motion.div>

        {/* Right column — device/tablet mockup */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className="lg:col-span-7 flex justify-center lg:justify-end lg:-mr-10 xl:-mr-20"
        >
          <TabletMockup />
        </motion.div>
      </div>
    </section>
  );
}

/* --- Two stacked 3D iPad Pro mockups — the front iPad is tilted one
       way, the back iPad the other, with the back slightly offset and
       scaled smaller. Perspective on the parent gives them real depth.
       Both iPads render the scrollable Telesix Insights content so
       either can be read in situ. */
function TabletMockup() {
  // Auto-scroll loop — scrolls content down smoothly, pauses briefly at
  // the bottom, resets to the top, repeats. Gives the mockup a live
  // "demo" feel so the viewer sees all the content without touching it.
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame: number;
    let pos = 0;
    const SPEED = 0.8;        // px per frame (~48 px/sec at 60fps)
    const PAUSE_MS = 900;     // pause at top and bottom
    let paused = false;

    const tick = () => {
      if (!el || paused) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) {
        frame = requestAnimationFrame(tick);
        return;
      }
      pos += SPEED;
      if (pos >= maxScroll) {
        pos = maxScroll;
        el.scrollTop = pos;
        paused = true;
        setTimeout(() => {
          pos = 0;
          if (el) el.scrollTop = 0;
          setTimeout(() => { paused = false; }, PAUSE_MS);
        }, PAUSE_MS);
      } else {
        el.scrollTop = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="relative w-full max-w-[1200px] mx-auto -mb-1" style={{ aspectRatio: "3 / 2" }}>
      {/* Hand-holding-iPad mockup — the iPad frame + hands are baked into
          the image itself. We only need to overlay the screen CONTENT
          positioned exactly over the white screen cutout. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Ipad1.png"
        alt=""
        className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none select-none"
      />

      {/* Screen content overlay — positioned over the iPad's white
          screen cutout in the image. Numbers below are measured from the
          image: screen sits at ~25% from left, ~18% from top, ~50%
          wide and ~50% tall. Content scrolls inside. */}
      <div
        className="absolute overflow-hidden bg-white"
        style={{
          left: "25.4%",
          top: "18.8%",
          width: "49.5%",
          height: "51%",
        }}
      >
        <div
          ref={scrollRef}
          className="h-full overflow-y-auto scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          <TabletScreenContent scrollable />
        </div>
      </div>
    </div>
  );
}

/* --- Single iPad Pro frame — thin aluminum bezel, rounded corners,
       landscape 4:3 aspect (matches the reference mockup orientation).
       Screen shows a single page of content, no scrolling. */
function Ipad({ variant }: { variant: "front" | "back" }) {
  const bezel =
    "linear-gradient(145deg, #2a2a2e 0%, #141418 20%, #0a0a0d 50%, #141418 80%, #2a2a2e 100%)";
  return (
    <div
      className="relative w-full rounded-[22px] p-[8px]"
      style={{
        background: bezel,
        border: "1px solid rgba(255,255,255,0.18)",
        boxShadow: [
          "inset 0 2px 1px rgba(255,255,255,0.22)",
          "inset 0 -2px 1px rgba(0,0,0,0.6)",
        ].join(", "),
      }}
    >
      {/* Front-facing camera dot — centered on top edge for landscape iPad */}
      <div
        aria-hidden
        className="absolute top-[4px] left-1/2 -translate-x-1/2 h-[3px] w-[3px] rounded-full bg-black ring-1 ring-white/10"
      />

      {/* Screen — WHITE background, LANDSCAPE 4:3 aspect. Content fits
          within one page, no scrolling. Both iPads show the same content;
          the variant prop just distinguishes which one is visually in front
          for shadow weight. */}
      <div
        className="relative w-full rounded-[14px] overflow-hidden flex flex-col"
        style={{ background: "#FFFFFF", aspectRatio: "4 / 3" }}
      >
        <TabletScreenContent scrollable={false} variant={variant} />
      </div>
    </div>
  );
}

/* --- Telesix Insights — ONE-PAGE snapshot that fits a 4:3 landscape
       iPad screen. No scrolling: top bar + hero image + 3-card row.
       The `scrollable` and `variant` props are accepted for API symmetry
       but both iPads render the same static layout. */
function TabletScreenContent({
  scrollable: _scrollable = false,
  variant: _variant = "front",
}: {
  scrollable?: boolean;
  variant?: "front" | "back";
}) {
  void _scrollable;
  void _variant;
  return (
    <>
      {/* Top app bar */}
      <div
        className="shrink-0 flex items-center justify-between px-5 py-3 border-b bg-white"
        style={{ borderColor: "rgba(24, 27, 60, 0.08)" }}
      >
        <div
          className="text-[10px] font-bold uppercase tracking-[0.22em]"
          style={{ color: TEAL }}
        >
          Telesix Insights
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-[5px] w-[5px] rounded-full"
              style={{ background: "rgba(24, 27, 60, 0.3)" }}
            />
          ))}
        </div>
      </div>

      {/* Featured video hero — Concentrix editorial pattern. Dark
          backdrop with people-at-work imagery, gold "Watch now" pill,
          large multi-line headline. */}
      <div className="px-5 pt-4">
        <div
          className="relative rounded-xl overflow-hidden"
          style={{ aspectRatio: "16 / 8" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=640&q=80"
            alt="Executive interview"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/10" />
          <div className="absolute top-3 left-3 right-14">
            <div className="text-white text-[11px] font-semibold leading-[1.2]">
              Reinvent or Evolve: Intelligent Operating Models Shaping
              AI-Enabled Customer Journeys
            </div>
          </div>
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 bg-[#C8A855] text-[#181B3C] px-2 py-[3px] rounded-full text-[8px] font-bold uppercase tracking-[0.15em]">
            <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch now
          </div>
        </div>
      </div>

      {/* "About this interview" bio row with two avatars */}
      <div className="px-5 pt-3">
        <div className="text-[8px] font-bold uppercase tracking-[0.18em] mb-2" style={{ color: TEAL }}>
          About this interview
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
              name: "Ravinder Rana",
              role: "EVP, Chief Business Officer",
            },
            {
              img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&q=80",
              name: "Shanmy Sharma",
              role: "VP, Everest Group",
            },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.img}
                alt=""
                className="h-7 w-7 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[9px] font-semibold leading-tight" style={{ color: INK }}>
                  {p.name}
                </div>
                <div className="text-[7px] mt-0.5" style={{ color: "rgba(24, 27, 60, 0.55)" }}>
                  {p.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Here for today, and tomorrow — section heading */}
      <div className="px-5 pt-4 pb-2">
        <div className="text-[11px] font-semibold" style={{ color: INK }}>
          Here for today, and tomorrow.
        </div>
        <div className="text-[8px] mt-0.5" style={{ color: "rgba(24, 27, 60, 0.55)" }}>
          Access industry-leading research, insights, and opinions.
        </div>
      </div>

      {/* Editorial grid — 1 large featured card on the LEFT, 3 smaller
          cards stacked on the RIGHT. Matches the Concentrix "Here for
          today" magazine layout. */}
      <div className="px-5 pb-5 grid grid-cols-5 gap-2">
        {/* Large featured card — spans 3 cols */}
        <div
          className="col-span-3 rounded-lg overflow-hidden flex flex-col"
          style={{ background: "white", border: "1px solid rgba(24, 27, 60, 0.08)" }}
        >
          <div className="relative w-full" style={{ aspectRatio: "16 / 10" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=320&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Pricing pill overlay */}
            <div className="absolute bottom-2 right-2 bg-white text-[#181B3C] px-2 py-0.5 rounded text-[7px] font-bold uppercase tracking-[0.1em]">
              "REAL" Outcome-based Pricing
            </div>
          </div>
          <div className="p-2.5">
            <div className="text-[7px] font-bold uppercase tracking-[0.18em]" style={{ color: "#6541BB" }}>
              Perspective
            </div>
            <div className="mt-1 text-[10px] font-semibold leading-tight" style={{ color: INK }}>
              Outcome-Washing: Are You Paying Your AI Vendor to Keep Your Problems Alive?
            </div>
          </div>
        </div>

        {/* Right column — 3 stacked small cards */}
        <div className="col-span-2 flex flex-col gap-2">
          {[
            {
              key: "s1",
              img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=200&q=80",
              hex: TEAL,
              kind: "Research",
              title: "Turning AI Ambition into Enterprise-Scale Impact",
            },
            {
              key: "s2",
              img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=200&q=80",
              hex: "#9C2A4C",
              kind: "Article",
              title: "More Data Won't Fix Enterprise AI. Operational Knowledge Will.",
            },
            {
              key: "s3",
              img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80",
              hex: "#488865",
              kind: "Article",
              title: "Why Failure Intelligence Must Shape AI-Driven Experiences",
            },
          ].map((c) => (
            <div
              key={c.key}
              className="rounded-md overflow-hidden flex gap-2 items-stretch"
              style={{ background: "white", border: "1px solid rgba(24, 27, 60, 0.08)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" className="h-full w-[48px] object-cover shrink-0" />
              <div className="flex-1 py-1.5 pr-2">
                <div className="text-[6.5px] font-bold uppercase tracking-[0.15em]" style={{ color: c.hex }}>
                  {c.kind}
                </div>
                <div className="mt-0.5 text-[8px] leading-[1.3] font-medium" style={{ color: INK }}>
                  {c.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
