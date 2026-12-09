"use client";

import { useEffect, useRef, useState } from "react";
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
  // Directional-hide: slides out of view when the user scrolls DOWN,
  // slides back in when they scroll UP. Always visible at scroll ~0.
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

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

      // Direction-aware hide. Ignore the first ~80px of scroll (nav
      // stays visible at the top of the page) and ignore tiny deltas to
      // avoid jitter from touchpad inertia.
      const y = window.scrollY;
      const dy = y - lastScrollY.current;
      if (y < 80) {
        setHidden(false);
      } else if (dy > 6) {
        setHidden(true);
      } else if (dy < -6) {
        setHidden(false);
      }
      lastScrollY.current = y;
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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${bgClass}`}
      style={{
        transform: hidden ? "translateY(-100%)" : "translateY(0)",
      }}
    >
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

        <a
          href="#enquiry"
          style={
            light
              ? { background: "var(--brand-ink)", color: "var(--brand-ivory)" }
              : undefined
          }
          className="btn-primary !py-3 !px-6 text-[15px]"
        >
          Start your enquiry
        </a>
      </div>
    </header>
  );
}
