import Nav from "@/components/Nav";
import ScrollBackground from "@/components/ScrollBackground";
import { SharedLightDarkProvider } from "@/components/SharedLightDarkProvider";
import Hero from "@/components/sections/Hero";
import ScaleMetrics from "@/components/sections/ScaleMetrics";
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
import NextSteps from "@/components/sections/NextSteps";
import Footer from "@/components/sections/Footer";

/* Page structure — B2B BPO template (Dec 2026 pivot).
   Modeled on Concentrix / TP / Vertex home pages:
      1. Hero (declarative, short)
      2. Trusted-by logos strip
      3. Scale metrics ("Beyond numbers")
      4. Value pillars ("How we deliver value")
      5. Six capabilities (services grid)
      6. Industries we serve
      7. Outcomes (case studies with hard %s)
      8. Why Telesix
      9. Testimonials
     10. Insights
     11. FAQ
     12. Final CTA / enquiry

   Flow: who → scale → how → what → who-we-serve → proof → why-us →
         voices → thinking → questions → act.

   Removed in the pivot: ClockWidget, TimelineController, SimTimeProvider,
   and all day-in-the-life narrative sections. */

export default function Page() {
  return (
    <main className="relative">
      <Nav />

      {/* Hero stays outside the shared backdrop — it owns its own
          black surface + Globe3D. */}
      <Hero />

      {/* ScrollBackground wraps every post-hero section so a single
          sticky sapphire-glass backdrop spans Scale → FinalCTA. Content
          sections scroll normally on top of the pinned backdrop while
          the backdrop image translates vertically to reveal different
          portions of the glass sculpture. */}
      <ScrollBackground>
        <ScaleMetrics />
        <AIShift />
        <ValuePillars />

        <SharedLightDarkProvider>
          <div id="capabilities"><EverythingOneTeam /></div>
          <div id="industries"><Industries /></div>
          <div id="outcomes"><Outcomes /></div>
          <div id="why"><WhyBrands /></div>
          <Testimonials />
          <div id="insights"><Insights /></div>
          <FAQ />
        </SharedLightDarkProvider>

        <LifeAtTelesix />
        <NextSteps />
      </ScrollBackground>

      <Footer />
    </main>
  );
}
