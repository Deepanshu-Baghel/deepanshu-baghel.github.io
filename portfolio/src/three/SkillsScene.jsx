import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { AdditiveBlending, BackSide, BufferGeometry, Float32BufferAttribute, Quaternion, Vector3 } from 'three'
import { siHtml5, siCss, siJavascript, siReact, siNodedotjs, siExpress, siMongodb, siOpenjdk, siGit, siGithub, siRazorpay } from 'simple-icons'
import { SKILL_GROUPS } from '../data/content'
import { gsap, ScrollTrigger, isTouch, prefersReducedMotion } from '../lib/motion'
import SceneCanvas from './SceneCanvas'
import Studio from './Studio'
import { techTileTexture } from './textures'

const LOGOS = { siHtml5, siCss, siJavascript, siReact, siNodedotjs, siExpress, siMongodb, siOpenjdk, siGit, siGithub, siRazorpay }
// concept skills have no brand mark: big monogram + short caption
const CONCEPT = {
  'Responsive Design': ['RWD', 'Responsive'],
  'REST APIs': ['REST', 'REST APIs'],
  'Web Performance Optimization': ['PERF', 'Web Perf'],
  'OTP Verification': ['OTP', 'OTP Verify'],
  'KYC Verification Systems': ['KYC', 'KYC Systems'],
  'Real-time Chat Systems': ['CHAT', 'Real-time Chat'],
  'Admin Panel Development': ['ADMIN', 'Admin Panels'],
  'End-to-End Deployment': ['SHIP', 'Deployment'],
  'Domain Configuration': ['DNS', 'Domains'],
}

/** Every technology from the Skills data, once (JavaScript appears in two groups). */
export const TECH = (() => {
  const seen = new Map()
  for (const g of SKILL_GROUPS)
    for (const it of g.items)
      if (!seen.has(it.name))
        seen.set(it.name, {
          name: it.name,
          group: g.title,
          path: it.logo ? LOGOS[it.logo]?.path : null,
          short: CONCEPT[it.name]?.[0] ?? it.name,
          label: it.logo ? (it.name === 'Razorpay Payment Gateway' ? 'Razorpay' : it.name) : CONCEPT[it.name]?.[1] ?? it.name,
        })
  return [...seen.values()]
})()

const RADIUS = 2.45
const Z = new Vector3(0, 0, 1)

// even spread over a sphere (golden-angle spiral)
function fibonacci(n) {
  const phi = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    return new Vector3(Math.cos(phi * i) * r, y, Math.sin(phi * i) * r)
  })
}

const easeOutBack = (t) => {
  const c1 = 1.5
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

function Tile({ item, dir, index, hovered, onHover, intro }) {
  const ref = useRef()
  const tex = useMemo(() => techTileTexture(item), [item])
  const quat = useMemo(() => new Quaternion().setFromUnitVectors(Z, dir), [dir])
  useLayoutEffect(() => ref.current.quaternion.copy(quat), [quat])
  useFrame(() => {
    const t = Math.min(Math.max(intro.current.v * 1.8 - index * 0.035, 0), 1)
    const r = RADIUS * (t > 0 ? easeOutBack(t) : 0)
    ref.current.position.copy(dir).multiplyScalar(r + (hovered ? 0.35 : 0))
    const s = ref.current.scale.x + ((hovered ? 1.35 : 1) * Math.min(t * 1.5, 1) - ref.current.scale.x) * 0.15
    ref.current.scale.setScalar(Math.max(s, 0.0001))
  })
  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(index)
      }}
      onPointerOut={() => onHover(null, index)}
    >
      <RoundedBox args={[0.78, 0.78, 0.08]} radius={0.08} smoothness={3}>
        <meshStandardMaterial color="#17171b" metalness={0.85} roughness={0.3} emissive="#FF8A3D" emissiveIntensity={hovered ? 0.35 : 0} />
      </RoundedBox>
      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[0.74, 0.74]} />
        <meshBasicMaterial map={tex} toneMapped={false} transparent />
      </mesh>
      <mesh position={[0, 0, -0.042]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.6, 0.6]} />
        <meshBasicMaterial color="#FF8A3D" transparent opacity={0.16} />
      </mesh>
    </group>
  )
}

/** Glowing reactor core: wire icosahedron shell + pulsing hot sphere + soft halo. */
function Core({ intro }) {
  const shell = useRef()
  const hot = useRef()
  useFrame((state, dt) => {
    shell.current.rotation.x += dt * 0.35
    shell.current.rotation.y -= dt * 0.25
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.06
    hot.current.scale.setScalar(pulse * Math.max(intro.current.v, 0.001))
    shell.current.scale.setScalar(Math.max(intro.current.v, 0.001))
  })
  return (
    <>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#FFB56B" wireframe transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <group ref={hot}>
        <mesh>
          <sphereGeometry args={[0.5, 48, 48]} />
          {/* lit + emissive so the core reads as a glowing sphere, not a flat disc */}
          <meshStandardMaterial color="#ff9a52" emissive="#c2470f" emissiveIntensity={0.9} metalness={0.3} roughness={0.35} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.78, 32, 32]} />
          <meshBasicMaterial color="#FF8A3D" transparent opacity={0.12} side={BackSide} blending={AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
    </>
  )
}

