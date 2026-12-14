export type NavLink = {
  label: string;
  href: string;
};

export const site = {
  brand: "tducn",
  name: "Nguyen Tam Duc",
  email: "n.tduc011006dn@gmail.com",
  github: "https://github.com/tducn110",
  blog: "https://tducn.vercel.app",
  location: "Da Nang, Vietnam",
  cv: "/Nguyen_Tam_Duc_CV.pdf", // built from cv/latex/cv.tex by `npm run cv`
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  badgeRoles: ["AI", "Full-stack", "Software Engineer", "tducn"] as const,
  title: ["Nguyen", "Tam Duc"],
  role: "Software Engineer",
  focus: "Full-stack & AI",
  pitch: "I turn rough ideas into products people can use.",
  body: "Full-stack · Claude · Codex · Antigravity",
  primary: { label: "Selected work", href: "#work" },
  secondary: { label: "All projects", href: "/work" },
} as const;

// Project first, number as a footnote. Not a KPI strip.
export const stats = [
  {
    work: "Expiry",
    href: "#expiry",
    note: "A shopper confirms the date before it is saved.",
    extra: "I led the three-person team and built the web app.",
  },
  {
    work: "CineVerse",
    href: "#cineverse",
    note: "A Node monolith became six services.",
    extra: "I built the Rust payment service and worked on deployment routing.",
  },
  {
    work: "Caro AI",
    href: "#caro",
    note: "Same alpha-beta search, 496,790 nodes each.",
    extra: "16.9× in native Rust vs TypeScript, one midgame position.",
  },
] as const;

export const pages = {
  home: { work: { eyebrow: "Selected work", title: "Projects I led, built and researched" } },
  work: { eyebrow: "Work", title: "Everything I have built" },
  process: { eyebrow: "Process", title: "How I work" },
  about: { eyebrow: "About", title: "Nguyen Tam Duc" },
  contact: { eyebrow: "Contact", title: "Open to AI and Software Engineering internships" },
} as const;

export type ProcessStep = {
  title: string;
  points: string[];
  proof: { work: string; text: string };
};

export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    points: ["Extract the core narrative", "Map the user journey", "Define technical constraints"],
    proof: { work: "Unsaid Words, Shared Hearts", text: "Anonymous letters, a public wall and a moderation dashboard." },
  },
  {
    title: "Shape",
    points: ["Data flow and schema design", "Component hierarchy", "API contracts"],
    proof: { work: "Expiry", text: "Designed the monorepo, OpenAPI contract and CI pipeline." },
  },
  {
    title: "Build",
    points: ["TypeScript and React implementation", "Full-stack integration", "Ship the first working version"],
    proof: { work: "Papagroup", text: "Kept PixiJS games smooth on mobile with sprite pooling and WebGL cleanup." },
  },
  {
    title: "Refactor",
    points: ["Trim unused code", "Performance and accessibility checks", "Document and deploy"],
    proof: { work: "CineVerse", text: "Split a monolith into six services behind a BFF proxy." },
  },
];

export const about = {
  bio: "I study computer science at VNUK in Da Nang. A tournament page, a letter wall and a game prototype got me started. Now I build full-stack apps and measure how AI systems perform in practice.",
  education: {
    school: "VNUK Institute for Research and Executive Education, University of Danang",
    degree: "BSc Computer Science & Engineering",
    period: "Expected 2028",
    facts: ["GPA 3.66 / 4.0", "Academic Merit Scholarship 2024–2025, 2025–2026", "IELTS 6.0"],
  },
  experience: [
    {
      org: "Papagroup Technology",
      role: "Game Developer Intern",
      period: "Jun – Oct 2026",
      points: [
        "Shipped 12 HTML5 games (puzzle, arcade, casual) with React, TypeScript, PixiJS and Three.js for mobile browsers.",
        "Integrated the Wink SDK: pause and focus lifecycle, locale sync, score and leaderboard requests.",
        "Fixed iOS Safari audio with the Web Audio API and re-encoded music to 32 kbps mono.",
        "Removed PixiJS frame drops and crashes with sprite pooling and WebGL cleanup.",
      ],
    },
    {
      org: "Unsaid Words, Shared Hearts",
      role: "Freelance Web Developer",
      period: "May – Jun 2026",
      points: ["Built and deployed an anonymous letter-sharing site with a moderation dashboard (React, Supabase)."],
    },
  ],
  skills: [
    { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL"] },
    { label: "Frameworks", items: ["React", "Next.js", "Node.js", "Express", "Hono", "FastAPI", "PixiJS"] },
    { label: "Data, AI and tools", items: ["PostgreSQL", "MySQL", "Supabase", "PyTorch", "Gemini API", "Docker", "Git/GitHub", "Vercel"] },
  ],
} as const;

export const writing = [
  { title: "Auditing a machine learning pipeline", lang: "VI", href: "https://tducn.vercel.app/posts/phan-tich-toan-dien-dry-bean-classification-ml-audit" },
  { title: "When sensor inference reuse costs more", lang: "VI", href: "https://tducn.vercel.app/posts/nghich-ly-thuc-nghiem-ecdr-pha-vo-buoc-truot" },
  { title: "Writing for myself first", lang: "VI", href: "https://tducn.vercel.app/posts/writing-for-oneself" },
] as const;

export const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "CV", value: "Download CV (PDF)", href: site.cv },
  { label: "GitHub", value: "github.com/tducn110", href: site.github },
  { label: "Blog", value: "tducn.vercel.app", href: site.blog },
  { label: "Location", value: site.location },
] as { label: string; value: string; href?: string }[];
