import type { Metadata } from "next";
import { Jost, Chivo, Big_Shoulders_Display } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";

/* Jost — body/UI. Light/Regular/Medium per the brand guidelines. */
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

/* Chivo — caps-only section labels (eyebrows) & chip labels, rendered
   in gold with wide tracking per the brand guidelines. */
const chivo = Chivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-label",
  display: "swap",
});

/* Big Shoulders Display — now the single display typeface for both the
   Hero headline and every section headline. Exposed as BOTH `--font-hero`
   and `--font-display` so existing CSS (.headline uses --font-display)
   picks it up without a sweep. One font load serves both roles. */
const bigShoulders = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-hero",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Telesix Global — Six Capabilities. One Global Partner.",
  description:
    "Telesix Global is a technology-enabled business services partner for enterprises that operate across borders. Human expertise. AI scale.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${chivo.variable} ${bigShoulders.variable}`}
    >
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
