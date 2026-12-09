import Nav from "@/components/Nav";
import ClockWidget from "@/components/ClockWidget";
import { SimTimeProvider } from "@/components/SimTimeContext";
import TimelineController from "@/components/TimelineController";
import { SharedLightDarkProvider } from "@/components/SharedLightDarkProvider";
import Hero from "@/components/sections/Hero";
import IntelligenceAndPeople from "@/components/sections/IntelligenceAndPeople";
// Replaced by IntelligenceAndPeople — keep imports commented in case we need to revert.
// import CustomerNeedsHelp from "@/components/sections/CustomerNeedsHelp";
// import NeedsAPerson from "@/components/sections/NeedsAPerson";
import EveryConversation from "@/components/sections/EveryConversation";
import MorningReport from "@/components/sections/MorningReport";
import EverythingOneTeam from "@/components/sections/EverythingOneTeam";
import WhyBrands from "@/components/sections/WhyBrands";
import Testimonials from "@/components/sections/Testimonials";
import Industries from "@/components/sections/Industries";
import Insights from "@/components/sections/Insights";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="relative">
      <SimTimeProvider>
        <Nav theme="auto" />
        <ClockWidget />
        <TimelineController />

        {/* Every section's tend == next section's tstart — the clock flows
            continuously across the entire page with zero gaps or jumps.
            Hours >24 wrap into the next day (e.g. 24:40 = 12:40 AM). */}
        <div data-tstart="21:00" data-tend="23:00" className="relative z-0"><Hero /></div>
        {/* IntelligenceAndPeople SLIDES OVER Hero: negative top margin so
            it enters the viewport while Hero is still pinned by sticky,
            plus z-10 so it paints on top. IntelligenceAndPeople carries
            its own opaque background to fully cover the Hero underneath.
            Hero is now 420vh; PUSH_IN_END = 0.55 puts pin release at
            231vh. Margin -80vh puts slide-over start at 340vh, giving
            ~109vh of settled hold BEFORE the slide-over AND ~80vh of
            scroll for the slide-over itself (smooth, not abrupt). */}
        <div
          id="how-it-works"
          data-tstart="23:00"
          data-tend="27:00"
          className="relative z-10"
          style={{ marginTop: "-80vh" }}
        >
          <IntelligenceAndPeople />
        </div>
        <div data-tstart="27:00" data-tend="30:09"><EveryConversation /></div>
        <div data-tstart="30:09" data-tend="33:15"><MorningReport /></div>
        {/* Light → dark snap fires at EverythingOneTeam's (Six
            Capabilities) top, so the whole lower half of the page —
            EverythingOneTeam, WhyBrands, Testimonials, Industries,
            Insights, FAQ — shares one synchronized light→dark crossfade
            triggered when "Six Capabilities" comes into view. The
            provider's bgColor paints behind all of them. */}
        <SharedLightDarkProvider>
          <div id="capabilities" data-tstart="33:15" data-tend="34:20"><EverythingOneTeam /></div>
          <div id="why" data-tstart="34:20" data-tend="37:00"><WhyBrands /></div>
          <div data-tstart="37:00" data-tend="38:30"><Testimonials /></div>
          <div id="industries" data-tstart="38:30" data-tend="40:00"><Industries /></div>
          <div id="insights" data-tstart="40:00" data-tend="41:30"><Insights /></div>
          <div data-tstart="41:30" data-tend="43:00"><FAQ /></div>
        </SharedLightDarkProvider>
        {/* FinalCTA contains its own data-tstart markers that split its 200vh
            scroll into pin phase (7:00 → 8:11 PM) and un-dock phase (8:11 →
            8:37 PM). Footer just inherits the clamped 8:37 PM from the last
            region. */}
        <FinalCTA />
        <Footer />
      </SimTimeProvider>
    </main>
  );
}
