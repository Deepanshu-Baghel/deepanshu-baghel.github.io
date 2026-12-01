import { CanvasTexture, SRGBColorSpace } from 'three'

function tex(canvas) {
  const t = new CanvasTexture(canvas)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 4
  return t
}

/** Glowing "</>" glyph on transparent background. */
export function codeGlyphTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  g.font = '600 120px "Space Grotesk Variable", monospace'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.shadowColor = '#FF8A3D'
  g.shadowBlur = 28
  g.fillStyle = '#FFB56B'
  g.fillText('</>', 128, 134)
  g.shadowBlur = 0
  g.fillStyle = '#FFE2C4'
  g.fillText('</>', 128, 134)
  return tex(c)
}

/** Brand logo (simple-icons 24×24 path) on a graphite tile. */
export function logoTexture(path) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grad = g.createLinearGradient(0, 0, 256, 256)
  grad.addColorStop(0, '#26272c')
  grad.addColorStop(1, '#141417')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  g.strokeStyle = 'rgba(255,181,107,0.55)'
  g.lineWidth = 6
  g.strokeRect(3, 3, 250, 250)
  g.translate(68, 68)
  g.scale(5, 5)
  g.fillStyle = '#F4F0EA'
  g.fill(new Path2D(path))
  return tex(c)
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath()
  g.moveTo(x + r, y)
  g.arcTo(x + w, y, x + w, y + h, r)
  g.arcTo(x + w, y + h, x, y + h, r)
  g.arcTo(x, y + h, x, y, r)
  g.arcTo(x, y, x + w, y, r)
  g.closePath()
}

/** Orb tile: brand logo (simple-icons path) or a short concept label, with the tech name underneath. */
export function techTileTexture({ path, short, label }) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const bg = g.createLinearGradient(0, 0, 256, 256)
  bg.addColorStop(0, '#26262c')
  bg.addColorStop(1, '#101013')
  roundRect(g, 6, 6, 244, 244, 40)
  g.fillStyle = bg
  g.fill()
  const glow = g.createRadialGradient(128, 40, 0, 128, 40, 170)
  glow.addColorStop(0, 'rgba(255,138,61,0.28)')
  glow.addColorStop(1, 'rgba(255,138,61,0)')
  g.fillStyle = glow
  g.fill()
  g.lineWidth = 5
  g.strokeStyle = 'rgba(255,165,95,0.8)'
  g.stroke()

  if (path) {
    g.save()
    g.translate(128 - 54, 98 - 54)
    g.scale(4.5, 4.5)
    g.fillStyle = '#F4F0EA'
    g.fill(new Path2D(path))
    g.restore()
  } else {
    const grad = g.createLinearGradient(40, 0, 216, 0)
    grad.addColorStop(0, '#FF8A3D')
    grad.addColorStop(1, '#FFB56B')
    g.fillStyle = grad
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `700 ${short.length > 4 ? 52 : 68}px "Space Grotesk Variable", sans-serif`
    g.fillText(short, 128, 102)
  }
  g.fillStyle = '#C9C4BE'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = '600 24px "Inter Variable", sans-serif'
  g.fillText(label, 128, 206)
  return tex(c)
}
