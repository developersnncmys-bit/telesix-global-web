"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useSimTime } from "../SimTimeContext";
import WorldMapBackground from "../WorldMapBackground";
import { useSharedLightDark } from "../SharedLightDarkProvider";

/* The six capabilities, in brand-doc order with their jewel hex codes.
   Hex values are used directly in inline styles so Tailwind's JIT can't
   drop them — each capability keeps its colour across every surface. */
const capabilities = [
  {
    num: "01",
    title: "Contact Centre & CX",
    body: "Voice, chat and email handled in your customers' time zone, every hour of the day.",
    icon: Headset,
    hex: "#3D50D0", // Sapphire
    shadow: "rgba(61,80,208,0.55)",
  },
  {
    num: "02",
    title: "Artificial Intelligence",
    body: "AI agents resolve routine tickets and brief your experts on the rest, in seconds.",
    icon: Spark,
    hex: "#6541BB", // Amethyst
    shadow: "rgba(101,65,187,0.55)",
  },
  {
    num: "03",
    title: "Transaction Processing",
    body: "High-volume orders, claims and records processed accurately at month-end scale.",
    icon: Transact,
    hex: "#9C2A4C", // Ruby
    shadow: "rgba(156,42,76,0.55)",
  },
  {
    num: "04",
    title: "Digital Transformation & Automation",
    body: "Manual workflows replaced with audited automations, from intake through reporting.",
    icon: Gears,
    hex: "#C8A855", // Royal Gold
    shadow: "rgba(200,168,85,0.55)",
  },
  {
    num: "05",
    title: "Trust, Safety & Compliance",
    body: "Policy enforcement, moderation and audit trails designed in from day one.",
    icon: Shield,
    hex: "#488865", // Emerald
    shadow: "rgba(72,136,101,0.55)",
  },
  {
    num: "06",
    title: "Analytics & Intelligence",
    body: "Every conversation measured; weekly reports flag what to fix next.",
    icon: Bars,
    hex: "#437A8F", // Teal Stone
    shadow: "rgba(67,122,143,0.55)",
  },
];

export default function EverythingOneTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));

  // Carousel X translation — measure the actual overflow (row width minus
  // container width) using ResizeObserver so the shift stops EXACTLY when
  // the last card aligns with the container's right edge. ResizeObserver
  // catches late layout changes (fonts loading, sticky positioning) that
  // the initial mount-time measurement might miss.
  const rowRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(400);
  useEffect(() => {
    if (!rowRef.current) return;
    const row = rowRef.current;
    const container = row.parentElement;
    if (!container) return;
    const update = () => {
      const overflow = row.scrollWidth - container.clientWidth;
      // Extra 24px of pull so the last card clears the right padding.
      setMaxShift(Math.max(0, overflow + 24));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(row);
    ro.observe(container);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  const carouselX = useTransform(scrollYProgress, [0.45, 0.95], [0, -maxShift]);

  const now = useSimTime();
  const nyHour12 = ((now.getHours() + 11) % 12) + 1;
  const nyMm = now.getMinutes().toString().padStart(2, "0");
  const nyAmPm = now.getHours() >= 12 ? "PM" : "AM";

  // Shared theme — the section is wrapped in SharedLightDarkProvider
  // (page.tsx) so headline + body text crossfade from Midnight Ink
  // (light state) to Ivory (dark state) in sync with the bg.
  const theme = useSharedLightDark();

  return (
    <section
      ref={ref}
      className="relative"
      style={{ height: "500vh" }}
    >
      <div
        className="w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-10"
        style={{ position: "sticky", top: 0, height: "100vh" }}
      >
        <WorldMapBackground className="absolute inset-0 w-full h-full" dotFill="#181B3C" dotOpacity={0.045} />

        {/* Centered header — eyebrow → headline → description */}
        <div className="relative w-full max-w-[1100px] px-6 lg:px-10 flex flex-col items-center text-center mb-10">
          <div className="text-eyebrow mb-4">New York · {nyHour12}:{nyMm} {nyAmPm}</div>
          <motion.h2
            style={{ color: theme?.textStrong, fontWeight: 800 }}
            className="headline text-[36px] md:text-[52px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] max-w-[900px]"
          >
            Six capabilities. One global partner.
          </motion.h2>
          <motion.p
            style={{ color: theme?.textMuted }}
            className="mt-5 max-w-[620px] text-[14px] md:text-[15px] leading-[1.7] font-light"
          >
            From contact centre to analytics, run as one connected partnership with one point of contact and one standard of quality.
          </motion.p>
        </div>

        {/* Single-row carousel of 6 cards — SCROLL-DRIVEN translation.
            As user scrolls the pinned section, the whole card strip
            shifts left (carouselX), so the first cards slide off the
            left edge and the later cards come into view. No manual
            overflow scroll — the page scroll controls everything. */}
        <div
          className="relative w-full overflow-hidden"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            ref={rowRef}
            className="flex gap-5 px-6 lg:px-10 pb-4"
            style={{ width: "max-content", x: carouselX }}
          >
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              const start = 0.05 + i * 0.13;
              const t = Math.min(1, Math.max(0, (p - start) / 0.14));
              const rotY = (1 - t) * -95;
              return (
                <motion.div
                  key={c.num}
                  style={{
                    opacity: t,
                    transform: `rotateY(${rotY}deg)`,
                    transformOrigin: "right center",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    background: "rgba(14, 10, 18, 0.35)",
                    border: `1px solid rgba(255, 255, 255, 0.2)`,
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    width: 260,
                    flexShrink: 0,
                    scrollSnapAlign: "start",
                  }}
                  className="group relative rounded-2xl p-6 min-h-[260px] flex flex-col overflow-hidden transition-all duration-500 hover:border-white/30"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-35 blur-3xl"
                    style={{ background: c.hex }}
                  />
                  <div
                    className="relative h-12 w-12 rounded-xl text-white flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${c.hex} 0%, ${c.hex}AA 100%)`,
                      boxShadow: `0 10px 24px -8px ${c.shadow}, inset 0 1px 0 rgba(255,255,255,0.2)`,
                    }}
                  >
                    <Icon />
                  </div>
                  <div className="relative mt-auto pt-6">
                    <h3 className="text-brand-ivory font-semibold text-[16px] leading-tight">{c.title}</h3>
                    <p className="mt-2 text-brand-ivory/65 text-[12.5px] leading-[1.6]">{c.body}</p>
                  </div>
                  <span
                    aria-hidden
                    className="absolute left-0 right-0 bottom-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(90deg, ${c.hex}00 0%, ${c.hex} 50%, ${c.hex}00 100%)`,
                    }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Headset() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2" y="14" width="5" height="6" rx="1.5" /><rect x="17" y="14" width="5" height="6" rx="1.5" /></svg>); }
function Spark() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>); }
function Transact() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h13l-3-3" /><path d="M21 17H8l3 3" /></svg>); }
function Gears() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>); }
function Shield() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l9 4v6c0 5-3.8 9.3-9 10-5.2-.7-9-5-9-10V6l9-4z" /><path d="M9 12l2 2 4-4" /></svg>); }
function Bars() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 20V10M10 20V4M16 20v-8M22 20h-20" /></svg>); }
