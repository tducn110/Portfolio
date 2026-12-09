import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, site } from "../content/portfolioContent";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={`${site.brand}, home`}>
        {site.brand}
        <span>.</span>
      </a>

      <nav id="primary-nav" className="site-nav" data-open={open} aria-label="Primary">
        {navLinks.map((link, i) =>
          link.ready ? (
            <a
              key={link.label}
              href={link.href}
              aria-current={i === 0 ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ) : (
            <span key={link.label} aria-disabled="true" title="Coming soon">
              {link.label}
            </span>
          )
        )}
      </nav>

      <a className="btn btn-primary hire" href={`mailto:${site.email}`}>
        Hire me <ArrowUpRight aria-hidden size={16} />
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
      </button>
    </header>
  );
}
