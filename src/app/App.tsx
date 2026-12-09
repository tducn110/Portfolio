import { Hero } from "./portfolio/Hero";
import { SiteHeader } from "./portfolio/SiteHeader";
import { StatsBand } from "./portfolio/StatsBand";
import { WorkSection } from "./portfolio/WorkSection";

// Frame 1: Home. Process, About and Contact are separate frames, built one at a time.
export default function App() {
  return (
    <>
      <div className="stage">
        <SiteHeader />
        <Hero />
      </div>
      <main>
        <StatsBand />
        <WorkSection />
      </main>
    </>
  );
}
