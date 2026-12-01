import { gsap, motionProfile } from '../lib/motion'
import { triangulate } from '../lib/fragments'

/*
 * Screen-wide image assembly: the photo is cut into ~1,200 small triangles (desktop) that start
 * scattered across the whole viewport, tumble in 3D, and fly into the frame where they lock
 * together. One WebGL draw call; every piece is animated in the vertex shader from a single
 * progress uniform, so the CPU cost per frame is one uniform update + one getBoundingClientRect.
 * The overlay canvas exists only while the effect runs and is fully disposed afterwards.
 */

const VERT = /* glsl */ `
  uniform float uProgress;
  uniform float uDur;
  uniform vec2 uOrigin;
  attribute vec3 aStart;
  attribute vec2 aCenter;
  attribute vec3 aAxis;
  attribute float aAngle;
  attribute float aDelay;
  attribute vec3 aBary;
  varying vec2 vUv;
  varying vec3 vBary;
  varying float vT;

  mat3 rotAxis(vec3 a, float ang) {
    float s = sin(ang), c = cos(ang), oc = 1.0 - c;
    return mat3(
      oc*a.x*a.x + c,     oc*a.x*a.y + a.z*s, oc*a.z*a.x - a.y*s,
      oc*a.x*a.y - a.z*s, oc*a.y*a.y + c,     oc*a.y*a.z + a.x*s,
      oc*a.z*a.x + a.y*s, oc*a.y*a.z - a.x*s, oc*a.z*a.z + c
    );
  }

  void main() {
    float t = clamp((uProgress - aDelay) / uDur, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - t, 4.0);                 // fast flight, soft landing
    vec3 target = vec3(uOrigin + aCenter, 0.0);
    vec3 mid = mix(aStart, target, 0.5) + vec3(0.0, -60.0, 0.0) * (1.0 - abs(aStart.z) / 600.0);
    vec3 c = mix(mix(aStart, mid, e), mix(mid, target, e), e); // curved (quadratic) path
    float scale = mix(0.25, 1.0, e);
    vec3 p = rotAxis(aAxis, aAngle * (1.0 - e)) * (position * scale);
    vUv = uv;
    vBary = aBary;
    vT = t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(c + p, 1.0);
  }
`

const FRAG = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vBary;
  varying float vT;

  void main() {
    vec4 col = texture2D(uMap, vUv);
    float edge = min(min(vBary.x, vBary.y), vBary.z);
    float rim = (1.0 - smoothstep(0.0, 0.14, edge)) * (1.0 - vT);   // orange cut edges while in flight
    vec3 orange = vec3(1.0, 0.54, 0.24);
    col.rgb = mix(col.rgb, orange, rim * 0.9) + orange * (1.0 - vT) * 0.12;
    gl_FragColor = vec4(col.rgb, smoothstep(0.0, 0.18, vT));
  }
