import type { Config } from "tailwindcss";

/**
 * Telesix Global design system — colour + type.
 * Values below are the brand document (Edition 01, December 2026).
 *
 * Palette rules from the brand doc:
 *   - Neutrals lead every layout (Espresso ~40%, Ivory ~25%, Midnight ~15%).
 *   - Royal Gold anchors the brand as the "core" accent (~10%).
 *   - The six jewel tones are ACCENTS (~10%) used to colour-code the six
 *     capabilities in charts, icons, section markers.
 *   - Telesix does NOT use blue or plain white as a background colour.
 */
export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          /* Core + neutrals (secondary palette in the doc) */
          gold:     "#C8A855", // Royal Gold — the core
          ink:      "#181B3C", // Midnight Ink — wordmark & headlines
          espresso: "#1C1512", // Premium dark backgrounds
          umber:    "#2A201C", // Secondary dark surfaces
          sand:     "#D8C9B2", // Light backgrounds
          ivory:    "#F4ECDC", // Paper / page background (default)
          /* --- Legacy aliases kept so existing `bg-brand-blue`, etc.
                 still resolve to a brand tone during the UI rebuild.
                 Migrate call sites to the real brand key, then remove. --- */
          blue:     "#C8A855", // was #1e77ff → maps to Royal Gold
          cyan:     "#C8A855", // was #6ed3ff → maps to Royal Gold
          sky:      "#D8C9B2", // was #8fb6ff → maps to Sand Dune
          soft:     "#D8C9B2", // was #b7d2ff → maps to Sand Dune
        },
        /* Primary jewel palette — one per capability, used as accents */
        jewel: {
          sapphire: "#3D50D0", // 01 Contact Centre & CX
          amethyst: "#6541BB", // 02 Artificial Intelligence
          ruby:     "#9C2A4C", // 03 Transaction Processing
          gold:     "#C8A855", // 04 Digital Transformation & Automation
          emerald:  "#488865", // 05 Trust, Safety & Compliance
          teal:     "#437A8F", // 06 Analytics & Intelligence
        },
        /* --- Legacy aliases, mapped to the closest brand tone so pages
               that still reference the old names stay visually coherent
               while we rebuild the UI section-by-section. Delete each
               alias once its call sites have been migrated. --- */
        navy: {
          950: "#181B3C",
          900: "#181B3C",
          800: "#2A201C",
          700: "#2A201C",
        },
        light: {
          bg:    "#F4ECDC",
          panel: "#D8C9B2",
        },
      },
      fontFamily: {
        /* Jost — body copy & UI. Geometric sans that echoes the wordmark. */
        sans:    ["var(--font-sans)", "system-ui", "sans-serif"],
        /* Syne — display typeface for headlines. */
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        /* Chivo — section labels / eyebrows / chip labels. */
        label:   ["var(--font-label)", "system-ui", "sans-serif"],
        mono:    ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
