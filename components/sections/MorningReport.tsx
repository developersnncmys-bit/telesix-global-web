"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useSimTime } from "../SimTimeContext";
import WorldMapBackground from "../WorldMapBackground";

export default function MorningReport() {
  const now = useSimTime();
  const nyHour12 = ((now.getHours() + 11) % 12) + 1;
  const nyMm = now.getMinutes().toString().padStart(2, "0");
  const nyAmPm = now.getHours() >= 12 ? "PM" : "AM";

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));

  // Dashboard fill is scroll-driven. Fills slowly over almost the entire
  // visible scroll window so it only hits 100% right before the laptop
  // starts to lift out — matches sim time ~8:30 AM at section end.
  const fill = Math.max(0, Math.min(1, (p - 0.05) / 0.9));
  const handled = Math.round(1284 * fill);
  const resolved = Math.round(61 * fill);
  const first = Math.round(38 * fill);
  const satRaw = Math.round(47 * fill); // /10

  const bars = [
    0.4, 0.75, 0.55, 0.3, 0.42, 0.85, 0.5, 0.65, 0.95, 0.72, 0.48, 0.8, 0.55, 0.68, 0.9, 0.38, 0.6,
    0.75, 0.45, 0.88,
  ];

  // Donut fills from 0% to 61% as the sim-time `fill` progresses.
  const donutOffset = 301.6 * (1 - 0.61 * fill);

  // Background crossfades from Espresso dark → Ivory Linen light. Same
  // warm palette as the Hero body gradient, so there's no cold-navy jolt
  // when the user scrolls into this section.
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.55, 1],
    ["#050302", "#0B0706", "#D8C9B2", "#F4ECDC"],
  );
  const darkDotsOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [0.7, 0.4, 0]);
  const lightDotsOpacity = useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 0.4, 0.7]);
  // Soft cyan/blue halo glow — strongest while the background is dark navy,
  // fades out as the background transitions to light.
  const haloOpacity = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.55], [0.9, 1, 0.5, 0]);

  // Content enters quickly at scroll start so the clock reads ~6:09 AM when
  // the user first sees it (not ~6:24). Animations compressed to the first ~6%.
  const headOpacity = useTransform(scrollYProgress, [0, 0.04, 0.85, 0.95], [0, 1, 1, 0]);
  const headY = useTransform(scrollYProgress, [0, 0.04], [20, 0]);

  // Heading text colours crossfade with the background: Ivory Linen on the
  // Espresso start, Midnight Ink on the Ivory end — brand doc p.28 pairing.
  const headColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.55, 1],
    ["#F4ECDC", "#F4ECDC", "#2A201C", "#181B3C"],
  );
  // Headline accent stays Royal Gold throughout — the brand's unifying
  // "core" tone, readable on both the dark and light ends.
  const headAccentColor = useTransform(
    scrollYProgress,
    [0, 1],
    ["#C8A855", "#C8A855"],
  );
  const eyebrowColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.55, 1],
    ["rgba(244,236,220,0.55)", "rgba(244,236,220,0.55)", "rgba(42,32,28,0.55)", "rgba(24,27,60,0.55)"],
  );

  // Laptop rises quickly, holds through the long dashboard reveal, then lifts
  // out in the final 4% of scroll (after the chart is fully populated).
  const laptopY = useTransform(
    scrollYProgress,
    [0, 0.04, 0.96, 1],
    [280, -20, -20, -540],
  );
  const laptopScale = useTransform(scrollYProgress, [0, 0.04, 0.97, 1], [0.95, 1, 1, 1.04]);
  // 3D tilt — strong trapezoid at entry, flattens quickly as it docks.
  const laptopRotateX = useTransform(
    scrollYProgress,
    [0, 0.04, 0.96, 1],
    [46, 0, 0, -8],
  );

  return (
    <section id="light-zone" ref={ref} className="relative" style={{ height: "700vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Animated background */}
        <motion.div style={{ backgroundColor: bgColor }} className="absolute inset-0" />
        {/* Soft radial halo glow — brightest in dark phase, fades to light phase */}
        <motion.div
          style={{ opacity: haloOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute inset-[-20%] bg-[radial-gradient(circle_at_50%_30%,rgba(200,168,85,0.08),rgba(200,168,85,0.03)_40%,rgba(28,21,18,0)_65%)] blur-3xl" />
          <div className="absolute inset-[-10%] bg-[radial-gradient(circle_at_50%_45%,rgba(216,201,178,0.03),rgba(28,21,18,0)_55%)] blur-2xl" />
        </motion.div>
        <motion.div style={{ opacity: darkDotsOpacity }} className="absolute inset-0">
          <WorldMapBackground className="absolute inset-0 w-full h-full" />
        </motion.div>
        <motion.div style={{ opacity: lightDotsOpacity }} className="absolute inset-0">
          <WorldMapBackground className="absolute inset-0 w-full h-full" dotFill="#181B3C" dotOpacity={0.055} />
        </motion.div>

        {/* Heading — centered at top */}
        <motion.div
          style={{ opacity: headOpacity, y: headY }}
          className="absolute inset-x-0 top-[10vh] text-center px-6 z-10"
        >
          <motion.div
            style={{ color: eyebrowColor }}
            className="uppercase tracking-[0.22em] text-[11px] font-medium mb-3"
          >
            New York · {nyHour12}:{nyMm} {nyAmPm}
          </motion.div>
          <motion.h2
            style={{ color: headColor }}
            className="headline text-[36px] md:text-[48px] leading-[1.1]"
          >
            Your morning starts with a report,{" "}
            <motion.span style={{ color: headAccentColor }} className="font-light">
              not a backlog.
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* iPad mockup — centered horizontally, positioned below heading */}
        <motion.div
          style={{
            y: laptopY,
            scale: laptopScale,
            rotateX: laptopRotateX,
            transformPerspective: 1600,
            transformOrigin: "50% 60%",
          }}
          className="absolute inset-x-0 top-[30vh] flex justify-center px-6"
        >
          <div className="relative w-full max-w-[780px]">
              {/* Soft ground shadow */}
              <div
                aria-hidden
                className="absolute -bottom-6 left-[8%] right-[8%] h-10 rounded-[50%] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(0,0,0,0.5), transparent 70%)",
                  filter: "blur(16px)",
                }}
              />
              {/* iPad body — thin graphite bezel */}
              <div
                className="relative w-full rounded-[26px] p-[9px]"
                style={{
                  background:
                    "linear-gradient(145deg, #3A3A42 0%, #22222A 50%, #15151B 100%)",
                  boxShadow:
                    "inset 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.15), 0 40px 80px -20px rgba(0,0,0,0.6), 0 20px 40px -10px rgba(0,0,0,0.4)",
                }}
              >
                {/* Camera cutout */}
                <div
                  aria-hidden
                  className="absolute top-[3px] left-1/2 -translate-x-1/2 h-[4px] w-[4px] rounded-full bg-black ring-1 ring-white/10"
                />
                {/* Screen — frost dark content */}
                <div
                  className="relative w-full rounded-[18px] overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(180deg, #0C0614 0%, #15081E 60%, #1C0A28 100%)",
                    boxShadow:
                      "inset 0 1px 0 rgba(167,139,250,0.18), inset 0 0 0 1px rgba(255,255,255,0.05)",
                  }}
                >
                  {/* Soft inner glow from bottom */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[220px] pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 100%, rgba(167,139,250,0.14), transparent 70%)",
                    }}
                  />

                  {/* 4 simple KPIs */}
                  <div className="relative px-5 pt-5 grid grid-cols-4 gap-4 text-left">
                    {[
                      { label: "Conversations", value: handled.toLocaleString() },
                      { label: "Resolved by AI", value: `${resolved}%` },
                      { label: "First response", value: `${first}s` },
                      { label: "CSAT",           value: `${(satRaw / 10).toFixed(1)}/5` },
                    ].map((k) => (
                      <div key={k.label}>
                        <div className="text-[8px] tracking-[0.2em] text-brand-ivory/45 uppercase">{k.label}</div>
                        <div className="mt-1 text-[20px] font-semibold tabular-nums text-brand-ivory leading-none">{k.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Charts row */}
                  <div className="relative px-5 py-4 grid grid-cols-5 gap-3">
                    {/* Bar chart */}
                    <div className="col-span-3 rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-3">
                      <div className="flex items-baseline justify-between mb-1">
                        <div className="text-[8px] tracking-[0.2em] text-brand-ivory/45 uppercase">
                          Overnight volume · by hour
                        </div>
                        <div className="text-[9px] text-brand-ivory/55 tabular-nums">peak 2:15 AM</div>
                      </div>
                      <div className="text-[10px] text-brand-ivory/55 mb-2">1,284 conversations handled</div>
                      <div className="relative h-[130px]">
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                          {[0, 1, 2, 3].map((g) => (
                            <div key={g} className="h-px bg-white/10" />
                          ))}
                        </div>
                        <div className="relative flex items-end gap-1 h-full">
                          {bars.map((h, i) => {
                            const thresh = (i / bars.length) * 0.95;
                            const scale = fill > thresh ? 1 : Math.max(0, (fill - thresh + 0.06) / 0.06);
                            const peak = i === 8; // single peak bar in gold
                            return (
                              <div
                                key={i}
                                style={{
                                  height: `${h * 100}%`,
                                  transformOrigin: "bottom",
                                  transform: `scaleY(${Math.max(0, Math.min(1, scale))})`,
                                  background: peak
                                    ? "linear-gradient(180deg, #FDE68A, #C8A855)"
                                    : "linear-gradient(180deg, #C4B5FD, #A78BFA)",
                                  filter: "drop-shadow(0 0 4px rgba(167,139,250,0.3))",
                                }}
                                className="flex-1 rounded-sm transition-transform"
                              />
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex justify-between mt-1.5 text-[8px] text-brand-ivory/35 tabular-nums">
                        <span>9 PM</span><span>12 AM</span><span>3 AM</span><span>6 AM</span>
                      </div>
                    </div>

                    {/* Donut */}
                    <div className="col-span-2 rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-3">
                      <div className="text-[8px] tracking-[0.2em] text-brand-ivory/45 uppercase mb-2">
                        Who resolved it
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="relative shrink-0">
                          <svg viewBox="0 0 120 120" className="h-[90px] w-[90px] -rotate-90">
                            <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="18" />
                            <circle
                              cx="60" cy="60" r="48"
                              fill="none" stroke="#A78BFA" strokeWidth="18"
                              strokeDasharray="301.6"
                              strokeDashoffset={donutOffset}
                              style={{
                                transition: "stroke-dashoffset 0.3s ease",
                                filter: "drop-shadow(0 0 6px rgba(167,139,250,0.6))",
                              }}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <div className="text-[14px] font-semibold text-brand-ivory tabular-nums leading-none">61%</div>
                            <div className="text-[7px] tracking-[0.25em] text-brand-ivory/50 uppercase mt-0.5">AI</div>
                          </div>
                        </div>
                        <div className="flex-1 space-y-1.5 text-[10px]">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 text-brand-ivory/70">
                              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#A78BFA" }} /> AI
                            </span>
                            <span className="tabular-nums text-brand-ivory">783</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 text-brand-ivory/70">
                              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#60A5FA" }} /> People
                            </span>
                            <span className="tabular-nums text-brand-ivory">501</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer strip — fills the bottom, adds context */}
                  <div className="relative px-5 pb-5 pt-1 flex items-center justify-between text-[10px] text-brand-ivory/50">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-[6px] w-[6px] rounded-full" style={{ background: "#A78BFA", boxShadow: "0 0 8px rgba(167,139,250,0.9)" }} />
                        Live · auto-refreshed
                      </span>
                    </div>
                    <div className="flex items-center gap-4 tabular-nums">
                      <span>SLA breaches <span className="text-brand-ivory/85 font-medium">0</span></span>
                      <span>Backlog <span className="text-brand-ivory/85 font-medium">0</span></span>
                      <span className="text-[#A78BFA]">All systems nominal</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
      </div>
    </section>
  );
}
