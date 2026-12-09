"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links: { label: string; href: string }[] = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Industries", href: "#industries" },
  { label: "Why Telesix", href: "#why" },
  { label: "Insights", href: "#insights" },
];

export default function Nav({ theme = "dark" }: { theme?: "dark" | "auto" }) {
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (theme === "auto") {
        const lightZone = document.getElementById("light-zone");
        const dark2 = document.getElementById("dark-again");
        if (lightZone && dark2) {
          const lightTop = lightZone.getBoundingClientRect().top;
          const darkTop = dark2.getBoundingClientRect().top;
          setLight(lightTop < 80 && darkTop > 80);
        }
      }
      const hero = document.getElementById("top");
      if (hero) {
        setScrolled(hero.getBoundingClientRect().bottom <= 80);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [theme]);

  // Brand-tone nav: Ivory text over Espresso surfaces, Ink text over
  // Ivory paper sections (`light` toggle).
  const textClass = light ? "text-brand-ink/80" : "text-brand-ivory/80";
  const hoverClass = light ? "hover:text-brand-ink" : "hover:text-brand-ivory";
  const bgClass = scrolled
    ? `${light ? "bg-brand-ivory/60" : "bg-black/70"} backdrop-blur-md`
    : "bg-transparent";

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${bgClass}`}>
      <div className="w-full px-6 lg:px-10 py-2 flex items-center justify-between">
        <a href="#top" className="flex items-center" aria-label="Telesix Global home">
          {/* Light-section variant swaps to logo1.png (dark wordmark for
              Ivory Linen surfaces); dark sections keep the default logo. */}
          <Image
            src={light ? "/logo1.png" : "/logo.png"}
            alt="Telesix Global"
            width={320}
            height={80}
            priority
            className="h-16 w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`${textClass} ${hoverClass} transition`}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#enquiry" className="btn-primary !py-3 !px-6 text-[15px]">
          Start your enquiry
        </a>
      </div>
    </header>
  );
}
