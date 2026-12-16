import { CanvasTexture, LinearFilter, Sprite, SpriteMaterial, SRGBColorSpace } from 'three'
import { ICONS, type IconData, type IconName } from '@/data/icons'

const SIZE = 256
/** Width of the node badge in world units. */
export const ICON_SCALE = 1.2

/** A rounded badge with the node's icon, always facing the camera. */
export function createIcon(name: IconName) {
  const icon: IconData = ICONS[name]
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas icons are unavailable')
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.minFilter = LinearFilter
  texture.generateMipmaps = false
  const material = new SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })
  const sprite = new Sprite(material)
  sprite.scale.setScalar(ICON_SCALE)
  sprite.renderOrder = 4
  const path = new Path2D(icon.d)
  /** `ring` is the node-kind colour: it frames the badge and tints generic glyphs. */
  function setColor(ring: string, background: string) {
    context!.setTransform(1, 0, 0, 1, 0, 0)
    context!.clearRect(0, 0, SIZE, SIZE)
    context!.beginPath()
    context!.roundRect(8, 8, SIZE - 16, SIZE - 16, 56)
    context!.fillStyle = background
    context!.fill()
    context!.lineWidth = 9
    context!.strokeStyle = ring
    context!.stroke()
    const glyph = SIZE * 0.6
    context!.setTransform(glyph / 24, 0, 0, glyph / 24, (SIZE - glyph) / 2, (SIZE - glyph) / 2)
    if (icon.stroke) {
      context!.lineWidth = 2
      context!.lineCap = context!.lineJoin = 'round'
      context!.strokeStyle = ring
      context!.stroke(path)
    } else {
      context!.fillStyle = icon.color!
      context!.fill(path, 'evenodd')
    }
    texture.needsUpdate = true
  }
  return {
    sprite, material, setColor,
    dispose() { texture.dispose(); material.dispose() },
  }
}
