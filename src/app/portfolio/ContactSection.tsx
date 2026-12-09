import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { contactLinks, pages } from "../content/portfolioContent";

export function ContactSection() {
  return (
    <section id="contact" className="page page-section page-contact" aria-label={pages.contact.eyebrow}>
      <PageHeader {...pages.contact} />
      <dl className="contact-list">
        {contactLinks.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd>
              {c.href ? (
                <a href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
                  {c.value} <ArrowUpRight aria-hidden size={20} />
                </a>
              ) : (
                c.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
