import { useEffect } from "react";
import { Footer } from "./portfolio/Footer";
import { SiteHeader } from "./portfolio/SiteHeader";
import { Home } from "./pages/Home";
import { WorkPage } from "./pages/WorkPage";
import { hero, pages, site } from "./content/portfolioContent";
import { usePath } from "./router";

// Home is one scrolling page; the old section paths still open it at that section.
const sections = { "/process": "process", "/about": "about", "/contact": "contact" } as const;

export default function App() {
  const path = usePath();
  const isWork = path === "/work";
  const title = isWork ? `${pages.work.eyebrow} — ${site.name}` : `${site.name} — ${hero.role}, ${hero.focus}`;
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      {/* Home draws the header inside its hero stage so the artwork can sit behind it */}
      {isWork && <SiteHeader />}
      {isWork ? <WorkPage /> : <Home focus={sections[path as keyof typeof sections]} />}
      <Footer />
    </>
  );
}
