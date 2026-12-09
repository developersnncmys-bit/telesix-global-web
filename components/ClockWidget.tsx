"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSimTime } from "./SimTimeContext";
import { ACTIVE_SCENARIO } from "@/lib/active-scenario";

const SMALL = 120;
const BIG = 220;

export default function ClockWidget() {
  const simT = useSimTime();
  // Smoothed display time: eases toward the scroll-driven sim time each
  // frame ONLY while the Hero section is in the viewport. Hero's time range
  // (9:00 → 11:00 PM over 320vh) means a single wheel-tick can jump several
  // minutes — easing makes it tick smoothly. In every other section the
  // display snaps to the sim time instantly so position-driven animations
  // (e.g. FinalCTA's un-dock that lands exactly at 8:37) stay in sync.
  const simRef = useRef(simT);
  simRef.current = simT;
  const [t, setT] = useState(simT);
  useEffect(() => {
    let raf = 0;
    let current = simRef.current.getTime();
    let inHero = true;
    const checkHero = () => {
      const hero = document.getElementById("top");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      inHero = rect.bottom > 0 && rect.top < window.innerHeight;
    };
    checkHero();
    const tick = () => {
      const target = simRef.current.getTime();
      if (inHero) {
        const diff = target - current;
        // Ease ~15% per frame — ~300ms to catch up from a multi-minute jump.
        current = Math.abs(diff) < 50 ? target : current + diff * 0.15;
      } else {
        current = target;
      }
      setT(new Date(current));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", checkHero, { passive: true });
    window.addEventListener("resize", checkHero);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", checkHero);
      window.removeEventListener("resize", checkHero);
    };
  }, []);
  const [dark, setDark] = useState(true);

  const dockX = useMotionValue(0);
  const dockY = useMotionValue(0);
  const dockScale = useMotionValue(1);

  // Only scale is spring-smoothed. x/y track scroll DIRECTLY — a spring
  // on position causes visible lag when the user scrolls past the section
  // fast: the clock trails behind and settles at a wrong spot.
  const sScale = useSpring(dockScale, { stiffness: 400, damping: 40, mass: 0.3 });

  useEffect(() => {
    let raf = 0;

    const compute = () => {
      raf = 0;

      // Theme (dark/light) — mirrors the SharedLightDarkProvider's snap,
      // which now fires at EverythingOneTeam (#capabilities) instead of
      // at FAQ (#dark-again). The clock is LIGHT only while MorningReport
      // (#light-zone) is in its ivory phase AND before Six Capabilities
      // has crossed the viewport top. Everything else is DARK.
      const light = document.getElementById("light-zone");
      const capabilities = document.getElementById("capabilities");
      if (light) {
        const vh = window.innerHeight;
        const lightTop = light.getBoundingClientRect().top;
        // MorningReport's bg transitions to ivory roughly 55% through
        // its 450vh scroll — that's about 2 viewports of scroll past
        // MorningReport's top.
        let isLight = lightTop < -vh * 2.0;
        // Once Six Capabilities enters the viewport, the shared provider
        // flips back to dark — snap the clock back to dark too.
        if (capabilities && isLight) {
          const capTop = capabilities.getBoundingClientRect().top;
          if (capTop < vh * 0.1) isLight = false;
        }
        setDark(!isLight);
      }

      // Dock progress — computed from the FinalCTA section's position only.
      // No chasing the moving slot: target stays at a FIXED viewport slot.
      const section = document.getElementById("enquiry");
      if (!section) {
        dockX.set(0);
        dockY.set(0);
        dockScale.set(1);
        return;
      }
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const rect = section.getBoundingClientRect();

      // Natural widget center (fixed top-24 right-10, small)
      const widgetCenterX = vw - 40 - SMALL / 2;
      const widgetCenterY = 96 + SMALL / 2;
      // Full docked center position (big, centered horizontally).
      // dockCenterY uses vh * 0.08 so the clock lands HIGHER in the
      // viewport, leaving more room for the headline + chips + CTA
      // button underneath (previous 0.18 pushed the whole stack too
      // far down).
      const dockCenterX = vw / 2;
      const dockCenterY = vh * 0.08 + BIG / 2 + 8;

      let xOffset: number;
      let yOffset: number;
      let scale: number;

      if (rect.top >= vh * 0.6) {
        // Before entry: clock parked at natural top-right corner
        xOffset = 0; yOffset = 0; scale = 1;
      } else if (rect.top >= 0) {
        // Fly-in: interpolate from natural → docked center
        const t = (vh * 0.6 - rect.top) / (vh * 0.6);
        xOffset = (dockCenterX - widgetCenterX) * t;
        yOffset = (dockCenterY - widgetCenterY) * t;
        scale = 1 + (BIG / SMALL - 1) * t;
      } else if (rect.bottom >= vh * 0.95) {
        // Pin + content-clearing phase (5vh): clock stays docked at
        // centre while the text fades out.
        xOffset = dockCenterX - widgetCenterX;
        yOffset = dockCenterY - widgetCenterY;
        scale = BIG / SMALL;
      } else if (rect.bottom >= vh * 0.88) {
        // Rise + shrink phase (7vh). Still at centre X. The clock
        // scales BIG → 1 AND rises from dockCenterY → widgetCenterY, so
        // all the vertical motion is done here BEFORE the horizontal
        // slide starts.
        const tr = (vh * 0.95 - rect.bottom) / (vh * 0.07);
        xOffset = dockCenterX - widgetCenterX;
        yOffset = (dockCenterY - widgetCenterY) * (1 - tr);
        scale = BIG / SMALL - (BIG / SMALL - 1) * tr;
      } else if (rect.bottom >= vh * 0.78) {
        // Horizontal slide (10vh). Clock at natural size, moves
        // STRICTLY right from dockCenterX → widgetCenterX. Completes by
        // rect.bottom = 0.78vh — EARLY enough that by the time the
        // user is scrolling through most of FinalCTA (rect.bottom < 78vh),
        // the clock is already fully docked at its natural top-right
        // position — not still mid-transit as before.
        const t = (vh * 0.88 - rect.bottom) / (vh * 0.10);
        xOffset = (dockCenterX - widgetCenterX) * (1 - t);
        yOffset = 0;
        scale = 1;
      } else if (rect.bottom >= 0) {
        // Clamp zone — clock sits at natural top-right for the rest of
        // FinalCTA's scroll (covers the long settled hold where the
        // user reads the headline/button before the footer appears).
        xOffset = 0; yOffset = 0; scale = 1;
      } else {
        // Past FinalCTA — clock fully settled at natural top-right.
        xOffset = 0; yOffset = 0; scale = 1;
      }

      dockX.set(xOffset);
      dockY.set(yOffset);
      dockScale.set(scale);
    };

    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [dockX, dockY, dockScale]);

  const h12 = ((t.getHours() + 11) % 12) + 1;
  const mm = t.getMinutes().toString().padStart(2, "0");
  const ampm = t.getHours() >= 12 ? "PM" : "AM";
  // Hour-hand angle (like a real analog clock): the hour position with the
  // minute's fractional contribution — e.g. at 7:30 the dot sits half-way
  // between the 7 and 8 marks on the dial.
  const hourFraction = (t.getHours() % 12) + t.getMinutes() / 60;
  const minuteAngle = (hourFraction / 12) * 360;

  const guru = new Date(t.getTime() + 10.5 * 3600_000);
  const gh = ((guru.getHours() + 11) % 12) + 1;
  const gmm = guru.getMinutes().toString().padStart(2, "0");
  const gAp = guru.getHours() >= 12 ? "PM" : "AM";

  // Active-scenario city time — polled from ACTIVE_SCENARIO each tick so
  // the clock stays in sync with whatever global business event is
  // currently highlighted on the hero globe.
  const [activeCity, setActiveCity] = useState({
    name: ACTIVE_SCENARIO.cityName,
    offset: ACTIVE_SCENARIO.utcOffsetHoursFromNY,
  });
  useEffect(() => {
    const id = setInterval(() => {
      setActiveCity({
        name: ACTIVE_SCENARIO.cityName,
        offset: ACTIVE_SCENARIO.utcOffsetHoursFromNY,
      });
    }, 500);
    return () => clearInterval(id);
  }, []);
  const activeDate = new Date(t.getTime() + activeCity.offset * 3600_000);
  const ah = ((activeDate.getHours() + 11) % 12) + 1;
  const amm = activeDate.getMinutes().toString().padStart(2, "0");
  const aAp = activeDate.getHours() >= 12 ? "PM" : "AM";
  const showActive =
    activeCity.name && activeCity.name.toLowerCase() !== "gurugram";

  // Dark page sections = near-black orb + sapphire glowing ring.
  // Light (ivory) page sections = Midnight Ink navy orb + sapphire
  // ring: HIGH CONTRAST against the ivory surface, same sapphire
  // brand vocabulary as the dark variant so the clock reads
  // consistently across the whole page. Time text stays ivory (reads
  // clearly on the dark navy body). Caption text flips to ink on
  // ivory sections.
  // Ring palette swaps brand with section theme: Sapphire on dark pages,
  // DARK GOLD on ivory pages (so the clock reads as warm metal when the
  // background has flipped to ivory for MorningReport / other light zones).
  const ringColor      = dark ? "#3D50D0" : "#8A7439";  // Sapphire | Dark Royal Gold
  const ringEdgeColor  = dark ? "#8FA3FF" : "#B99A4A";  // Sapphire highlight | mid gold
  const ringSharpColor = dark ? "#E8EEFF" : "#E5D590";  // Near-white sapphire | pale gold rim
  const haloColor      = dark ? "#3D50D0" : "#8A7439";
  // On dark pages: deep near-black body with ivory text.
  // On ivory pages: pale cream watch-face body with dark ink text —
  // reads as a classic ivory watch on the warm page tone.
  const bodyStops = dark
    ? ["#030206", "#06040E", "#02010A"]                 // near-black
    : ["#F4ECDC", "#EADFC7", "#D8C9B2"];                // Ivory → sand (light watch face)
  const textColor = dark ? "text-brand-ivory" : "text-brand-ink";
  const innerSubColor = dark ? "text-brand-ivory/60" : "text-brand-ink/60";
  // outerSubColor: the BENGALURU / SYDNEY captions BELOW the clock,
  // which sit on the page surface — so they need to flip with the
  // section theme (ivory text on dark pages, ink text on ivory pages).
  const outerSubColor = dark ? "text-brand-ivory/60" : "text-brand-ink/80";

  // Position the sweep dot right on the main dial ring (r = 42) so it reads
  // as "the current-minute indicator sitting on the clock face".
  const a = (minuteAngle * Math.PI) / 180 - Math.PI / 2;
  const sxDot = 50 + Math.cos(a) * 42;
  const syDot = 50 + Math.sin(a) * 42;

  return (
    <motion.div
      style={{
        x: dockX,
        y: dockY,
        scale: sScale,
        transformOrigin: "50% 50px",
      }}
      className="fixed top-24 right-10 z-30 flex flex-col items-center pointer-events-none select-none"
    >
      <div className="relative h-[120px] w-[120px]">
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <defs>
            {/* Glow filter — the blurred stroke sits behind the sharp
                stroke so the ring reads as "painted with light". */}
            <filter id="clockRingGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
            <filter id="clockRingGlowWide" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            {/* Orb body — dark near-black on Espresso sections, Espresso
                brown on Ivory sections (so a gold ring on top reads as
                warm metal). Time text (ivory) stays legible on both. */}
            <radialGradient id="clockBody" cx="50%" cy="50%" r="55%">
              <stop offset="0%"   stopColor={bodyStops[0]} />
              <stop offset="75%"  stopColor={bodyStops[1]} />
              <stop offset="100%" stopColor={bodyStops[2]} />
            </radialGradient>
            <radialGradient id="clockHalo" cx="50%" cy="50%" r="56%">
              <stop offset="45%"  stopColor={haloColor} stopOpacity="0" />
              <stop offset="70%"  stopColor={haloColor} stopOpacity={dark ? "0.35" : "0.3"} />
              <stop offset="90%"  stopColor={haloColor} stopOpacity={dark ? "0.12" : "0.1"} />
              <stop offset="100%" stopColor={haloColor} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="clockInnerGlow" cx="50%" cy="50%" r="48%">
              <stop offset="55%"  stopColor={ringColor} stopOpacity="0" />
              <stop offset="88%"  stopColor={ringEdgeColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={ringSharpColor} stopOpacity="0.75" />
            </radialGradient>
          </defs>

          {/* Soft outer halo */}
          <circle cx="50" cy="50" r="50" fill="url(#clockHalo)" />

          {/* Orb body */}
          <circle cx="50" cy="50" r="40" fill="url(#clockBody)" />

          {/* Inner glow */}
          <circle cx="50" cy="50" r="40" fill="url(#clockInnerGlow)" />

          {/* === Minute pins (60) + Hour pins (12) ===
              Minute pins are hair-thin ticks around the inner edge;
              hour pins are longer + brighter on cardinals (12/3/6/9)
              so the dial reads as a proper clock face, not just a ring. */}
          {Array.from({ length: 60 }).map((_, i) => {
            const isHour = i % 5 === 0;
            const angle = ((i * 6 - 90) * Math.PI) / 180;
            const outerR = 36.5;
            const innerR = isHour ? 33 : 35;
            const x1 = 50 + Math.cos(angle) * innerR;
            const y1 = 50 + Math.sin(angle) * innerR;
            const x2 = 50 + Math.cos(angle) * outerR;
            const y2 = 50 + Math.sin(angle) * outerR;
            return (
              <line
                key={`p${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={ringSharpColor}
                strokeWidth={isHour ? 0.9 : 0.4}
                strokeLinecap="round"
                opacity={isHour ? 0.85 : 0.35}
              />
            );
          })}

          {/* Current-hour tick accent — slightly longer + fully opaque,
              sits at the live hour-hand angle so the clock face reads as
              "it's roughly HERE on the dial". */}
          {(() => {
            const a = ((minuteAngle - 90) * Math.PI) / 180;
            return (
              <line
                x1={50 + Math.cos(a) * 32}
                y1={50 + Math.sin(a) * 32}
                x2={50 + Math.cos(a) * 37}
                y2={50 + Math.sin(a) * 37}
                stroke={ringEdgeColor}
                strokeWidth="1.3"
                strokeLinecap="round"
                opacity="1"
              />
            );
          })()}

          {/* === Light-painted ring stack === */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={ringColor}
            strokeWidth="5"
            opacity="0.55"
            filter="url(#clockRingGlowWide)"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={ringEdgeColor}
            strokeWidth="3"
            opacity="0.9"
            filter="url(#clockRingGlow)"
          />
          <circle
            cx="50"
            cy="50.5"
            r="40.2"
            fill="none"
            stroke={ringEdgeColor}
            strokeWidth="0.6"
            opacity="0.5"
          />
          <circle
            cx="50"
            cy="49.5"
            r="39.8"
            fill="none"
            stroke={ringSharpColor}
            strokeWidth="0.4"
            opacity="0.4"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={ringSharpColor}
            strokeWidth="0.9"
            opacity="0.95"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <div className={`text-[19px] font-semibold tabular-nums ${textColor}`}>
            {h12}:{mm}
          </div>
          <div className={`mt-0.5 text-[8px] font-bold tracking-[0.18em] ${innerSubColor}`}>
            {ampm} · NEW YORK
          </div>
        </div>
      </div>
      <div className={`mt-2 text-[8px] font-bold tracking-[0.22em] ${outerSubColor}`}>
        BENGALURU {gh}:{gmm} {gAp}
      </div>
      {showActive && (
        <div
          className={`mt-0.5 text-[8px] font-bold tracking-[0.22em] ${outerSubColor}`}
          style={{ color: "#C8A855" }}
        >
          {activeCity.name.toUpperCase()} {ah}:{amm} {aAp}
        </div>
      )}
    </motion.div>
  );
}
