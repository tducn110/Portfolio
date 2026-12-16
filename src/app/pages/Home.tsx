import { useEffect, useLayoutEffect, useState } from "react";
import { AboutSection } from "../portfolio/AboutSection";
import { ContactSection } from "../portfolio/ContactSection";
import { Hero } from "../portfolio/Hero";
import { ProcessSection } from "../portfolio/ProcessSection";
import { SiteHeader } from "../portfolio/SiteHeader";
import { StatsBand } from "../portfolio/StatsBand";
import { WorkSection } from "../portfolio/WorkSection";

// Keep tracking visibility while motion is off so toggling it never hides sections.
const REVEAL = ".stat, .work-head, .card, .step, .about-block, .writing, .slogan, .contact-title, .contact-links, .page-head";

function useReveal() {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0; // entries arriving together are staggered
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).style.setProperty("--d", `${n++ * 80}ms`);
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(REVEAL).forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

// `focus` carries old deep links (/about, /process, /contact) to their section.
export function Home({ focus }: { focus?: string }) {
  const [activeCase, setActiveCase] = useState<string | null>(null);
  useReveal();
  useEffect(() => {
    const id = location.hash.slice(1) || focus;
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [focus]);

  return (
    <>
      <div className="home-frame">
        <div className="stage">
          <SiteHeader />
          <Hero />
        </div>
        <StatsBand onOpenCase={setActiveCase} />
      </div>
      <main>
        <WorkSection activeCase={activeCase} onOpenCase={setActiveCase} />
        <ProcessSection />
        <AboutSection />
        <div className="contact-frame">
          <ContactSection />
        </div>
      </main>
    </>
  );
}
