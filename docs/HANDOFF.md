# Handoff (2026-12-28)

## State
- `main` and `origin/main` were level at `478f1f9` before this note. The owner pushes; Vercel deploys what is pushed. The agent does not push or deploy.
- **Check `git status` before committing.** On 2026-12-28 a large set of local files was staged (skill folders, `.mcp.json`, `.codex/`, `ditto.site`, local notes, old resume copies). This repo is public, so those must not be committed.
- Commit only named files (`git add -- <files>`, then `git commit -m`). `scripts/commit-task.sh` adds a Co-Authored-By line, which the current setting does not allow.

## Done this session
- **MarkItDown Web** is a full card with its own screenshot. It spans the full row when the card count is odd.
- **WatchNextAI** entry, diagram, explainers and screenshot now match its code (see `docs/new-repos-evidence.md` section 9): no AI/Groq, no anime.
- **Java auth** is described as open source with merged pull requests from three outside contributors. The email-privacy claim now covers login only.
- **STEM Peer Teacher** role ends December 2026 (owner-confirmed).
- **Resume hidden.** When the new one is ready, add `public/resume.pdf` and set `profile.resume` to `'resume.pdf'` in `src/data/content.ts`. Old copies are in `resume-old/` (local only).

## Open
1. **New resume** from the owner.
2. **ComplexityLab and AI Guardrail cards:** unchanged. The owner is still working on the ComplexityLab repo and has not started on AI Guardrail. Don't edit these cards unless asked.
3. **Claim-audit proposals not applied:** `docs/claim-audit-2026-12-28.md` (local only, never commit it). Includes stale `README.md` and `docs/project-evidence.md`.
4. **`CLAUDE.md`** still lists Blackbox Council in the top five; it was removed from the site.

## Carried over from 2026-11-10 (not rechecked)
- Restraint pass on glows, motion and small text. `CursorGlow`, `.aurora` and `.gradient-text` are still in `src/`.
- Scene tiering and a reduced-motion poster (`src/scene/**`, Codex-owned).
- Final QA scripts in `scripts/qa/`, Lighthouse mobile, contrast check.
- Better 3D node icons (free sets only).
- Rotate the Ditto API key that was pasted in chat (not confirmed done).

## Checked and not checked
- Checked: build and lint; projects overview at 1280 and 900 px; WatchNextAI stage and its seven panels with WebGL; no resume links on the page.
- Not checked: overview at 390 px after the wide-card change, stage without WebGL after the WatchNextAI edit, keyboard tab order, a real phone, Safari, Firefox.

## Rules to keep
- Every number lives in `docs/project-evidence.md` or `docs/new-repos-evidence.md`; each explainer fact in `src/data/explainers.ts` has a source; owner-stated facts are tagged `owner-confirmed`.
- Owner decisions are in `CLAUDE.md` (target term, email, deploy target, no GPA, no "AI/ML Engineer" title). Free resources only; ask before paying.
