"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * ScaleMetrics — "Beyond Numbers" block (Dec 2026).
 *
 * Layout mirrors the Concentrix "Real-world ready" pattern: centered
 * eyebrow + headline + description, then a 6-stat row underneath where
 * each cell is a teal line icon → big number → short multi-line body,
 * all center-aligned. Numbers and copy are Telesix content; only the
 * visual pattern was borrowed from Concentrix.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const METRICS: {
  n: string;
  l: string;
  icon: (props: { className?: string }) => JSX.Element;
}[] = [
  { n: "6",       l: "Capabilities, one partner.",       icon: NodesIcon },
  { n: "5,000+",  l: "Delivery experts.",                icon: UsersIcon },
  { n: "6",       l: "Global delivery centres.",         icon: GlobeIcon },
  { n: "24+",     l: "Languages supported.",             icon: LanguagesIcon },
  { n: "80+",     l: "Enterprise clients.",              icon: BuildingIcon },
  { n: "48%",     l: "Routine volume resolved by AI.",   icon: SparkIcon },
];

const ICON_COLOR = "#437A8F"; // Teal Stone — Analytics & Intelligence jewel from the brand palette
// Headline accent (second clause) is faked letter-by-letter via per-char
// colour interpolation between Sapphire and Emerald — see interpolateHex().

/* Linear interpolation between #3D50D0 (Sapphire) and #488865 (Emerald)
   for a given t in [0, 1]. Returns an `rgb(...)` string suitable for
   inline style.color. Used for the gradient effect on individual
   characters of the second clause of the headline — the only way to
   get a cross-char gradient while keeping each character a direct
   motion-span child of the stagger container. */
function interpolateHex(t: number): string {
  const from = [61, 80, 208];   // #3D50D0 Sapphire
  const to = [72, 136, 101];    // #488865 Emerald
  const r = Math.round(from[0] + (to[0] - from[0]) * t);
  const g = Math.round(from[1] + (to[1] - from[1]) * t);
  const b = Math.round(from[2] + (to[2] - from[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function ScaleMetrics() {
  // Headline typing loop — types in char-by-char, holds, erases in
  // reverse, pauses, retypes. Mirrors the AIShift + ValuePillars
  // headline treatment so all three section headlines share the same
  // typewriter cadence.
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
      className="relative py-14 lg:py-16 overflow-hidden"
      style={{
        // Cisco-pattern vertical gradient: black at the top → a deep
        // teal/amethyst wash at the bottom. Matches the ValuePillars
        // treatment so the two sections read as one continuous dark band.
        background:
          "linear-gradient(180deg, #000000 0%, #000000 35%, #0B1220 70%, #141733 100%)",
      }}
    >
      {/* Bottom-corner glows — soft teal left, soft amethyst right —
          give the lower half the Cisco-style brand colour wash without
          becoming a solid saturated purple band. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 15% 100%, rgba(67, 122, 143, 0.28) 0%, rgba(67, 122, 143, 0) 70%), radial-gradient(55% 45% at 85% 100%, rgba(101, 65, 187, 0.26) 0%, rgba(101, 65, 187, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Centered header — eyebrow → headline → description. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center"
        >
          {/* Eyebrow override: white instead of the default gold so this
              section's small-caps label reads as a quiet, neutral intro. */}
          <div className="text-eyebrow mb-3" style={{ color: "#FFFFFF" }}>
            Beyond numbers
          </div>
          <motion.h2
            ref={h2Ref}
            initial="hidden"
            animate={controls}
            variants={{
              // Reverse stagger on erase so chars disappear right-to-left
              // (natural "backspace" direction).
              hidden: {
                transition: { staggerChildren: 0.015, staggerDirection: -1 },
              },
              // Forward stagger on type-in (left-to-right).
              visible: {
                transition: { staggerChildren: 0.025, delayChildren: 0.05 },
              },
            }}
            className="headline text-[40px] md:text-[52px] lg:text-[60px] leading-[1.03] tracking-[-0.02em] text-white max-w-[1000px]"
            style={{ fontWeight: 800 }}
          >
            {(() => {
              // Flatten the whole sentence into direct motion-span
              // children of the h2 so staggerChildren cycles through
              // every character (including the gradient second half).
              // `bg-clip-text` previously broke per-char opacity because
              // the chars were nested inside a non-motion span that
              // owned the gradient fill.
              const L1 = "Built for the enterprise. ";
              const L2 = "Proven at scale.";
              const chars = [
                ...Array.from(L1).map((c) => ({ c, color: "#FFFFFF" })),
                ...Array.from(L2).map((c, i) => ({
                  c,
                  // Per-char colour interpolation from Sapphire (#3D50D0)
                  // → Emerald (#488865), fakes the original gradient.
                  color: interpolateHex(i / Math.max(1, L2.length - 1)),
                })),
              ];
              return chars.map((item, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.15, ease: EASE } },
                  }}
                  style={{ color: item.color }}
                >
                  {item.c}
                </motion.span>
              ));
            })()}
          </motion.h2>
          <p className="mt-4 text-white/70 text-[14.5px] leading-[1.6] max-w-[620px] font-light">
            Hundreds of millions of customer interactions handled every year,
            by a global team that treats each one as a named account&apos;s
            weekly scorecard. Not a volume game — an accountability game,
            measured and signed off every week.
          </p>
        </motion.div>

        {/* 6-stat row — icon on top, big number, short multi-line body,
            all center-aligned. No border rules, no column headers. */}
        <div className="mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.l}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                className="flex flex-col items-center text-center px-2"
              >
                <Icon className="h-10 w-10 mb-3" />
                <div
                  className="text-white text-[34px] lg:text-[40px] font-extrabold tabular-nums leading-none mb-2"
                  style={{ fontFamily: "var(--font-hero), system-ui, sans-serif" }}
                >
                  {m.n}
                </div>
                <p className="text-white/75 text-[12.5px] leading-[1.5] font-light max-w-[160px]">
                  {m.l}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --- Line icons — minimal stroke SVGs in the teal accent so the row
       reads as a quiet "proof strip" without competing with the headline.
       24×24 viewBox, 1.3px stroke weight. */

function NodesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={ICON_COLOR} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="4" r="2" />
      <circle cx="4" cy="12" r="2" />
      <circle cx="20" cy="12" r="2" />
      <circle cx="12" cy="20" r="2" />
      <circle cx="12" cy="12" r="2.3" />
      <path d="M12 6v4M12 14v4M6 12h4M14 12h4" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={ICON_COLOR} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M15 20c0-2.6 2-4.5 4.5-4.5" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={ICON_COLOR} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 3 2.5 15 0 18" />
      <path d="M12 3c-2.5 3-2.5 15 0 18" />
    </svg>
  );
}

function LanguagesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={ICON_COLOR} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h9" />
      <path d="M8.5 5v2" />
      <path d="M5 9c1 2.5 3 4.5 5.5 5.5" />
      <path d="M11 9c-1 2.5-3 4.5-5.5 5.5" />
      <path d="M13 20l4-9 4 9" />
      <path d="M14.5 17h5" />
    </svg>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={ICON_COLOR} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16" />
      <path d="M14 10h4a1 1 0 0 1 1 1v10" />
      <path d="M3 21h18" />
      <path d="M8 8h2M8 12h2M8 16h2" />
      <path d="M16 13h1M16 17h1" />
    </svg>
  );
}

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={ICON_COLOR} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path d="M18.5 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" />
    </svg>
  );
}
