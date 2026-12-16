// Every work, in one place. Add a line here and it shows up on /work.
// Sources: cv/latex/cv.tex, GitHub (tducn110, tducn011), Vercel dashboard, Google Doc work log (2026-12-08).
// Only public repositories get a `source` link; private ones are marked `private`.

export type Category = "fullstack" | "ai" | "game" | "tool";

export type Work = {
  name: string;
  type: string;
  category: Category;
  period?: string;
  role?: string;
  stack?: string[];
  live?: string;
  liveLabel?: string;
  source?: string;
  private?: boolean;
  featured?: boolean;
  // One line each, every claim traceable to a repo, report or git history (see ROADMAP.md).
  case?: { question?: string; owned: string; decision: string; result: string; limit: string };
  links?: { label: string; href: string }[];
};

export const categories: { id: Category; label: string }[] = [
  { id: "fullstack", label: "Full-stack" },
  { id: "ai", label: "AI & Research" },
  { id: "game", label: "Games" },
  { id: "tool", label: "Web & Tools" },
];

const gh = (repo: string) => `https://github.com/${repo}`;
const me = (repo: string) => gh(`tducn110/${repo}`);

export const works: Work[] = [
  // Full-stack
  {
    name: "Expiry",
    type: "Food inventory and expiry tracking",
    category: "fullstack",
    period: "Oct 2026 – Present",
    role: "Team Leader",
    stack: ["React", "Node.js", "MySQL", "FastAPI", "Docker"],
    live: "https://expiryapp.vercel.app",
    source: gh("tducn011/expiry"),
    case: {
      question: "What if the scanner reads the wrong date?",
      owned: "Team leader. Web app, auth and session recovery, shopping list to inventory, CI",
      decision: "Shopping import is atomic: bought items reach inventory in one step or not at all",
      result: "Users photograph a package instead of typing its expiry date: YOLO and CTC OCR, Tesseract fallback, GS1 barcodes",
      limit: "OCR text is only a suggestion; the user confirms before saving",
    },
    featured: true,
  },
  {
    name: "CineVerse",
    type: "Movie streaming platform",
    category: "fullstack",
    period: "Oct 2026 – Present",
    role: "Backend Developer, team of 4",
    stack: ["Rust", "Node.js", "PostgreSQL", "Docker"],
    source: me("ARCHITECT-CHECK"),
    links: [{ label: "Service tree", href: "https://github.com/tducn110/ARCHITECT-CHECK/tree/v2-microservices-arch/services" }],
    case: {
      question: "What has to happen before a viewer gets access?",
      owned: "Backend security fixes and deploy routing; reviewed and merged the team's fix PRs",
      decision: "Payment webhook fails closed: timestamped HMAC, constant-time key check, atomic order update",
      result: "7 security fixes in one pass: webhook, entitlement IDOR, JWT secret, session revocation, proxy traversal, search ReDoS, stream-link leak",
      limit: "Team of 4: onboarding, VIP pricing and the first payment flow were teammates' work",
    },
    featured: true,
  },
  {
    name: "Finance Tracker V3",
    type: "Budget-first personal finance app",
    category: "fullstack",
    period: "Apr – May 2026",
    role: "Team Lead, backend and database",
    stack: ["Next.js", "Hono", "PostgreSQL", "Drizzle"],
    live: "https://finance-for-me-local.vercel.app",
    liveLabel: "App (sign-in required)",
    source: me("Tracker_yourMoney"),
    case: {
      question: "How little should it take to log an expense?",
      owned: "Team lead (3 people): monorepo, backend and 14-table PostgreSQL schema",
      decision: "Start with the budget: connect each transaction to its wallet and category rather than a standalone spending log",
      result: "Quick entry uses Gemini to turn a phrase like \"Breakfast 35k\" into a categorized expense",
      limit: "Deployed app requires sign-in; the project report is public in the source repository",
    },
    featured: true,
  },
  {
    name: "Unsaid Words, Shared Hearts",
    type: "Anonymous letter-sharing site",
    category: "fullstack",
    period: "May – Jun 2026",
    role: "Freelance web developer",
    stack: ["React", "Supabase"],
    live: "https://vnukunsaidwords.vercel.app",
    private: true,
    case: {
      question: "How do you make an anonymous wall feel safe?",
      owned: "Freelance web developer: writing flow, public wall, Supabase data layer and moderation dashboard",
      decision: "Separate submission from publication so a moderator reviews letters and replies before they appear on the wall",
      result: "Deployed for a university event: visitors submit anonymously, read approved letters and offer a reply",
      limit: "Public wall is live; the source repository is private",
    },
    featured: true,
  },
  {
    name: "AgentMesh",
    type: "Multi-agent orchestration with role checks",
    category: "fullstack",
    period: "Nov 2026",
    role: "Project Lead",
    stack: ["Python"],
    source: me("AgetnM"),
  },
  {
    name: "Driving Quiz 600",
    type: "Driving licence practice, 600 questions",
    category: "fullstack",
    period: "Sep – Oct 2026",
    live: "https://driving-quiz-600.vercel.app",
    source: me("laixe"),
  },
  {
    name: "PingBall",
    type: "Student tournament landing page",
    category: "fullstack",
    period: "May 2026",
    live: "https://pingball.vercel.app",
    source: me("PingBall-landingpage"),
  },

  // AI & Research
  {
    name: "ECDR",
    type: "Certified decision reuse for Edge AI",
    category: "ai",
    period: "Oct 2026 – Present",
    role: "Independent research",
    stack: ["Python", "PyTorch", "LaTeX"],
    source: me("ecdr-sensor-inference"),
    links: [
      { label: "Research PDF", href: "https://github.com/tducn110/ecdr-sensor-inference/blob/main/FINAL.pdf" },
      { label: "Blog (VI)", href: "https://tducn.vercel.app/posts/nghich-ly-thuc-nghiem-ecdr-pha-vo-buoc-truot" },
    ],
    case: {
      question: "Can doing less work make a model slower?",
      owned: "I registered 17 methods and evaluated the 15 executable ones on 5,053 test windows. I wrote the 59-page report and 376 tests.",
      decision: "Fail closed: skip inference only when the decision is certified unchanged",
      result: "Exact feature reuse cut MACs by 32% yet ran 5.6x slower on CPU (0.34 to 1.93 ms per query)",
      limit: "Negative result; a real streaming speedup is not established",
    },
    featured: true,
  },
  {
    name: "Caro AI",
    type: "Heuristic search and reinforcement learning",
    category: "ai",
    period: "Aug – Nov 2026",
    role: "Solo project",
    stack: ["Rust", "WebAssembly", "TypeScript", "PyTorch"],
    live: "https://carogame-five.vercel.app",
    source: me("basicproject"),
    links: [
      { label: "Report", href: "https://github.com/tducn110/basicproject/blob/main/BENCHMARK_RUST_VS_TYPESCRIPT.md" },
      { label: "Raw data", href: "https://github.com/tducn110/basicproject/blob/main/benchmark/results/benchmark_data.json" },
    ],
    case: {
      question: "How much faster is the same search in Rust?",
      owned: "Solo project: rules, search engine, benchmark, MCTS and self-play pipeline",
      decision: "Same alpha-beta in both languages, so the speed gap is the runtime, not the algorithm",
      result: "Depth 4: 496,790 nodes in both; Rust 280 ms vs TypeScript 4,729 ms (16.9x)",
      limit: "One midgame position, native Rust only; no browser WASM benchmark, no bot tournament yet",
    },
    featured: true,
  },

  // Games
  { name: "Peanut Tribe", type: "Tap-speed game", category: "game", period: "Jun – Sep 2026", live: "https://clicking-fast.vercel.app", source: me("ClickingFast") },
  { name: "Peanut Tribe 2048", type: "Merge puzzle", category: "game", period: "Jun – Sep 2026", live: "https://peanut-2048-game.vercel.app", source: me("2048888") },
  { name: "Chém Lạc Vùng Cao", type: "Slicing game", category: "game", period: "Jun – Sep 2026", live: "https://fruit-slashing.vercel.app", source: me("fruit-slashing") },
  { name: "Block Blast", type: "Block puzzle", category: "game", period: "Jun – Jul 2026", live: "https://blockblast-puce.vercel.app", source: me("blockblast") },
  { name: "Pikachu Match", type: "Matching puzzle", category: "game", period: "Jun – Sep 2026", live: "https://08pikachu.vercel.app", source: me("pikachu") },
  { name: "Bắt Cá Ao Làng", type: "Fishing game", category: "game", period: "Jun – Sep 2026", live: "https://10cauca.vercel.app", source: me("cauca") },
  { name: "Xếp Lớp", type: "Stacking puzzle", category: "game", period: "Jun – Sep 2026", live: "https://gamexeplop.vercel.app", source: me("gamexeplop") },
  { name: "Pinata", type: "Casual game", category: "game", period: "Jun 2026", source: me("pinata") },
  { name: "Cô Ba Chạy Chợ", type: "Endless runner", category: "game", period: "Jun 2026", source: me("subway-surfers") },
  { name: "Oneline", type: "Line puzzle", category: "game", period: "Jun – Sep 2026", live: "https://12oneline.vercel.app", source: me("Oneline") },
  { name: "Tribe Out", type: "Escape puzzle", category: "game", period: "Jul 2026", source: me("11_Escape") },
  { name: "Incremental Dice", type: "Idle dice game", category: "game", period: "Aug – Sep 2026", live: "https://13dice.vercel.app", source: me("dice") },
  { name: "Shikaku Puzzle", type: "Logic puzzle", category: "game", period: "Aug – Sep 2026", live: "https://14test-ashy.vercel.app", source: me("Shizuka3d") },
  { name: "Bubble Shooter", type: "Arcade game", category: "game", period: "Aug – Sep 2026", live: "https://12shoot.vercel.app", source: me("bubleshot") },
  { name: "Bầu Cua Isometric", type: "Isometric dice game", category: "game", period: "Aug 2026", private: true },
  { name: "Caro Gomoku", type: "Board game", category: "game", period: "Aug – Sep 2026", live: "https://10caro.vercel.app", source: me("caro") },
  { name: "Flappy Bird", type: "Arcade game", category: "game", period: "Sep 2026", live: "https://14bird.vercel.app", source: me("flappybird") },
  { name: "2048 Merge 5x8", type: "Merge puzzle", category: "game", period: "Sep 2026", live: "https://2048merge.vercel.app", source: me("2048merge") },
  { name: "Bầu Cua Tôm Cá Tết", type: "Dice game", category: "game", period: "Oct 2026", live: "https://bau-cua-tom-ca-tet.vercel.app", source: me("bau-cua-tom-ca-tet") },
  { name: "First Game", type: "Unity prototype", category: "game", period: "May 2026", source: me("first-game") },
  { name: "Card Game Experiment", type: "Card game prototype", category: "game", period: "Jun 2026", live: "https://genshin-impact-eight.vercel.app", source: me("FAKEGAME") },

  // Web & Tools
  {
    name: "Blog",
    type: "Research and engineering blog",
    category: "tool",
    period: "Nov 2026 –",
    stack: ["Astro", "KaTeX", "Mermaid"],
    live: "https://tducn.vercel.app",
    source: me("blog"),
  },
  {
    name: "Portfolio",
    type: "This site",
    category: "tool",
    period: "Jun – Dec 2026",
    stack: ["React", "Vite", "Tailwind"],
    live: "https://nguyentamduc.vercel.app",
    source: me("Portfolio"),
  },
  {
    name: "TFT Overlay",
    type: "Vietnamese TFT overlay with local OCR, in progress",
    category: "tool",
    period: "Dec 2026 –",
    stack: ["Rust", "Tauri"],
    private: true,
  },
  {
    name: "expiry-ctl",
    type: "Terminal UI for testing the Expiry API",
    category: "tool",
    period: "Oct – Dec 2026",
    stack: ["Rust"],
    source: gh("tducn011/testAPI"),
  },
  {
    name: "Font of Intent",
    type: "Typography demo built from a Figma Community file",
    category: "tool",
    period: "Jun 2026",
    live: "https://font-of-intent.vercel.app",
    source: me("dictionary-"),
  },
  {
    name: "TrustMeBro",
    type: "Planning workflow for Claude Code",
    category: "tool",
    role: "Contributor",
    source: gh("TonyLikeDev/TrustMeBro"),
  },
];

const featuredNames = ["Expiry", "Caro AI", "ECDR", "CineVerse", "Finance Tracker V3", "Unsaid Words, Shared Hearts"] as const;
export const featured = featuredNames.map((name) => works.find((w) => w.name === name)!);

export const posters = {
  Expiry: "scan",
  "Caro AI": "board",
  ECDR: "signal",
  CineVerse: "cinema",
  "Finance Tracker V3": "receipt",
  "Unsaid Words, Shared Hearts": "mail",
} as const;
