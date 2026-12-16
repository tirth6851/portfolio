import type { ArchGraph } from '@/data/architectures'
import { NodeIcon } from '@/components/NodeIcon'

interface Props {
  graph: ArchGraph
  activeEdge: number | null
  className?: string
}

/** The request path as plain text: source to destination per edge, fallbacks marked. */
export function PathList({ graph, activeEdge, className = '' }: Props) {
  const nodeOf = (id: string) => {
    const node = graph.nodes.find((n) => n.id === id)
    return (
      <span className="font-medium text-ink">
        {node && <NodeIcon name={node.icon} size={14} className="mr-1.5 inline align-[-2px]" />}
        {node?.label ?? id}
      </span>
    )
  }
  return (
    <ol className={`divide-y divide-line ${className}`}>
      {graph.edges.map((e, i) => (
        <li
          key={`${e.from}-${e.to}`}
          aria-current={activeEdge === i ? 'step' : undefined}
          className={`px-4 py-3 text-sm transition-colors ${activeEdge === i ? 'bg-amber/10' : ''}`}
        >
          {nodeOf(e.from)}
          <span aria-hidden="true" className="mx-2 text-ink-soft">→</span>
          <span className="sr-only"> to </span>
          {nodeOf(e.to)}
          {(e.label || e.fallback) && (
            <span className="mono-label mt-1 block text-ink-soft">
              {e.label}
              {e.label && e.fallback && ' · '}
              {e.fallback && <span className="text-coral">fallback path</span>}
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
