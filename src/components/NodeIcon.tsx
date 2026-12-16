import { ICONS, type IconData, type IconName } from '@/data/icons'

/** One diagram icon. Generic glyphs inherit the current text colour. */
export function NodeIcon({ name, size = 18, x, y, className }: { name: IconName; size?: number; x?: number; y?: number; className?: string }) {
  const icon: IconData = ICONS[name]
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}
      fill={icon.stroke ? 'none' : icon.color} stroke={icon.stroke ? 'currentColor' : 'none'}
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fillRule="evenodd">
      <path d={icon.d} />
    </svg>
  )
}
