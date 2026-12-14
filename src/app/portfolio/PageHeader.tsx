export function PageHeader({ eyebrow, title, level: H = "h2" }: { eyebrow: string; title: string; level?: "h1" | "h2" }) {
  return (
    <header className="page-head">
      <H className="page-title">
        <i aria-hidden="true" />
        {eyebrow}
      </H>
      <p className="page-sub">{title}</p>
    </header>
  );
}
