// tmb-sync: shared between web & phone lanes (.tmb/board.md)
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, Pause, Play, X } from "lucide-react";
import { navLinks, site } from "../content/portfolioContent";
import { Link, usePath } from "../router";
import { HireDialog } from "./ContactSection";
import { usePhone } from "./usePhone";

const ids = navLinks.map((l) => l.href.split("#")[1]).filter((id): id is string => Boolean(id));
const keepClear = [
  ".hero-copy, .hero-meta, .stats, .marquee, .work-head, .card-body, .all-row",
  ".sticker, .scope, .ticket, .slip, .letter",
  ".process-inner, #about > *, #contact, .site-footer",
  ".page-head, .work-search, .filters, .work-status, .work-group h2, .work-row > *",
].join(", ");

function roomForHire(hire: Element) {
  const pill = hire.getBoundingClientRect();
  for (const el of document.querySelectorAll(keepClear)) {
    const box = el.getBoundingClientRect();
    if (box.right > pill.left - 8 && box.top < pill.bottom + 8 && box.bottom > pill.top - 8) return false;
  }
  return true;
}

export function SiteHeader() {
  const path = usePath();
  const phone = usePhone();
  const onHome = path !== "/work";
  const [section, setSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hireVisible, setHireVisible] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [open, setOpen] = useState(false); // phone menu; the button is hidden by CSS above 1099px
  const [playing, setPlaying] = useState(() => !document.documentElement.classList.contains("still"));
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  function toggleMotion() {
    document.documentElement.classList.toggle("still", playing);
    setPlaying(!playing);
    setOpen(false);
  }

  useEffect(() => {
    setOpen(false);
    const hire = headerRef.current!.querySelector(".hire")!;
    let hireTimer: number;
    let hireRevision = 0;
    const scheduleHire = () => {
      const revision = ++hireRevision;
      window.clearTimeout(hireTimer);
      setHireVisible(false);
      if (scrollY <= 120) return;
      hireTimer = window.setTimeout(async () => {
        // Reveals can still move a card into the gap after a flick has stopped.
        const reveals = document.getAnimations().filter((a) => a instanceof CSSAnimation && a.animationName === "rise");
        await Promise.allSettled(reveals.map((a) => a.finished));
        if (revision === hireRevision) setHireVisible(roomForHire(hire));
      }, 200);
    };
    const spy = () => {
      setScrolled(scrollY > 8);
      if (phone) scheduleHire();
      const max = document.documentElement.scrollHeight - innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      if (!onHome) return;
      const line = innerHeight / 3;
      const current = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      // On tall screens the last section never reaches the spy line.
      setSection(max > 0 && scrollY >= max - 1 ? "contact" : current[current.length - 1] ?? null);
    };
    spy();
    const observer = new ResizeObserver(spy);
    document.querySelectorAll(".home-frame, main").forEach((el) => observer.observe(el));
    addEventListener("scroll", spy, { passive: true });
    addEventListener("resize", spy);
    return () => {
      hireRevision++;
      window.clearTimeout(hireTimer);
      observer.disconnect();
      removeEventListener("scroll", spy);
      removeEventListener("resize", spy);
    };
  }, [onHome, phone]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtnRef.current?.focus();
    };
    const outside = (e: Event) => {
      const header = headerRef.current;
      if (header && (e.target === header || !header.contains(e.target as Node))) setOpen(false);
    };
    addEventListener("keydown", esc);
    // Keep the backdrop through pointerup, or a phone tap can open the link underneath.
    document.addEventListener("click", outside, true);
    document.addEventListener("focusin", outside);
    return () => {
      removeEventListener("keydown", esc);
      document.removeEventListener("click", outside, true);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const active = onHome ? (section ?? "home") : "work"; // the full catalogue belongs to Work
  const hideMobileHire = !hireVisible || open || (onHome && active === "contact");

  function closeHire() {
    setHireOpen(false);
    // A breakpoint change can hide the opener before the browser restores focus.
    const focused = document.activeElement;
    if (focused === document.body || focused?.closest(".hire-dialog")) {
      const target = phone ? menuBtnRef.current : headerRef.current?.querySelector<HTMLButtonElement>(".hire");
      target?.focus({ preventScroll: true });
    }
  }

  const hireButton = (className: string) => (
    <button
      type="button"
      className={`btn btn-primary ${className}`}
      aria-haspopup="dialog"
      onClick={(event) => {
        // The menu item unmounts, so return focus to its toggle when the dialog closes.
        (open ? menuBtnRef.current : event.currentTarget)?.focus({ preventScroll: true });
        setOpen(false);
        setHireOpen(true);
      }}
    >
      Hire me <ArrowUpRight aria-hidden size={16} />
    </button>
  );

  return (
    <header
      ref={headerRef}
      className={scrolled ? "site-header scrolled" : "site-header"}
      data-open={open || undefined}
      data-section={active}
      data-hire-hidden={hideMobileHire || undefined}
    >
      <Link className="brand" href="/" aria-label={`${site.brand}, home`} onClick={() => setOpen(false)}>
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
        <div className="nav-extra">
          {phone && open && hireButton("nav-hire")}
          <a className="btn btn-secondary nav-cv" href={site.cv} download>
            CV <Download aria-hidden size={15} />
          </a>
        </div>
        {navLinks.map((link) => {
          const isCurrent = link.href === "/" ? active === "home" : link.href.endsWith(`#${active}`);
          return (
            <Link key={link.href} href={link.href} data-label={link.label} aria-current={isCurrent ? "true" : undefined}>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        className="motion"
        aria-label="Animations"
        aria-pressed={playing}
        title={playing ? "Turn off animations" : "Turn on animations"}
        onClick={toggleMotion}
      >
        {playing ? <Pause aria-hidden size={17} /> : <Play aria-hidden size={17} />}
      </button>
      <a className="btn btn-secondary cv-link" href={site.cv} download>
        CV <Download aria-hidden size={16} />
      </a>
      {hireButton("hire")}
      {hireOpen && <HireDialog onClose={closeHire} />}
      <span ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
