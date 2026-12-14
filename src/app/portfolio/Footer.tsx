import { ArrowUp } from "lucide-react";
import { site } from "../content/portfolioContent";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {site.brand}
        <span>.</span> &copy; {new Date().getFullYear()} {site.name}
      </p>
      <nav aria-label="Elsewhere">
        <a href={`mailto:${site.email}`}>Email</a>
        <a href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={site.blog} target="_blank" rel="noreferrer">
          Blog
        </a>
        <a href="#top" className="to-top">
          Back to top <ArrowUp aria-hidden size={14} />
        </a>
      </nav>
    </footer>
  );
}
