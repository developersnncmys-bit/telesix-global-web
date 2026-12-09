"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { createContext, useContext, useRef } from "react";

type ThemeValues = {
  bgColor: MotionValue<string>;
  textStrong: MotionValue<string>;
  textAccent: MotionValue<string>;
  textMuted: MotionValue<string>;
  textFaint: MotionValue<string>;
  divider: MotionValue<string>;
  dotsLightOpacity: MotionValue<number>;
  dotsDarkOpacity: MotionValue<number>;
  // 0 while light, 1 while dark — sections can use this to paint a dark
  // gradient (e.g. body-matching espresso→black) on top of the flat
  // `bgColor` so the dark state matches the rest of the page.
  darkBgOpacity: MotionValue<number>;
};

const SharedLightDarkContext = createContext<ThemeValues | null>(null);

/* Wraps a block of sections (Insights + FAQ + ...). The provider's own ref
   sits where the first child section begins, so useScroll with
   offset ["start start", "end start"] gives progress 0 right as the first
   section's top reaches the viewport top. All children share the same
   light → dark snap at that moment. */
export function SharedLightDarkProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Crossfade window right at the moment the first section's top crosses the
  // viewport top. Widened so the light → dark transition eases in gradually
  // instead of snapping.
  const SNAP: [number, number] = [0, 0.1];

  // Light end → Ivory Linen paper; dark end → Espresso. Matches the body
  // gradient and MorningReport's warm palette so there's no cold-blue jolt.
  const bgColor = useTransform(scrollYProgress, SNAP, ["#F4ECDC", "#1C1512"]);
  // Headline/strong text: Midnight Ink on Ivory, Ivory Linen on Espresso.
  const textStrong = useTransform(scrollYProgress, SNAP, ["#181B3C", "#F4ECDC"]);
  // Accent: Royal Gold both ways — the brand's unifying "core" accent.
  const textAccent = useTransform(scrollYProgress, SNAP, ["#C8A855", "rgba(200,168,85,0.9)"]);
  // Muted / faint / divider: ink-tinted on light, ivory-tinted on dark.
  const textMuted = useTransform(scrollYProgress, SNAP, ["rgba(24,27,60,0.55)", "rgba(244,236,220,0.55)"]);
  const textFaint = useTransform(scrollYProgress, SNAP, ["rgba(24,27,60,0.4)", "rgba(244,236,220,0.4)"]);
  const divider = useTransform(scrollYProgress, SNAP, ["rgba(24,27,60,0.12)", "rgba(244,236,220,0.1)"]);
  const dotsLightOpacity = useTransform(scrollYProgress, SNAP, [0.7, 0]);
  const dotsDarkOpacity = useTransform(scrollYProgress, SNAP, [0, 0.7]);
  const darkBgOpacity = useTransform(scrollYProgress, SNAP, [0, 1]);

  const value: ThemeValues = {
    bgColor,
    textStrong,
    textAccent,
    textMuted,
    textFaint,
    divider,
    dotsLightOpacity,
    dotsDarkOpacity,
    darkBgOpacity,
  };

  return (
    <SharedLightDarkContext.Provider value={value}>
      <motion.div
        ref={ref}
        style={{ backgroundColor: bgColor }}
        className="relative isolate"
      >
        {children}
      </motion.div>
    </SharedLightDarkContext.Provider>
  );
}

export function useSharedLightDark(): ThemeValues | null {
  return useContext(SharedLightDarkContext);
}
