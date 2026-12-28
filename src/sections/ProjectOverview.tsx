import { useState } from 'react'
import { architectures } from '@/data/architectures'
import { projects, type DemoStatus, type Project } from '@/data/content'

const linkClass =
  'inline-flex min-h-11 items-center text-base text-ink underline decoration-accent/60 underline-offset-4 hover:text-accent'

const statusClass: Record<DemoStatus, string> = {
  Live: 'border-accent text-accent',
  'In progress': 'border-amber text-amber',
  'Repo only': 'border-line-strong text-ink-soft',
}

function StatusChip({ status }: { status: DemoStatus }) {
  return <span className={`rounded-full border px-3 py-1 text-sm ${statusClass[status]}`}>{status}</span>
}

function Placeholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg-2 text-ink-soft">
      <svg aria-hidden="true" viewBox="0 0 120 48" className="h-12 w-28" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="16" width="26" height="16" rx="3" />
        <rect x="47" y="4" width="26" height="16" rx="3" />
        <rect x="47" y="28" width="26" height="16" rx="3" />
        <rect x="90" y="16" width="26" height="16" rx="3" />
        <path d="M30 24h8l9-12M30 24h8l9 12M73 12h8l9 12M73 36h8l9-12" />
      </svg>
      <span className="text-sm">Illustrative</span>
    </div>
  )
}

function Thumbnail({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  const src = project.screenshot
  const showImg = Boolean(src) && !failed
  return (
    <figure className="m-0">
      <div className="aspect-video w-full overflow-hidden rounded-lg border border-line">
        {showImg ? (
          <img
            src={src}
            alt={`${project.title} screenshot`}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Placeholder />
        )}
      </div>
      {showImg && project.screenshotCaption && (
        <figcaption className="mt-2 text-sm text-ink-soft">{project.screenshotCaption}</figcaption>
      )}
    </figure>
  )
}

function seeHow(e: React.MouseEvent, graphId: string) {
  e.preventDefault()
  window.history.replaceState(null, '', `#stage=${graphId}`)
  window.dispatchEvent(new CustomEvent('stage:select', { detail: graphId }))
}

function ExternalLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
      {label}
      <span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function FeaturedCard({ project, wide }: { project: Project; wide: boolean }) {
  const graph = architectures.find((g) => g.project === project.title)
  return (
    <li
      className={`flex flex-col gap-5 rounded-xl border border-line-strong bg-panel p-5 sm:flex-row sm:p-6 ${wide ? 'md:col-span-2' : 'md:flex-col xl:flex-row'}`}
    >
      <div className={`sm:w-2/5 sm:shrink-0 ${wide ? 'xl:w-1/4' : 'md:w-full xl:w-2/5'}`}>
        <Thumbnail project={project} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
          <StatusChip status={project.demoStatus} />
        </div>
        <p className="mt-3 text-base leading-relaxed text-ink">{project.purpose}</p>
        {project.decision && (
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Engineering decision. </strong>
            {project.decision}
          </p>
        )}
        {!graph && (
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft">
            {project.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Main technologies">
          {(graph ? project.tags.slice(0, 3) : project.tags).map((t) => (
            <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-sm text-ink-soft">
              {t}
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap items-center gap-x-6">
          {project.links.map((l) => (
            <li key={l.href}>
              <ExternalLink label={l.label} href={l.href} />
            </li>
          ))}
          {graph && (
            <li>
              <a
                href={`#stage=${graph.id}`}
                onClick={(e) => seeHow(e, graph.id)}
                className="inline-flex min-h-11 items-center rounded-full border border-accent px-4 text-base text-accent hover:bg-accent hover:text-[#03130c]"
              >
                See how it works<span className="sr-only">: {project.title}</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </li>
  )
}

export function ProjectOverview() {
  const featured = projects.filter((p) => p.featured)
  const compact = projects.filter((p) => p.compact)

  return (
    <section id="projects" aria-labelledby="overview-heading" className="relative scroll-mt-14 border-t border-line py-16 sm:py-20">
      <div className="wrap">
        <h2 id="overview-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Work at a glance
        </h2>
        <p className="mt-3 max-w-2xl text-base text-ink-soft">
          What each project does, one decision behind it, and where to try or read it.
        </p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            // An odd last card spans both columns, so no row is left half empty.
            <FeaturedCard key={p.title} project={p} wide={featured.length % 2 === 1 && i === featured.length - 1} />
          ))}
        </ul>
        {compact.length > 0 && (
          <ul className="mt-5 grid gap-3">
            {compact.map((p) => (
              <li
                key={p.title}
                className="flex flex-col gap-2 rounded-xl border border-line p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <h3 className="text-lg font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-base text-ink-soft">{p.purpose}</p>
                </div>
                <ul className="flex flex-wrap gap-x-6">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <ExternalLink label={l.label} href={l.href} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
