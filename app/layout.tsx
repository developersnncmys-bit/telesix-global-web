import type { Metadata } from "next";
import { Roboto, Jost, Chivo, Teko } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";

/* Jost — body/UI. Light/Regular/Medium per the brand guidelines. */
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

/* Roboto — display typeface for headlines (replaces Syne). */
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-display",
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

/* Teko — scoped to the Hero headline only. Tall, condensed humanist sans
   that reads clean at display sizes. */
const teko = Teko({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${jost.variable} ${roboto.variable} ${chivo.variable} ${teko.variable}`}
    >
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
