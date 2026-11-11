/* ============================================================
   Single source of truth for all portfolio content.
   ============================================================ */

export const profile = {
  name: 'Tirth Patel',
  email: 't.patel76@vikes.csohio.edu',
  github: 'https://github.com/tirth6851',
  githubLabel: 'github.com/tirth6851',
  linkedin: 'https://www.linkedin.com/in/tirthm2093',
  linkedinLabel: 'linkedin.com/in/tirthm2093',
  location: 'Cleveland, Ohio, United States',
  resume: 'resume.pdf',
  photo: 'me-pic.jpeg',
}

export interface Stat {
  /** Numeric target the counter animates toward. */
  value: number
  /** Decimal places to render (for GPA). */
  decimals?: number
  suffix?: string
  prefix?: string
  label: string
}

/* Only the GPA is kept as a numeric stat (per CLAUDE.md). The Summer 2027
   target is stated in the hero copy, not as a counter. */
export const stats: Stat[] = [{ value: 3.52, decimals: 2, label: 'Cumulative GPA' }]

export type DemoStatus = 'Live' | 'In progress' | 'Repo only'

export interface Project {
  title: string
  /** Top projects get a full case study and a scene in the Systems stage. */
  featured: boolean
  /** Compact cards (Also built) only need title, purpose, links, status. */
  compact?: boolean
  status?: 'In progress'
  demoStatus: DemoStatus
  /** User-facing purpose, max 14 words. */
  purpose: string
  /** One engineering decision or tradeoff (featured projects only). */
  decision?: string
  /** Evidence-doc reference for `decision`. */
  decisionSource?: string
  /** Optional screenshot path; leave unset until a real capture exists. */
  screenshot?: string
  tags: string[]
  /** Max 2 bullets, each 25 words or fewer: purpose first, then the decision. */
  details: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    title: 'ComplexityLab',
    featured: true,
    demoStatus: 'Live', // project-evidence §5 L137
    // project-evidence §3 L80 (7 languages), L81 (8 classes)
    purpose: 'Paste code in seven languages and get its Big-O time complexity.',
    decision:
      'A deterministic heuristic engine backs the LLM, so analysis still works when Groq is down or returns bad JSON.',
    decisionSource: 'project-evidence §3 L86, L96',
    tags: ['Next.js', 'TypeScript', 'React', 'Supabase', 'Clerk', 'Groq', 'Vitest'],
    details: [
      // project-evidence §3 L80, L81
      'Paste TypeScript, JavaScript, Python, Java, Go, Rust, or C++ and get its Big-O class, from O(1) through O(n!).',
      // project-evidence §3 L86, L96
      'If the Groq model is unavailable or returns malformed JSON, a deterministic heuristic engine answers instead and says so.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://complexity-lab-eight.vercel.app/' },
      { label: 'View on GitHub', href: 'https://github.com/tirth6851/ComplexityLab' },
    ],
  },
  {
    title: 'AI Guardrail',
    featured: true,
    demoStatus: 'Repo only', // new-repos-evidence §2 L76 (no live URL)
    // new-repos-evidence §2 L82, L83
    purpose: 'Screens prompts before they reach an LLM, and checks its replies afterward.',
    decision:
      'Kept the TF-IDF and logistic regression classifier after a DistilBERT alternative regressed a protected test case.',
    decisionSource: 'new-repos-evidence §2 L84, L90',
    tags: ['Python', 'FastAPI', 'scikit-learn', 'Groq', 'pytest'],
    details: [
      // new-repos-evidence §2 L72 (train_classifier.py), L82, L83, L87. Groq is the protected downstream LLM, not the safety check.
      'Its own TF-IDF and logistic regression classifier screens each prompt before the protected Groq llama-3.3-70b model runs, then screens the reply.',
      // new-repos-evidence §2 L70 (fail-closed per code comments; exact return values not individually traced), L84, L90
      'Fails closed when the classifier errors. A DistilBERT classifier was evaluated and rejected because it regressed a protected test case.',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/tirth6851/AI_Guardrail' }],
  },
  {
    title: 'Java JWT Authentication Service',
    featured: true,
    status: 'In progress',
    demoStatus: 'In progress', // project-evidence §5 L139 (no demo URL)
    // project-evidence §2 L56, L66
    purpose: 'Sign up, log in, and stay signed in through a token-based REST API.',
    decision:
      'Wrong password and unknown email return the same 401, so the response text never reveals which emails exist. Timing equalization is not claimed.',
    decisionSource: 'project-evidence §2 L51, L68',
    tags: ['Java 17', 'Spring Boot', 'Spring Security', 'JJWT', 'JUnit 5', 'Mockito', 'Testcontainers', 'Flyway'],
    details: [
      // project-evidence §2 L56, L59, L66
      'Sign up, log in, refresh a session, and log out through a stateless JWT API; reuse of an old refresh token is detected.',
      // project-evidence §2 L51, L68 (timing equalization NOT verified; do not claim timing-safe)
      'A wrong password and an unknown email return the same 401 "Invalid credentials", so the response does not reveal registered emails.',
    ],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/tirth6851/auth-service-java' },
    ],
  },
  {
    title: 'Blackbox Council',
    featured: true,
    status: 'In progress',
    demoStatus: 'Repo only', // new-repos-evidence §1 L33 (not deployed)
    // new-repos-evidence §1 L44, L48
    purpose: "Checks an AI agent's proposed action before it runs, with a human approval step.",
    decision: 'Deterministic policy code, not model output, sets the enforced outcome.',
    decisionSource: 'new-repos-evidence §1 L29',
    tags: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'Next.js', 'TypeScript', 'Playwright', 'pytest'],
    details: [
      // new-repos-evidence §1 L29, L44, L49
      "A deterministic policy engine, not the model, decides: deletion is blocked; a simulated archive needs human approval bound to the exact action's hash.",
      // new-repos-evidence §1 L9, L32, L33, L53, L55
      'A two-day hackathon build running in mock mode; the live model integration is implemented but unverified, and it is not deployed.',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/tirth6851/blackbox-council' }],
  },
  {
    title: 'WatchNextAI',
    featured: true,
    demoStatus: 'Live', // project-evidence §5 L136
    // project-evidence §1 L15, L35, L36
    purpose: 'Search movies, TV, and anime at once and get picks from your watch history.',
    decision: 'A Jikan outage degrades to an empty anime list instead of failing the whole search.',
    decisionSource: 'project-evidence §1 L36',
    tags: ['Python', 'Flask', 'Supabase', 'PostgreSQL', 'Vercel', 'Groq', 'TMDB API', 'Jikan API'],
    details: [
      // project-evidence §1 L15, L16 (weights re-verified, kept in the explainer), L35
      'One search covers TMDB movies, TMDB TV, and Jikan anime in parallel; recommendations are seeded from titles you have watched.',
      // project-evidence §1 L36
      'If Jikan fails, the anime results come back empty instead of breaking the whole search.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://watchnextai-orpin.vercel.app/' },
      { label: 'View on GitHub', href: 'https://github.com/tirth6851/watchnextai' },
    ],
  },
  {
    title: 'SponsorScout AI',
    featured: false,
    compact: true,
    demoStatus: 'Live', // project-evidence §5 L138
    // project-evidence §4 L108-L112
    purpose: 'Visa-aware job matching that ranks roles by authorization and sponsorship fit.',
    tags: ['Next.js', 'TypeScript', 'React', 'Supabase', 'Groq', 'Framer Motion'],
    details: ['Visa-aware job matching that ranks roles by authorization and sponsorship fit.'],
    links: [
      { label: 'Live Demo', href: 'https://sponsorscout-ai.vercel.app/' },
      { label: 'View on GitHub', href: 'https://github.com/tirth6851/sponsorscout-ai' },
    ],
  },
  {
    title: 'MarkItDown Web',
    featured: false,
    compact: true,
    demoStatus: 'Live', // new-repos-evidence §3 L105
    // new-repos-evidence §3 L99
    purpose: 'Convert uploaded documents or pasted text and HTML into Markdown.',
    tags: ['Python', 'Flask', 'MarkItDown', 'Pillow', 'Tailwind CSS', 'Vercel'],
    details: ['Convert uploaded documents or pasted text and HTML into Markdown.'],
    links: [
      { label: 'Live Demo', href: 'https://markitdown-web-rho.vercel.app/' },
      { label: 'View on GitHub', href: 'https://github.com/tirth6851/markitdown-web' },
    ],
  },
]

