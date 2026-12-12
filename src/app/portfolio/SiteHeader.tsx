import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navLinks, site } from "../content/portfolioContent";
import { Link, usePath } from "../router";

const ids = navLinks.map((l) => l.href.split("#")[1]);

export function SiteHeader() {
  const path = usePath();
  const onHome = path !== "/work";
  const [section, setSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hireVisible, setHireVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  // Scroll spy: the last section whose top has passed the upper third of the viewport is active (none while on the hero).
  useEffect(() => {
    const spy = () => {
      setScrolled(scrollY > 8);
      const footerTop = document.querySelector(".site-footer")?.getBoundingClientRect().top ?? Infinity;
      setHireVisible(scrollY > 120 && footerTop > innerHeight - 24);
      if (!onHome) return;
      const line = innerHeight / 3;
      const current = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setSection(current[current.length - 1] ?? null);
    };
    spy();
    addEventListener("scroll", spy, { passive: true });
    return () => removeEventListener("scroll", spy);
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtnRef.current?.focus();
    };
    const outside = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    return () => {
      removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  const active = onHome ? section : "work"; // the full catalogue belongs to Work
  const hideMobileHire = !hireVisible || open || (onHome && active === "contact");

  return (
    <header
      ref={headerRef}
      className={scrolled ? "site-header scrolled" : "site-header"}
      data-open={open || undefined}
      data-hire-hidden={hideMobileHire || undefined}
    >
      <Link className="brand" href="/" aria-label={`${site.brand}, home`}>
        {site.brand}
        <span>.</span>
      </Link>

      <button
        ref={menuBtnRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
      </button>

      <nav id="site-nav" className="site-nav" aria-label="Primary" onClick={() => setOpen(false)}>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} aria-current={link.href.endsWith(`#${active}`) ? "true" : undefined}>
            {link.label}
          </Link>
        ))}
        <a className="nav-extra nav-cv" href={site.cv} target="_blank" rel="noreferrer">
          CV <Download aria-hidden size={15} />
        </a>
      </nav>

      <a className="btn btn-secondary cv-link" href={site.cv} target="_blank" rel="noreferrer">
        CV <Download aria-hidden size={16} />
      </a>
      <Link className="btn btn-primary hire" href="/#contact" onClick={() => setOpen(false)}>
        Hire me <ArrowUpRight aria-hidden size={16} />
      </Link>
    </header>
  );
}