/** Light threads from the core to every tile. */
function Links({ dirs, hovered }) {
  const geo = useMemo(() => {
    const pts = []
    dirs.forEach((d) => pts.push(0, 0, 0, d.x * RADIUS * 0.94, d.y * RADIUS * 0.94, d.z * RADIUS * 0.94))
    return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pts, 3))
  }, [dirs])
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#FF8A3D" transparent opacity={hovered == null ? 0.16 : 0.3} toneMapped={false} />
    </lineSegments>
  )
}

/** Tilted orbit rings + a band of drifting particles. */
function Orbits({ count }) {
  const a = useRef()
  const b = useRef()
  const band = useRef()
  const pts = useMemo(() => {
    const arr = []
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2
      const r = 3.05 + (Math.random() - 0.5) * 0.35
      arr.push(Math.cos(ang) * r, (Math.random() - 0.5) * 0.12, Math.sin(ang) * r)
    }
    return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(arr, 3))
  }, [count])
  useFrame((_, dt) => {
    a.current.rotation.z += dt * 0.25
    b.current.rotation.z -= dt * 0.18
    band.current.rotation.y += dt * 0.12
  })
  return (
    <>
      <mesh ref={a} rotation={[1.25, 0.2, 0]}>
        <torusGeometry args={[2.95, 0.011, 8, 220]} />
        <meshBasicMaterial color="#FFB56B" toneMapped={false} />
      </mesh>
      <mesh ref={b} rotation={[0.35, 1.1, 0.4]}>
        <torusGeometry args={[3.25, 0.007, 8, 220]} />
        <meshBasicMaterial color="#FF8A3D" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <points ref={band} geometry={pts} rotation={[0.42, 0, 0.18]}>
        <pointsMaterial color="#FFB56B" size={0.035} transparent opacity={0.8} sizeAttenuation depthWrite={false} toneMapped={false} />
      </points>
    </>
  )
}

/**
 * Orientation = idle spin + scroll-linked turn + manual drag (with inertia).
 * Mouse: drag both axes. Touch: horizontal drag spins, vertical swipes keep scrolling the page.
 */
function SpinRig({ children, active, intro }) {
  const group = useRef()
  const { gl, invalidate } = useThree()
  const s = useRef({ x: 0.3, y: 0, vx: 0, vy: 0, drag: false, lx: 0, ly: 0, scroll: 0 })
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (active) gsap.to(intro.current, { v: 1, duration: reduced ? 0 : 2.2, ease: 'power2.out', onUpdate: invalidate })
  }, [active, intro, reduced, invalidate])

  // manual rotation
  useEffect(() => {
    const el = gl.domElement
    const touch = isTouch()
    el.style.cursor = 'grab'
    el.style.touchAction = 'pan-y'
    const down = (e) => {
      s.current.drag = true
      s.current.lx = e.clientX
      s.current.ly = e.clientY
      el.style.cursor = 'grabbing'
    }
    const move = (e) => {
      const st = s.current
      if (!st.drag) return
      const dx = e.clientX - st.lx
      const dy = e.clientY - st.ly
      st.lx = e.clientX
      st.ly = e.clientY
      st.vy = dx * 0.006
      st.vx = touch ? 0 : dy * 0.006
      st.y += st.vy
      st.x += st.vx
      invalidate()
    }
    const up = () => {
      s.current.drag = false
      el.style.cursor = 'grab'
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [gl, invalidate])

  // scroll-linked turn while the Skills section passes through the viewport
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: '#skills',
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        s.current.scroll = self.progress
        invalidate()
      },
    })
    s.current.scroll = st.progress
    return () => st.kill()
  }, [invalidate])

  useFrame((_, dt) => {
    const st = s.current
    if (!st.drag && !reduced) {
      st.y += st.vy + dt * 0.16 // inertia + idle spin
      st.x += st.vx
      st.vy *= 0.94
      st.vx *= 0.94
    }
    const g = group.current
    const ty = st.y + st.scroll * Math.PI * 2.4
    const tx = st.x + (st.scroll - 0.5) * 1.2
    g.rotation.y += (ty - g.rotation.y) * 0.12
    g.rotation.x += (tx - g.rotation.x) * 0.12
  })
  return <group ref={group}>{children}</group>
}

function Orb({ active, lite, onFocus }) {
  const dirs = useMemo(() => fibonacci(TECH.length), [])
  const intro = useRef({ v: 0 })
  const [hovered, setHovered] = useState(null)
  const hover = (i, leaving) => {
    setHovered((h) => (i == null ? (h === leaving ? null : h) : i))
    if (i != null) onFocus?.(TECH[i])
    else onFocus?.(null)
  }
  return (
    <SpinRig active={active} intro={intro}>
      <Core intro={intro} />
      <Links dirs={dirs} hovered={hovered} />
      <Orbits count={lite ? 90 : 240} />
      {TECH.map((item, i) => (
        <Tile key={item.name} item={item} dir={dirs[i]} index={i} hovered={hovered === i} onHover={hover} intro={intro} />
      ))}
    </SpinRig>
  )
}

export default function SkillsScene({ active, lite, onFocus }) {
  return (
    <SceneCanvas className="scene-skills" interactive camera={{ position: [0, 0, 9.2], fov: 38 }}>
      <Studio rim={[-3, 1, -2]} />
      <Orb active={active} lite={lite} onFocus={onFocus} />
    </SceneCanvas>
  )
}
