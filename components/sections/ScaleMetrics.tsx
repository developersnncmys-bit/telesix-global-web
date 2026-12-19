"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useGsapReveal } from "@/lib/useGsapReveal";

const METRICS = [
  { n: "6", l: "Capabilities, one partner.", icon: NodesIcon },
  { n: "5,000+", l: "Delivery experts.", icon: UsersIcon },
  { n: "6", l: "Global delivery centres.", icon: GlobeIcon },
  { n: "24+", l: "Languages supported.", icon: LanguagesIcon },
  { n: "80+", l: "Enterprise clients.", icon: BuildingIcon },
  { n: "48%", l: "Routine volume resolved by AI.", icon: SparkIcon },
];

const ICON_COLOR = "#437A8F";

function interpolateHex(t: number): string {
  const from = [61, 80, 208];    // #3D50D0  Sapphire
  const to   = [80, 200, 120];   // #50C878  Emerald

  const r = Math.round(from[0] + (to[0] - from[0]) * t);
  const g = Math.round(from[1] + (to[1] - from[1]) * t);
  const b = Math.round(from[2] + (to[2] - from[2]) * t);

  return `rgb(${r}, ${g}, ${b})`;
}

export default function ScaleMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);

  return (
    <motion.section
      ref={sectionRef}
      initial={{ y: 180, opacity: 0.4 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative py-14 lg:py-16 overflow-hidden rounded-t-[32px] lg:rounded-t-[48px]"
      style={{
        background:
          "linear-gradient(180deg, #101010 0%, #101010 60%, #101010 100%)",
        boxShadow:
          "0 -20px 50px -20px rgba(0,0,0,0.6), 0 -1px 0 rgba(255,255,255,0.08) inset",
      }}
    >
      <div
        data-parallax
        data-parallax-speed="0.4"
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-[15%] h-[380px] w-[380px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(61,80,208,0.14) 0%, transparent 70%)",
        }}
      />
      <div
        data-parallax
        data-parallax-speed="0.6"
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] bottom-[10%] h-[420px] w-[420px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(80,200,120,0.10) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div
            className="text-eyebrow mb-3"
            style={{ color: "#FFFFFF" }}
          >
            Beyond numbers
          </div>

          <h2
            className="headline text-[40px] md:text-[52px] lg:text-[60px] leading-[1.03] tracking-[-0.02em] text-white max-w-[1000px]"
            style={{ fontWeight: 800 }}
          >
            <span style={{ color: "#FFFFFF" }}>Built for the enterprise. </span>
            {Array.from("Proven at scale.").map((c, i, arr) => (
              <span
                key={i}
                style={{ color: interpolateHex(i / Math.max(1, arr.length - 1)) }}
              >
                {c}
              </span>
            ))}
          </h2>

          <p className="mt-4 text-white/70 text-[14.5px] leading-[1.6] max-w-[620px] font-light">
            Hundreds of millions of customer interactions handled every year,
            by a global team that treats each one as a named account&apos;s
            weekly scorecard. Not a volume game — an accountability game,
            measured and signed off every week.
          </p>
        </motion.div>

        <div className="mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
          {METRICS.map((m, i) => {
            const Icon = m.icon;

            return (
              <motion.div
                key={m.l}
                initial={{
                  opacity: 0,
                  y: 50,
                  scale: 0.9,
                  filter: "blur(10px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.95,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center text-center px-2"
              >
                <Icon className="h-10 w-10 mb-3" />

                <div
                  className="text-white text-[34px] lg:text-[40px] font-extrabold tabular-nums leading-none mb-2"
                  style={{
                    fontFamily:
                      "var(--font-hero), system-ui, sans-serif",
                  }}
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
    </motion.section>
  );
}

function NodesIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON_COLOR}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON_COLOR}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M15 20c0-2.6 2-4.5 4.5-4.5" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON_COLOR}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 3 2.5 15 0 18" />
      <path d="M12 3c-2.5 3-2.5 15 0 18" />
    </svg>
  );
}

function LanguagesIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON_COLOR}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON_COLOR}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={ICON_COLOR}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path d="M18.5 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" />
    </svg>
  );
}