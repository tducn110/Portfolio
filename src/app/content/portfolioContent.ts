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
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  badge: "Software Engineer Intern · AI / Full-stack",
  title: ["Make things", "work"],
  body: "Third-year CSE student in Da Nang, seeking an AI or Software Engineering internship.",
  primary: { label: "View selected work", href: "#work" },
  secondary: { label: "See all works", href: "/work" },
} as const;

// Proof points taken from the CV (cv/latex/cv.tex), each tied to one project. Owner must confirm before publishing.
export const stats = [
  { icon: "teams", value: "2", label: "full-stack teams I led to deployed products" },
  { icon: "services", value: "6", label: "services split from the CineVerse monolith" },
  { icon: "speed", value: "17×", label: "faster Rust than TypeScript on the same Caro AI search" },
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
    { label: "Frameworks", items: ["React", "Next.js", "Node.js", "Express", "Hono", "FastAPI", "Tailwind CSS", "PixiJS", "Three.js"] },
    { label: "Data, AI and tools", items: ["PostgreSQL", "MySQL", "Supabase", "PyTorch", "Gemini API", "Docker", "Git/GitHub", "Vercel"] },
  ],
} as const;

export const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "github.com/tducn110", href: site.github },
  { label: "Blog", value: "tducn.vercel.app", href: site.blog },
  { label: "CV", value: "Download PDF", href: site.cv },
  { label: "Location", value: site.location },
] as { label: string; value: string; href?: string }[];
