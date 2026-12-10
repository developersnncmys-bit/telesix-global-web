"use client";

import { motion, useMotionValue, type MotionValue } from "framer-motion";
import { createContext, useContext } from "react";

type ThemeValues = {
  bgColor: MotionValue<string>;
  textStrong: MotionValue<string>;
  textAccent: MotionValue<string>;
  textMuted: MotionValue<string>;
  textFaint: MotionValue<string>;
  divider: MotionValue<string>;
  dotsLightOpacity: MotionValue<number>;
  dotsDarkOpacity: MotionValue<number>;
  darkBgOpacity: MotionValue<number>;
};

const SharedLightDarkContext = createContext<ThemeValues | null>(null);

/* Site-wide theme is now BLACK + MIDNIGHT INK across all sections
   except the Footer (per Dec 2026 request). The previous scroll-driven
   ivory→black crossfade has been flattened: the provider now emits
   static dark MotionValues, so children that already consume the
   theme keep working but render in the dark palette only. */
export function SharedLightDarkProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Static MotionValues — keep the MotionValue API so consumers using
  // `style={{ color: theme.textStrong }}` continue to work without edits.
  const bgColor = useMotionValue("#000000");
  const textStrong = useMotionValue("#F4ECDC");
  const textAccent = useMotionValue("rgba(200,168,85,0.9)"); // Royal Gold accent
  const textMuted = useMotionValue("rgba(244,236,220,0.55)");
  const textFaint = useMotionValue("rgba(244,236,220,0.4)");
  const divider = useMotionValue("rgba(244,236,220,0.1)");
  const dotsLightOpacity = useMotionValue(0);
  const dotsDarkOpacity = useMotionValue(0.7);
  const darkBgOpacity = useMotionValue(1);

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
        // Transparent wrapper — the shared sapphire-glass ScrollBackground
        // shows through. Previously painted a solid black surface; now
        // relies on the sticky bg mounted further up the tree.
        style={{ background: "transparent" }}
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
