import { useEffect, useLayoutEffect } from "react";
import { AboutSection } from "../portfolio/AboutSection";
import { ContactSection } from "../portfolio/ContactSection";
import { Hero } from "../portfolio/Hero";
import { ProcessSection } from "../portfolio/ProcessSection";
import { SiteHeader } from "../portfolio/SiteHeader";
import { StatsBand } from "../portfolio/StatsBand";
import { WorkSection } from "../portfolio/WorkSection";

// Reveal on enter: each element fades up once, first time it is visible. Skipped under reduced motion, and the class is added here,
// not in the markup, so without JS everything stays visible.
const REVEAL = ".stats, .work-head, .card, .step, .about-block, .contact-list > div, .page-head";

function useReveal() {
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  useReveal();
  useEffect(() => {
    const id = focus ?? location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [focus]);

  return (
    <>
      <div className="stage">
        <SiteHeader />
        <Hero />
      </div>
      <main>
        <StatsBand />
        <WorkSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
