/* ============================================================
   System graphs for the signature 3D scene and its DOM fallback.
   Every fact here is backed by docs/project-evidence.md
   (verified against repo HEADs on 2026-10-06), with later
   additions in docs/new-repos-evidence.md §6 (2026-12-16).
   Layout units are abstract: x = request flow (left→right),
   y = vertical offset, z = depth layer.
   ============================================================ */

import type { IconName } from './icons'

export type NodeKind = 'client' | 'api' | 'service' | 'worker' | 'store' | 'external' | 'security'

export interface ArchNode {
  id: string
  label: string
  kind: NodeKind
  icon: IconName
  detail: string
  position: [number, number, number]
}

export interface ArchEdge {
  from: string
  to: string
  label?: string
  /** Path taken only when the primary path fails. */
  fallback?: boolean
}

export interface ArchGraph {
  id: string
  project: string
  summary: string
  nodes: ArchNode[]
  edges: ArchEdge[]
}

export const architectures: ArchGraph[] = [
  {
    id: 'complexitylab',
    project: 'ComplexityLab',
    summary: 'An LLM answers first; a deterministic engine takes over when it cannot.',
    nodes: [
      { id: 'editor', label: 'Monaco editor', kind: 'client', icon: 'code', detail: 'Code input for 7 languages with 35 built-in templates (5 per language).', position: [-4.6, 0.8, 0] },
      { id: 'clerk', label: 'Clerk', kind: 'security', icon: 'clerk', detail: 'Google OAuth only; middleware protects the signed-in routes.', position: [-2.6, 2.0, -1] },
      { id: 'route', label: 'POST /api/analyze', kind: 'api', icon: 'nextjs', detail: 'Checks auth, validates input, applies a per-user rate limit, then calls the analysis provider.', position: [-2.2, -0.6, 0.2] },
      { id: 'groq', label: 'Groq LLM', kind: 'external', icon: 'groq', detail: 'Temperature 0 with structured JSON output.', position: [0.2, 1.5, 0.6] },
      { id: 'heuristic', label: 'Heuristic engine', kind: 'service', icon: 'cpu', detail: 'Deterministic fallback on a missing key, bad JSON, or error: loop nesting, recursion branching, memoization.', position: [0.2, -1.7, 0] },
      { id: 'classes', label: 'Complexity class', kind: 'service', icon: 'curve', detail: 'Classifies into 8 classes, from O(1) through O(n!).', position: [2.5, 0, 0] },
      { id: 'db', label: 'Supabase', kind: 'store', icon: 'supabase', detail: 'PostgreSQL with RLS enabled on 9 tables; JSONB analysis results and saved snippets.', position: [4.6, -1.0, -0.4] },
    ],
    edges: [
      { from: 'editor', to: 'route' },
      { from: 'route', to: 'clerk', label: 'auth' },
      { from: 'route', to: 'groq', label: 'primary' },
      { from: 'route', to: 'heuristic', label: 'on failure', fallback: true },
      { from: 'groq', to: 'classes' },
      { from: 'heuristic', to: 'classes', fallback: true },
      { from: 'classes', to: 'db', label: 'save' },
    ],
  },
  {
    id: 'ai-guardrail',
    project: 'AI Guardrail',
    summary: 'Input is normalized and screened in layers before the model runs, then its output is checked and redacted.',
    nodes: [
      { id: 'client', label: 'CLI / API client', kind: 'client', icon: 'terminal', detail: 'Two entry points: a CLI (with a no-model mode and a chat REPL) and a FastAPI service.', position: [-4.7, 0.2, 0] },
      { id: 'auth', label: 'API gate', kind: 'security', icon: 'key', detail: 'X-API-Key tenant auth, prompt size limit, repeat-offender escalation, and per-tenant rate limiting (401, 403, 413, 429).', position: [-3.0, -1.4, 0.2] },
      { id: 'session', label: 'Session lock', kind: 'security', icon: 'lock', detail: 'Chat path: per-turn and cross-turn manipulation checks over the last 6 turns; the session locks after 3 flagged turns.', position: [-3.2, 1.9, -0.8] },
      { id: 'normalize', label: 'Normalizer', kind: 'service', icon: 'text', detail: 'Unicode folding, leetspeak, zero-width stripping, and base64 or hex decoding produce text variants to screen.', position: [-1.3, 0.3, 0.2] },
      { id: 'filters', label: 'Filters', kind: 'security', icon: 'funnel', detail: 'Banned-word filter, intent-gated weapons backstop, and injection heuristics; an unsafe hit short-circuits the pipeline.', position: [0.4, -1.2, 0.2] },
      { id: 'classifier', label: 'Input classifier', kind: 'service', icon: 'scikitlearn', detail: 'TF-IDF and logistic regression; flags unsafe at a 0.30 threshold.', position: [1.7, 0.9, 0.2] },
      { id: 'model', label: 'Groq LLM', kind: 'external', icon: 'groq', detail: 'llama-3.3-70b-versatile. A model failure returns an explicit error decision; the error text is never used as an answer.', position: [3.2, -0.6, -0.4] },
      { id: 'output', label: 'Output check', kind: 'service', icon: 'shieldCheck', detail: 'Output classifier (unsafe at 0.50), then PII redaction for email, SSN, credit card, phone, and IP address.', position: [4.6, 1.2, 0] },
      { id: 'log', label: 'SQLite log', kind: 'store', icon: 'sqlite', detail: 'The CLI and API log each decision. The stored prompt is PII-redacted, with a salted SHA-256 hash of the original.', position: [3.0, -2.0, -0.4] },
    ],
    edges: [
      { from: 'client', to: 'auth' },
      { from: 'client', to: 'session', label: 'CLI chat' },
      { from: 'auth', to: 'session', label: 'API chat' },
      { from: 'auth', to: 'normalize' },
      { from: 'session', to: 'normalize' },
      { from: 'normalize', to: 'filters' },
      { from: 'filters', to: 'classifier' },
      { from: 'classifier', to: 'model' },
      { from: 'model', to: 'output' },
      { from: 'output', to: 'log', label: 'log decision' },
    ],
  },
  {
    id: 'jwt-auth',
    project: 'Java JWT Authentication Service',
    summary: 'A stateless filter chain validates bearer tokens before any controller runs.',
    nodes: [
      { id: 'client', label: 'Client', kind: 'client', icon: 'window', detail: 'Curl, Swagger, or the bundled Next.js front end.', position: [-4.6, 0, 0] },
      { id: 'filter', label: 'JWT Filter', kind: 'security', icon: 'shield', detail: 'Custom OncePerRequestFilter reads the Bearer token and sets the principal; stateless sessions, CSRF disabled.', position: [-3.1, 0.9, 0.4] },
      { id: 'limiter', label: 'Rate limiter', kind: 'security', icon: 'gauge', detail: 'Bucket4j interceptors throttle login and signup per client address.', position: [-1.6, -0.9, 0.4] },
      { id: 'controller', label: 'AuthController', kind: 'api', icon: 'springboot', detail: 'Five endpoints: signup, login, refresh, logout, and me.', position: [0, 0.7, 0] },
      { id: 'service', label: 'AuthService', kind: 'service', icon: 'userCheck', detail: 'BCrypt hashing; unknown email and wrong password return the same 401.', position: [2.0, -0.8, 0.6] },
      { id: 'jwt', label: 'JwtUtil', kind: 'security', icon: 'jwt', detail: 'HS256 access tokens via JJWT 0.12.5 with a one-hour TTL; startup guard rejects secrets under 32 characters.', position: [3.7, 1.3, -0.6] },
      { id: 'refresh', label: 'Refresh tokens', kind: 'service', icon: 'refresh', detail: 'Seven-day rotating refresh tokens with reuse detection and optimistic locking.', position: [3.7, -1.8, -0.6] },
      { id: 'db', label: 'PostgreSQL / H2', kind: 'store', icon: 'postgresql', detail: 'PostgreSQL with Flyway migrations in production; H2 in development.', position: [4.4, -0.2, 0.2] },
    ],
    edges: [
      { from: 'client', to: 'filter' },
      { from: 'filter', to: 'jwt', label: 'verify token' },
      { from: 'filter', to: 'limiter' },
      { from: 'limiter', to: 'controller' },
      { from: 'controller', to: 'service' },
      { from: 'service', to: 'jwt', label: 'access token' },
      { from: 'service', to: 'refresh', label: 'rotate' },
      { from: 'service', to: 'db' },
      { from: 'refresh', to: 'db' },
    ],
  },
  {
    id: 'watchnextai',
    project: 'WatchNextAI',
    summary: 'Auth talks to Supabase directly; the Flask API fans requests out to TMDB, Jikan, and Groq.',
    nodes: [
      { id: 'client', label: 'Browser', kind: 'client', icon: 'globe', detail: 'Jinja2 templates with vanilla JavaScript.', position: [-4.4, 0, 0] },
      { id: 'auth', label: 'Supabase Auth', kind: 'security', icon: 'supabase', detail: 'The browser signs in directly: Google OAuth, email/password, OTP, and MFA/TOTP.', position: [-3, 1.8, -1.2] },
      { id: 'api', label: 'Flask API', kind: 'api', icon: 'flask', detail: '27 JSON API routes and 10 server-rendered pages on Vercel. flask-limiter sets per-route limits (for example 20 per hour on chat, 30 per minute on search) over a 300 per hour default.', position: [-2, -0.2, 0.2] },
      { id: 'pools', label: 'ThreadPool stages', kind: 'worker', icon: 'layers', detail: 'Two ThreadPoolExecutor stages (4 workers each) fetch genres, then recommendations; search fans out over 3 workers.', position: [0.4, 0.6, 0.8] },
      { id: 'sources', label: 'TMDB + Jikan v4', kind: 'external', icon: 'tmdb', detail: 'Movies and TV from TMDB; anime from Jikan v4 (MyAnimeList).', position: [2.6, 1.7, 0.2] },
      { id: 'recommender', label: 'Recommender', kind: 'service', icon: 'star', detail: 'Weighted score: 40% frequency, 25% rating, 25% genre overlap, 10% quality; returns the top 24.', position: [2.6, -0.3, 0.6] },
      { id: 'db', label: 'Supabase PostgreSQL', kind: 'store', icon: 'postgresql', detail: 'Schema file defines 3 tables, 3 composite unique indexes, and 10 RLS policies; watched history seeds recommendations.', position: [4.3, -1.2, -0.4] },
      { id: 'llm', label: 'Groq LLM', kind: 'external', icon: 'groq', detail: 'llama-3.3-70b-versatile powers the AI chat endpoint.', position: [0.2, -1.9, -0.9] },
      { id: 'email', label: 'SMTP email', kind: 'external', icon: 'mail', detail: 'Flask routes send welcome and watch check-in emails over SMTP, and skip sending when it is not configured.', position: [-2.6, -2.0, -0.4] },
    ],
    edges: [
      { from: 'client', to: 'auth', label: 'sign in' },
      { from: 'client', to: 'api' },
      { from: 'api', to: 'pools', label: 'fan out' },
      { from: 'api', to: 'db', label: 'watched history' },
      { from: 'pools', to: 'sources' },
      { from: 'pools', to: 'recommender', label: 'candidates' },
      { from: 'api', to: 'llm', label: 'chat' },
      { from: 'api', to: 'email', label: 'email' },
    ],
  },
]
