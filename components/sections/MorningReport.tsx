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
  // Soft halo glow — strongest while the background is dark, fades out as
  // the background transitions to light.
  const haloOpacity = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.55], [0.9, 1, 0.5, 0]);
  // Sapphire + amethyst atmospheric glow — tied to the DARK phase only.
  // Fades out as the background warms toward ivory.
  const auraOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5], [1, 1, 0]);

  // Content enters quickly at scroll start.
  const headOpacity = useTransform(scrollYProgress, [0, 0.04, 0.85, 0.95], [0, 1, 1, 0]);
  const headY = useTransform(scrollYProgress, [0, 0.04], [20, 0]);

  // Heading text colours crossfade with the background: Ivory Linen on the
  // Espresso start, Midnight Ink on the Ivory end — brand doc p.28 pairing.
  const headColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.55, 1],
    ["#FFFFFF", "#FFFFFF", "#2A201C", "#181B3C"],
  );
  // Headline accent stays Royal Gold throughout — the brand's unifying
  // "core" tone, readable on both the dark and light ends.
  const headAccentColor = useTransform(
    scrollYProgress,
    [0, 1],
    ["#C8A855", "#C8A855"],
  );

  // Laptop rises quickly, holds through the long dashboard reveal, then lifts
  // out in the final 4% of scroll (after the chart is fully populated).
  // Final lift reduced from -600 → -160: the aggressive lift pushed the
  // dashboard way off-screen and left a tall empty cream band between
  // this ivory section and the next ivory section. A gentler lift keeps
  // content on screen until the section naturally scrolls off.
  const laptopY = useTransform(
    scrollYProgress,
    [0, 0.04, 0.96, 1],
    [220, -60, -60, -160],
  );
  const laptopScale = useTransform(scrollYProgress, [0, 0.04, 0.97, 1], [0.95, 1, 1, 1.04]);
  // 3D tilt — strong trapezoid at entry, flattens quickly as it docks.
  const laptopRotateX = useTransform(
    scrollYProgress,
    [0, 0.04, 0.96, 1],
    [46, 0, 0, -8],
  );

  return (
    <section id="light-zone" ref={ref} className="relative" style={{ height: "450vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Animated background — Espresso dark → Ivory Linen light. */}
        <motion.div style={{ backgroundColor: bgColor }} className="absolute inset-0" />

        {/* Sapphire + amethyst atmospheric glows — visible in the dark
            phase, fade out as the background warms to ivory. */}
        <motion.div
          style={{ opacity: auraOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <div
            className="pointer-events-none absolute -top-60 -left-60 rounded-full"
            style={{
              width: 900,
              height: 900,
              background:
                "radial-gradient(circle, rgba(61, 80, 208, 0.28) 0%, rgba(61, 80, 208, 0.08) 40%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-72 -right-60 rounded-full"
            style={{
              width: 900,
              height: 900,
              background:
                "radial-gradient(circle, rgba(101, 65, 187, 0.22) 0%, rgba(101, 65, 187, 0.06) 40%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
        </motion.div>

        {/* Soft halo glow — strongest while the background is dark, fades
            out as the background transitions to light. */}
        <motion.div
          style={{ opacity: haloOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute inset-[-20%] bg-[radial-gradient(circle_at_50%_30%,rgba(200,168,85,0.08),rgba(200,168,85,0.03)_40%,rgba(28,21,18,0)_65%)] blur-3xl" />
          <div className="absolute inset-[-10%] bg-[radial-gradient(circle_at_50%_45%,rgba(216,201,178,0.03),rgba(28,21,18,0)_55%)] blur-2xl" />
        </motion.div>

        {/* World-dot overlays — dark variant during dark phase, light
            variant during ivory phase. */}
        <motion.div style={{ opacity: darkDotsOpacity }} className="absolute inset-0">
          <WorldMapBackground className="absolute inset-0 w-full h-full" />
        </motion.div>
        <motion.div style={{ opacity: lightDotsOpacity }} className="absolute inset-0">
          <WorldMapBackground className="absolute inset-0 w-full h-full" dotFill="#181B3C" dotOpacity={0.055} />
        </motion.div>

        {/* Heading — centered at top, eyebrow removed. Bold weight to match
            the Cisco-style treatment applied to sections 2 and 3. */}
        <motion.div
          style={{ opacity: headOpacity, y: headY }}
          className="absolute inset-x-0 top-[12vh] text-center px-6 z-10"
        >
          <motion.h2
            style={{ color: headColor, fontWeight: 800 }}
            className="headline text-[36px] md:text-[52px] leading-[1.05] max-w-[1000px] mx-auto"
          >
            Your morning starts with a report,{" "}
            <motion.span style={{ color: headAccentColor }} className="font-light">
              not a backlog.
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* iPad mockup — centered horizontally, positioned below heading.
            Pushed further down (top-[42vh]) so it doesn't visually attach
            to the headline. 3D metallic bezel treatment matches the iPhone
            mockup in Section 2. */}
        <motion.div
          style={{
            y: laptopY,
            scale: laptopScale,
            rotateX: laptopRotateX,
            transformPerspective: 1600,
            transformOrigin: "50% 60%",
          }}
          className="absolute inset-x-0 top-[34vh] flex justify-center px-6"
        >
          <div className="relative w-full max-w-[780px]">
              {/* Soft amethyst aura behind the tablet — matches the sapphire
                  aura treatment on the phone mockup in Section 2. */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: "110%",
                  height: "140%",
                  background:
                    "radial-gradient(ellipse at center, rgba(167, 139, 250, 0.25) 0%, rgba(167, 139, 250, 0.08) 45%, transparent 75%)",
                  filter: "blur(32px)",
                }}
              />
              {/* Soft ground shadow */}
              <div
                aria-hidden
                className="absolute -bottom-6 left-[8%] right-[8%] h-10 rounded-[50%] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(0,0,0,0.6), transparent 70%)",
                  filter: "blur(16px)",
                }}
              />
              {/* iPad body — 3D metallic bezel matching the iPhone in Section 2 */}
              <div
                className="relative w-full rounded-[26px] p-[10px]"
                style={{
                  background:
                    "linear-gradient(145deg, #2a2a2e 0%, #141418 20%, #0a0a0d 50%, #141418 80%, #2a2a2e 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  boxShadow: [
                    "0 60px 120px -24px rgba(0, 0, 0, 0.95)",       // deep ground lift
                    "0 24px 48px -12px rgba(0, 0, 0, 0.7)",          // mid shadow
                    "0 0 60px rgba(167, 139, 250, 0.25)",            // amethyst outer aura
                    "inset 0 2px 1px rgba(255, 255, 255, 0.25)",    // top rim highlight
                    "inset 0 -2px 1px rgba(0, 0, 0, 0.6)",          // bottom rim shadow
                    "inset 2px 0 1px rgba(255, 255, 255, 0.08)",    // left edge subtle highlight
                    "inset -2px 0 1px rgba(0, 0, 0, 0.4)",          // right edge subtle shadow
                  ].join(", "),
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
                  <div className="relative px-5 pt-7 grid grid-cols-4 gap-4 text-left">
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
                  <div className="relative px-5 py-6 grid grid-cols-5 gap-3">
                    {/* Bar chart */}
                    <div className="col-span-3 rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-3">
                      <div className="flex items-baseline justify-between mb-1">
                        <div className="text-[8px] tracking-[0.2em] text-brand-ivory/45 uppercase">
                          Overnight volume · by hour
                        </div>
                        <div className="text-[9px] text-brand-ivory/55 tabular-nums">peak 2:15 AM</div>
                      </div>
                      <div className="text-[10px] text-brand-ivory/55 mb-2">1,284 conversations handled</div>
                      <div className="relative h-[154px]">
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
                          <svg viewBox="0 0 120 120" className="h-[120px] w-[120px] -rotate-90">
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
                  <div className="relative px-5 pb-6 pt-2 flex items-center justify-between text-[10px] text-brand-ivory/50">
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
