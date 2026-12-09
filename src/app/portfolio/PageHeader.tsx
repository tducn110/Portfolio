export function PageHeader({ eyebrow, title, level: H = "h2" }: { eyebrow: string; title: string; level?: "h1" | "h2" }) {
  return (
    <header className="page-head">
      <p className="eyebrow">
        <i aria-hidden="true" />
        {eyebrow}
      </p>
      <H className="page-title">{title}</H>
    </header>
  );
}
