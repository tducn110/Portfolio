import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, X } from "lucide-react";
import { pages, site } from "../content/portfolioContent";

function Email({ linked }: { linked?: boolean }) {
  const email = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Copied");
    } catch {
      if (email.current) window.getSelection()?.selectAllChildren(email.current);
      setStatus("Copy the email manually.");
    }
  }

  const address = <span ref={email}>{site.email}</span>;
  return (
    <div className="email">
      {linked ? <a href={`mailto:${site.email}`}>{address}</a> : address}
      <button type="button" className="copy" onClick={copyEmail} aria-label="Copy email" title="Copy email">
        {status === "Copied" ? <Check aria-hidden size={18} /> : <Copy aria-hidden size={18} />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}

export function HireDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="hire-dialog"
      aria-labelledby="hire-name"
      aria-describedby="hire-availability"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="hire-intro">
        <button type="button" className="hire-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X aria-hidden size={20} />
        </button>
        <p className="contact-eyebrow">{site.location}</p>
        <h2 id="hire-name">{site.name}<span>.</span></h2>
        <p id="hire-availability">{pages.contact.title}</p>
      </div>
      <div className="hire-body">
        <div className="hire-actions">
          <a className="btn btn-primary" href={`mailto:${site.email}?subject=Internship%20opportunity`}>
            Email me <ArrowUpRight aria-hidden size={16} />
          </a>
          <a className="btn btn-secondary" href={site.cv} download>
            Download CV <Download aria-hidden size={16} />
          </a>
        </div>
        <Email />
      </div>
    </dialog>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="page-contact" aria-label="Contact">
      <p className="contact-eyebrow">Hiring an intern or planning your own portfolio?</p>
      <h2 className="contact-title">
        Let&rsquo;s talk<span>.</span>
      </h2>
      <div className="contact-links">
        <Email linked />
        <div className="socials">
          <a href={site.cv} download>
            CV <Download aria-hidden size={16} />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight aria-hidden size={16} />
          </a>
          <a href={site.blog} target="_blank" rel="noreferrer">
            Blog <ArrowUpRight aria-hidden size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
