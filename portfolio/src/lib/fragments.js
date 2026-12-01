// Geometry for the element shatter: a jittered-grid triangulation.

const rand = (a, b) => a + Math.random() * (b - a)

/**
 * Split a w×h rectangle into 2·cols·rows triangles over a jittered grid.
 * Returns shards with absolute points, centroid and bounding box.
 */
export function triangulate(w, h, cols, rows, jitter = 0.32) {
  const grid = []
  for (let r = 0; r <= rows; r++) {
    const row = []
    for (let c = 0; c <= cols; c++) {
      const edgeX = c === 0 || c === cols
      const edgeY = r === 0 || r === rows
      const jx = edgeX ? 0 : rand(-jitter, jitter) * (w / cols)
      const jy = edgeY ? 0 : rand(-jitter, jitter) * (h / rows)
      row.push([(c / cols) * w + jx, (r / rows) * h + jy])
    }
    grid.push(row)
  }
  const shards = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = grid[r][c]
      const b = grid[r][c + 1]
      const d = grid[r + 1][c]
      const e = grid[r + 1][c + 1]
      const tris = Math.random() > 0.5 ? [[a, b, e], [a, e, d]] : [[a, b, d], [b, e, d]]
      for (const pts of tris) shards.push(toShard(pts))
    }
  }
  return shards
}

function toShard(pts) {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const left = Math.floor(Math.min(...xs))
  const top = Math.floor(Math.min(...ys))
  const right = Math.ceil(Math.max(...xs))
  const bottom = Math.ceil(Math.max(...ys))
  return {
    pts,
    cx: (xs[0] + xs[1] + xs[2]) / 3,
    cy: (ys[0] + ys[1] + ys[2]) / 3,
    left,
    top,
    width: Math.max(1, right - left),
    height: Math.max(1, bottom - top),
  }
}

/** Same triangulation in % of a unit box — for element-sized shatters (photo, project visual). */
export function unitShards(cols, rows) {
  return triangulate(100, 100, cols, rows, 0.28).map((s) => ({
    ...s,
    clip: `polygon(${s.pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`,
    origin: `${s.cx.toFixed(2)}% ${s.cy.toFixed(2)}%`,
  }))
}

/** n vertical ('v') or horizontal ('h') slices in % of a unit box — for slice reveals. */
export function stripShards(n, dir = 'v') {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 100
    const b = ((i + 1) / n) * 100 + 0.4 // overlap hides seams
    const clip = dir === 'v' ? `polygon(${a}% 0%, ${b}% 0%, ${b}% 100%, ${a}% 100%)` : `polygon(0% ${a}%, 100% ${a}%, 100% ${b}%, 0% ${b}%)`
    const mid = (a + b) / 2
    return { clip, origin: dir === 'v' ? `${mid}% 50%` : `50% ${mid}%` }
  })
}
