import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../content/portfolioContent";
import { ButtonArrow, scrollToTarget } from "./shared";

export function Nav() {
  const [open, setOpen] = useState(false);

  const go = (href: string) => {
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <header
      className="site-header"
      data-component="Nav"
      data-file="src/app/portfolio/Nav.tsx"
    >
      <nav className="nav-shell" aria-label="Primary navigation">
        <button type="button" className="brand-mark" onClick={() => go("#hero")}>
          <span className="brand-symbol">NTD</span>
          <span>Nguyen Tam Duc</span>
        </button>

        <div className="nav-links" aria-label="Page sections">
          {navLinks.map((link) => (
            <button key={link.href} type="button" onClick={() => go(link.href)}>
              {link.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="button button-filled"
            onClick={() => go("#contact")}
          >
            Work With Me
            <ButtonArrow />
          </button>
        </div>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? (
            <X aria-hidden size={20} strokeWidth={1.7} />
          ) : (
            <Menu aria-hidden size={20} strokeWidth={1.7} />
          )}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <button key={link.href} type="button" onClick={() => go(link.href)}>
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
