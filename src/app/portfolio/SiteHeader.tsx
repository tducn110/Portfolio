import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { navLinks, site } from "../content/portfolioContent";
import { Link, usePath } from "../router";

const ids = navLinks.map((l) => l.href.split("#")[1]);

export function SiteHeader() {
  const path = usePath();
  const onHome = path !== "/work";
  const [section, setSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Scroll spy: the last section whose top has passed the upper third of the viewport is active (none while on the hero).
  useEffect(() => {
    const spy = () => {
      setScrolled(scrollY > 8);
      if (!onHome) return;
      const line = innerHeight / 3;
      const current = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setSection(current[current.length - 1] ?? null);
    };
    spy();
    addEventListener("scroll", spy, { passive: true });
    return () => removeEventListener("scroll", spy);
  }, [onHome]);

  const active = onHome ? section : "work"; // the full catalogue belongs to Work

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <Link className="brand" href="/" aria-label={`${site.brand}, home`}>
        {site.brand}
        <span>.</span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} aria-current={link.href.endsWith(`#${active}`) ? "true" : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>

      <a className="btn btn-secondary cv-link" href={site.cv} target="_blank" rel="noreferrer">
        CV <Download aria-hidden size={16} />
      </a>
      <Link className="btn btn-primary hire" href="/#contact">
        Hire me <ArrowUpRight aria-hidden size={16} />
      </Link>
    </header>
  );
}
