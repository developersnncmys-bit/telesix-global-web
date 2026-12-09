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

  // Crossfade window right at the moment the first section's top crosses
  // the viewport top. SNAP is a FRACTION of the entire wrapper's scroll
  // length, so with the wrapper spanning ~2500vh (EverythingOneTeam
  // through FAQ) a 0.1 window = 250vh of visible gradient — way too slow.
  // 0.02 (≈ 50vh) keeps the ivory → black flip tight so EverythingOneTeam
  // reaches pure black quickly and visually matches EveryConversation.
  const SNAP: [number, number] = [0, 0.02];

  // Light end → Ivory Linen paper; dark end → PURE BLACK so the "Six
  // Capabilities" (EverythingOneTeam) dark-state background matches
  // EveryConversation's `background: #000000` further up the page —
  // no visible seam when sections join.
  const bgColor = useTransform(scrollYProgress, SNAP, ["#F4ECDC", "#000000"]);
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
        {/* Shared atmospheric glows — sapphire top-left, amethyst
            bottom-right — matching EveryConversation's palette. Position
            is `fixed` so the glows stay in the viewport while the user
            scrolls through ALL children (EverythingOneTeam, WhyBrands,
            Testimonials, Industries, Insights, FAQ), giving the whole
            dark-state chain a unified midnight-blue tint instead of
            pure black. Opacity bound to darkBgOpacity so they only
            appear in the dark state. pointer-events-none + z-0 so they
            never interfere with clicks or stack above section content. */}
        <motion.div
          aria-hidden
          style={{ opacity: darkBgOpacity }}
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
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
        {children}
      </motion.div>
    </SharedLightDarkContext.Provider>
  );
}

export function useSharedLightDark(): ThemeValues | null {
  return useContext(SharedLightDarkContext);
}