export interface Experience {
  role: string
  company: string
  date: string
  bullets: string[]
}

export const experiences: Experience[] = [
  {
    role: 'STEM Peer Teacher — Precalculus I (MTH 167)',
    company: 'Cleveland State University',
    date: 'August 2025 – Present',
    bullets: [
      // owner-confirmed, not in evidence docs
      'Selected to support Precalculus I, working with approximately 30 students per session.',
      'Notice where students get stuck and change the practice problems to match.',
      'Break algebra, trigonometry, and function problems into clear, step-by-step methods.',
      'Keep weekly notes on what each session covered and how students responded.',
    ],
  },
  {
    role: 'Operations Assistant',
    company: 'CENTERS Recreation Center, Cleveland State University',
    date: 'January 2026 – Present',
    bullets: [
      // owner-confirmed, not in evidence docs
      'Help run the recreation center for 100+ members per shift, including safety rules and injury response.',
      'Staff the front desk and answer member questions during busy hours.',
      'Handle daily admin tasks with the operations supervisors.',
    ],
  },
]

export interface Skill {
  name: string
  /** Primary = use in every project · Familiar = know and have used · Learning = currently building */
  tier: 'Primary' | 'Familiar' | 'Learning'
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', tier: 'Primary' },
      { name: 'Java', tier: 'Primary' },
      { name: 'TypeScript', tier: 'Primary' },
      { name: 'JavaScript', tier: 'Familiar' },
      { name: 'SQL', tier: 'Familiar' },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'Flask', tier: 'Primary' },
      { name: 'Spring Boot', tier: 'Familiar' },
      { name: 'Next.js', tier: 'Familiar' },
      { name: 'React', tier: 'Familiar' },
      { name: 'Tailwind CSS', tier: 'Familiar' },
      { name: 'Framer Motion', tier: 'Familiar' },
    ],
  },
  {
    title: 'Databases & Cloud',
    skills: [
      { name: 'PostgreSQL', tier: 'Primary' },
      { name: 'Supabase', tier: 'Familiar' },
      { name: 'Vercel', tier: 'Familiar' },
    ],
  },
  {
    title: 'Testing & Tools',
    skills: [
      { name: 'Git', tier: 'Primary' },
      { name: 'GitHub', tier: 'Primary' },
      { name: 'JUnit 5', tier: 'Familiar' },
      { name: 'Mockito', tier: 'Familiar' },
      { name: 'Vitest', tier: 'Familiar' },
      { name: 'Testing Library', tier: 'Familiar' },
      { name: 'pytest', tier: 'Familiar' },
    ],
  },
  {
    title: 'APIs & Services',
    skills: [
      { name: 'Groq API', tier: 'Familiar' },
      { name: 'Clerk', tier: 'Familiar' },
      { name: 'TMDB API', tier: 'Familiar' },
      { name: 'Jikan API', tier: 'Familiar' },
    ],
  },
]

export const navItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]