`

const R = (a, b) => a + Math.random() * (b - a)

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/**
 * @param frame      element the image is displayed in (its live rect is the landing target)
 * @param src        image URL
 * @param objectPos  [x, y] object-position fractions used by the CSS (object-fit: cover)
 * @returns Promise resolved when every piece has landed (overlay then fades and is disposed)
 */
export async function assembleImage({ frame, src, objectPos = [0.5, 0.3] }) {
  const THREE = await import('three')
  const img = await loadImage(src)
  const p = motionProfile()
  // layout viewport (excludes the scrollbar) = the same space getBoundingClientRect() reports in
  const W = document.documentElement.clientWidth
  const H = document.documentElement.clientHeight
  const r0 = frame.getBoundingClientRect()
  const fw = r0.width
  const fh = r0.height

  // fragment budget per device
  const [cols, rows] = p.desktop ? [22, 28] : p.tablet ? [15, 19] : [10, 13]

  // object-fit: cover mapping → frame px → image uv
  const s = Math.max(fw / img.width, fh / img.height)
  const dw = img.width * s
  const dh = img.height * s
  const offX = (fw - dw) * objectPos[0]
  const offY = (fh - dh) * objectPos[1]
  const toUv = (x, y) => [(x - offX) / dw, 1 - (y - offY) / dh]

  const tris = triangulate(fw, fh, cols, rows, 0.35)
  const n = tris.length * 3
  const pos = new Float32Array(n * 3)
  const uv = new Float32Array(n * 2)
  const start = new Float32Array(n * 3)
  const center = new Float32Array(n * 2)
  const axis = new Float32Array(n * 3)
  const angle = new Float32Array(n)
  const delay = new Float32Array(n)
  const bary = new Float32Array(n * 3)
  const maxD = Math.hypot(fw, fh) / 2
  const BARY = [1, 0, 0, 0, 1, 0, 0, 0, 1]

  tris.forEach((t, i) => {
    // where this piece starts: anywhere on screen, some from beyond the edges
    const fromEdge = Math.random() < 0.3
    const sx = fromEdge ? (Math.random() < 0.5 ? R(-0.15, 0) : R(1, 1.15)) * W : R(0, 1) * W
    const sy = R(-0.1, 1.1) * H
    const sz = R(-500, 300)
    let ax = R(-1, 1)
    let ay = R(-1, 1)
    let az = R(-0.4, 0.4)
    const len = Math.hypot(ax, ay, az) || 1
    ax /= len
    ay /= len
    az /= len
    const ang = R(3, 8) * (Math.random() < 0.5 ? -1 : 1)
    // the core of the image fills first, the silhouette edges last
    const d = Math.hypot(t.cx - fw / 2, t.cy - fh * 0.42) / maxD
    const dl = d * 0.55 + Math.random() * 0.35

    for (let k = 0; k < 3; k++) {
      const v = i * 3 + k
      const [x, y] = t.pts[k]
      pos.set([x - t.cx, y - t.cy, 0], v * 3)
      uv.set(toUv(x, y), v * 2)
      start.set([sx, sy, sz], v * 3)
      center.set([t.cx, t.cy], v * 2)
      axis.set([ax, ay, az], v * 3)
      angle[v] = ang
      delay[v] = dl
      bary.set(BARY.slice(k * 3, k * 3 + 3), v * 3)
    }
  })

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geo.setAttribute('aStart', new THREE.BufferAttribute(start, 3))
  geo.setAttribute('aCenter', new THREE.BufferAttribute(center, 2))
  geo.setAttribute('aAxis', new THREE.BufferAttribute(axis, 3))
  geo.setAttribute('aAngle', new THREE.BufferAttribute(angle, 1))
  geo.setAttribute('aDelay', new THREE.BufferAttribute(delay, 1))
  geo.setAttribute('aBary', new THREE.BufferAttribute(bary, 3))

  const tex = new THREE.Texture(img)
  tex.needsUpdate = true
  tex.minFilter = THREE.LinearFilter
  tex.generateMipmaps = false

  const DUR = 1.05
  const total = 0.9 + DUR // max delay + flight
  const uniforms = {
    uProgress: { value: 0 },
    uDur: { value: DUR },
    uOrigin: { value: new THREE.Vector2(r0.left, r0.top) },
    uMap: { value: tex },
  }
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, side: THREE.DoubleSide, depthTest: false })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.frustumCulled = false

  const scene = new THREE.Scene()
  scene.add(mesh)
  const camera = new THREE.OrthographicCamera(0, W, 0, H, -2000, 2000) // y down, px units

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace // pass texture colours through untouched
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.desktop ? 1.5 : 1.25))
  renderer.setSize(W, H)
  const canvas = renderer.domElement
  canvas.className = 'assembly-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)

  const dispose = () => {
    geo.dispose()
    mat.dispose()
    tex.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }

  return new Promise((resolve) => {
    gsap.to(uniforms.uProgress, {
      value: total,
      duration: total,
      ease: 'none',
      onUpdate: () => {
        // follow the frame if the page scrolls or the stage parallaxes mid-flight
        const r = frame.getBoundingClientRect()
        uniforms.uOrigin.value.set(r.left, r.top)
        renderer.render(scene, camera)
      },
      onComplete: () => {
        // pieces sit exactly on the photo now: swap to the real image almost instantly
        resolve()
        gsap.to(canvas, { opacity: 0, duration: 0.15, ease: 'none', onComplete: dispose })
      },
    })
  })
}
