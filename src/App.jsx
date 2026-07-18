import { useState } from "react";
import CustomCursor from "./components/CustomCursor";
import BackgroundCanvas from "./components/BackgroundCanvas";
import CanvasContainer from "./components/CanvasContainer";
import NavigationHUD from "./components/NavigationHUD";
import HeroWidget from "./widgets/HeroWidget";
import AboutWidget from "./widgets/AboutWidget";
import SkillsWidget from "./widgets/SkillsWidget";
import ProjectsWidget from "./widgets/ProjectsWidget";
import InspirationWidget from "./widgets/InspirationWidget";
import TimelineWidget from "./widgets/TimelineWidget";
import StatsWidget from "./widgets/StatsWidget";
import QuoteWidget from "./widgets/QuoteWidget";
import TerminalWidget from "./widgets/TerminalWidget";
import ContactWidget from "./widgets/ContactWidget";

export default function App() {
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  return (
    <>
      {/* Dynamic Background glowing blobs */}
      <BackgroundCanvas />

      {/* Trailing Custom Cursor */}
      <CustomCursor />

      {/* Interactive Floating HUD Navigation */}
      <NavigationHUD 
        isSoundEnabled={isSoundEnabled} 
        setIsSoundEnabled={setIsSoundEnabled} 
      />

      {/* 
        Scrollable Canvas Container. 
        All widgets are absolutely positioned across 520vh of viewport space.
      */}
      <CanvasContainer>
        {/* Section 1: Hero title centered on load at 0vh */}
        <HeroWidget />

        {/* Section 2: Bio details positioned at top-[100vh] */}
        <AboutWidget />

        {/* Section 3: Orbiting Skills constellation at top-[160vh] right */}
        <SkillsWidget />

        {/* Section 4: Scattered project cards running from top-[180vh] to top-[330vh] */}
        <ProjectsWidget />

        {/* Section 5: Ambient player deck floating at top-[235vh] left */}
        <InspirationWidget />

        {/* Section 6: Chronology & Career Progression at top-[280vh] left */}
        <TimelineWidget />

        {/* Section 7: Key telemetry metrics at top-[310vh] left */}
        <StatsWidget />

        {/* Section 8: Mind-phrase quote machine at top-[315vh] right */}
        <QuoteWidget />

        {/* Section 9: Interactive Cyberpunk Terminal at top-[365vh] left */}
        <TerminalWidget />

        {/* Section 10: Collaboration Transmission Matrix at top-[430vh] */}
        <ContactWidget />

        {/* Footer Accent */}
        <div className="absolute top-[510vh] left-0 w-full pb-16 flex flex-col items-center justify-center text-gray-600 text-xs font-mono select-none pointer-events-none">
          <div>RIDHO ALHASAN © 2026 // XII PPLG A — SMKN 2 SURAKARTA // ALL PROTOCOLS ACTIVE</div>
          <div className="mt-1 text-gray-700">DESIGNED WITH REACT 19, TAILWIND CSS V4, AND FRAMER MOTION</div>
        </div>
      </CanvasContainer>
    </>
  );
}
