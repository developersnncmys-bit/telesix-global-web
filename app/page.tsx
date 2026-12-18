import Nav from "@/components/Nav";
// import ScrollBackground from "@/components/ScrollBackground"; // Parallax backdrop removed — see page body
import PageReveal from "@/components/PageReveal";
import { SharedLightDarkProvider } from "@/components/SharedLightDarkProvider";
import Hero from "@/components/sections/Hero";
import ScaleMetrics from "@/components/sections/ScaleMetrics";
import WhoWeAre from "@/components/sections/WhoWeAre";
import AIShift from "@/components/sections/AIShift";
import ValuePillars from "@/components/sections/ValuePillars";
import EverythingOneTeam from "@/components/sections/EverythingOneTeam";
import Industries from "@/components/sections/Industries";
import Outcomes from "@/components/sections/Outcomes";
import WhyBrands from "@/components/sections/WhyBrands";
import Testimonials from "@/components/sections/Testimonials";
import Insights from "@/components/sections/Insights";
import FAQ from "@/components/sections/FAQ";
import LifeAtTelesix from "@/components/sections/LifeAtTelesix";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />

      {/* Hero section */}
      <Hero />

      <PageReveal>

        {/* Shared dark background — OUTSIDE ScrollBackground so the
            sapphire parallax does not start here. Beyond Numbers + AI
            Shift + Value Pillars sit on their own self-contained dark
            gradient surface. */}
        <div
          data-page-reveal
          data-nav-theme="dark"
          className="relative isolate overflow-hidden rounded-none"
          style={{
            borderRadius: 0,
            background: `
              radial-gradient(
                65% 55% at 15% 100%,
                rgba(67, 122, 143, 0.18) 0%,
                transparent 70%
              ),
              radial-gradient(
                60% 50% at 85% 100%,
                rgba(101, 65, 187, 0.20) 0%,
                transparent 70%
              ),
              linear-gradient(
                180deg,
                #000000 0%,
                #03012f 20%,
                #02030a 55%,
                #000628 80%,
                #000000 100%
              )
            `,
          }}
        >
          {/* Who we are */}
          <WhoWeAre />

          {/* Beyond Numbers */}
          <ScaleMetrics />

          {/* AI Shift — expanded card width */}
          <div className="relative w-full mx-auto max-w-[1460px] px-4 md:px-6 lg:px-8">
            <AIShift />
          </div>

          {/* Value Pillars */}
          <ValuePillars />
        </div>

        {/* NOTE: ScrollBackground (sapphire /hero.png sticky parallax) was
            removed per client request. If restoring, wrap the two blocks
            below in <ScrollBackground>...</ScrollBackground>. Each section
            now carries its own self-contained background. */}
        <SharedLightDarkProvider>
          <div data-page-reveal data-nav-theme="dark">
            <div id="capabilities">
              <EverythingOneTeam />
            </div>

            <div id="industries">
              <Industries />
            </div>

            <div id="why">
              <WhyBrands />
            </div>

            <div id="outcomes">
              <Outcomes />
            </div>

            <Testimonials />
          </div>
        </SharedLightDarkProvider>

        {/* Shared light background:
            Insights + FAQ + Life at Telesix */}
        <div
          data-page-reveal
          className="relative"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #e4edfb 100%)",
          }}
        >
          <FAQ />

          <div id="insights">
            <Insights />
          </div>

          <LifeAtTelesix />
        </div>

       </PageReveal>

      <Footer />
    </main>
  );
}