"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

/* ValuePillars — Cisco "Global scale. Unified technology." pattern.
   Centered big headline, 4 rounded pill cards with large jewel line
   icons + label, and a 4-stat proof strip below. Body copy from the
   previous design has been trimmed — the cards carry labels only now,
   with the per-pillar detail living in the proof stat underneath. */

const EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS: {
  title: string;
  hex: string;
  statBig: string;
  statSub: string;
  icon: () => JSX.Element;
}[] = [
  {
    title: "Deep sector expertise",
    hex: "#3D50D0", // Sapphire
    statBig: "1:1",
    statSub: "Dedicated ops lead per vertical.",
    icon: LayersIcon,
  },
  {
    title: "Process excellence",
    hex: "#C8A855", // Royal Gold
    statBig: "ISO 9001",
    statSub: "2015 standard aligned end-to-end.",
    icon: FlowIcon,
  },
  {
    title: "Applied AI, in production",
    hex: "#6541BB", // Amethyst
    statBig: "48%",
    statSub: "Routine volume AI-resolved today.",
    icon: SparkIcon,
  },
  {
    title: "One accountable owner",
    hex: "#488865", // Emerald
    statBig: "Weekly",
    statSub: "Scorecard to your named sponsor.",
    icon: PersonIcon,
  },
];

export default function ValuePillars() {
  // Headline typing loop — types in char-by-char, holds, erases in
  // reverse, pauses, retypes. Runs forever (no viewport-pause) so the
  // loop is visible the moment the section comes on screen and keeps
  // cycling as long as the component is mounted.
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
    <section
      className="relative py-20 lg:py-24 overflow-hidden"
      style={{
        // Cisco-pattern vertical gradient: pure black at the top →
        // deep ink wash at ~75% → amethyst/teal blend at the bottom.
        background:
          "linear-gradient(180deg, #000000 0%, #000000 40%, #0B1220 75%, #141733 100%)",
      }}
    >
      {/* Bottom-corner radial glows — soft teal on the lower left,
          soft amethyst on the lower right — give the bottom half the
          Cisco "Global scale. Unified technology." look where the
          dark background warms into brand colour toward the floor. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(65% 55% at 15% 100%, rgba(67, 122, 143, 0.38) 0%, rgba(67, 122, 143, 0) 70%), radial-gradient(60% 50% at 85% 100%, rgba(101, 65, 187, 0.35) 0%, rgba(101, 65, 187, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Centered big headline — Cisco pattern. No eyebrow, no split
            two-column header; just one strong line that owns the width. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center"
        >
          <motion.h2
            ref={h2Ref}
            initial="hidden"
            animate={controls}
            variants={{
              // Reverse stagger on erase so the last char disappears
              // first (right-to-left) — reads as a natural backspace.
              hidden: {
                transition: { staggerChildren: 0.015, staggerDirection: -1 },
              },
              // Forward stagger on type-in (left-to-right).
              visible: {
                transition: { staggerChildren: 0.025, delayChildren: 0.05 },
              },
            }}
            className="headline text-[36px] md:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] text-white max-w-[1100px]"
            style={{ fontWeight: 600 }}
          >
            {Array.from("People, process, technology — orchestrated as one.").map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { duration: 0.15, ease: EASE } },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>
        </motion.div>

        {/* 4 pill cards — pure black fill, subtle white border at rest,
            full white border on hover. Icons stroke with a Sapphire →
            Emerald gradient so all four cards share one brand accent. */}
        <div className="mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                className="group relative rounded-2xl flex flex-col items-center justify-center p-8 h-[220px] transition-all duration-500"
                style={{
                  background: "#000000",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
                whileHover={{
                  borderColor: "#FFFFFF",
                  boxShadow: "0 0 24px -6px rgba(255, 255, 255, 0.25)",
                }}
              >
                <Icon />
                <div className="mt-6 text-white text-[17px] font-semibold text-center leading-tight">
                  {p.title}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4-stat proof strip — big white stat + short caption, mirrors
            the Cisco "39M / 1B / 750B+" row. Each stat reveals in
            sequence with a scale-up + lift so the row reads as a
            counted animation rather than fading in together. */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.statBig}
              initial={{ opacity: 0, y: 40, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.75,
                delay: i * 0.25, // 250ms between stats — clearly one-by-one
                ease: EASE,
              }}
              className="flex flex-col items-center text-center px-2"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.25 + 0.2, // number pops just after the container lands
                  ease: EASE,
                }}
                className="text-white text-[38px] lg:text-[44px] font-extrabold leading-none mb-3"
                style={{ fontFamily: "var(--font-hero), system-ui, sans-serif" }}
              >
                {p.statBig}
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.25 + 0.4, // caption fades in last
                  ease: EASE,
                }}
                className="text-white/70 text-[13px] leading-[1.5] font-light max-w-[200px]"
              >
                {p.statSub}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --- Large line icons — 56×56, 1.5 stroke weight.
       All four icons share a Sapphire → Emerald diagonal gradient stroke,
       defined per-icon with a unique gradient id so React can render
       multiple instances on the page without id collisions. */

function GradStroke({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3D50D0" />
        <stop offset="100%" stopColor="#488865" />
      </linearGradient>
    </defs>
  );
}

function LayersIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 48 48" fill="none" stroke="url(#vp-grad-layers)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <GradStroke id="vp-grad-layers" />
      <path d="M24 6 6 15l18 9 18-9-18-9z" />
      <path d="M6 33l18 9 18-9" />
      <path d="M6 24l18 9 18-9" />
    </svg>
  );
}

function FlowIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 48 48" fill="none" stroke="url(#vp-grad-flow)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <GradStroke id="vp-grad-flow" />
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="30" y="6" width="12" height="12" rx="2" />
      <rect x="18" y="30" width="12" height="12" rx="2" />
      <path d="M12 18v6h24v-6M24 24v6" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 48 48" fill="none" stroke="url(#vp-grad-spark)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <GradStroke id="vp-grad-spark" />
      <path d="M24 6l3.6 10.4L38 20l-10.4 3.6L24 34l-3.6-10.4L10 20l10.4-3.6L24 6z" />
      <path d="M37 32l1.4 4 4 1.4-4 1.4-1.4 4-1.4-4-4-1.4 4-1.4 1.4-4z" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 48 48" fill="none" stroke="url(#vp-grad-person)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <GradStroke id="vp-grad-person" />
      <circle cx="24" cy="17" r="7" />
      <path d="M9 42c0-8 7-15 15-15s15 7 15 15" />
    </svg>
  );
}
