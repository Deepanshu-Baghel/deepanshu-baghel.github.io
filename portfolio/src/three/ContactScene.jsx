import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Trail } from '@react-three/drei'
import { BufferGeometry, Float32BufferAttribute, DoubleSide } from 'three'
import { gsap } from '../lib/motion'
import SceneCanvas from './SceneCanvas'
import Studio from './Studio'

function planeGeometry() {
  // nose, wing tips, keel, fold — folded-paper silhouette pointing +x
  const N = [1.6, 0, 0]
  const L = [-1, 0.08, -1.05]
  const R = [-1, 0.08, 1.05]
  const K = [-0.9, -0.42, 0]
  const C = [-0.85, 0.02, 0]
  const tris = [N, L, C, N, C, R, N, C, K, N, K, C]
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(tris.flat(), 3))
  g.computeVertexNormals()
  return g
}

function PaperPlane({ active }) {
  const geo = useMemo(planeGeometry, [])
  const ref = useRef()
  const tip = useRef()
  const intro = useRef({ v: 0 })
  useEffect(() => {
    if (active) gsap.to(intro.current, { v: 1, duration: 2, ease: 'cine' })
  }, [active])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const v = intro.current.v
    const p = ref.current
    // glides in from the lower-left, then a slow lazy loop
    p.position.set(Math.sin(t * 0.5) * 0.5 + (1 - v) * -5, Math.sin(t * 0.8) * 0.3 + (1 - v) * -2, Math.cos(t * 0.5) * 0.4)
    p.rotation.set(-0.35 + Math.sin(t * 0.8) * 0.12 + state.pointer.y * 0.2, -0.5 + state.pointer.x * 0.35, 0.35 + Math.cos(t * 0.5) * 0.1)
    p.visible = v > 0.01
  })
  return (
    <>
      <Trail width={1.6} length={7} color="#FF8A3D" attenuation={(w) => w * w} target={tip} />
      <group ref={ref} scale={0.9}>
        <mesh geometry={geo}>
          <meshStandardMaterial color="#F4F0EA" metalness={0.35} roughness={0.28} flatShading side={DoubleSide} />
        </mesh>
        <mesh ref={tip} position={[-0.9, -0.1, 0]} />
      </group>
    </>
  )
}

export default function ContactScene({ active, lite }) {
  return (
    <SceneCanvas className="scene-contact" camera={{ position: [0, 0, 7], fov: 40 }}>
      <Studio rim={[2, -2, -2]} />
      <PaperPlane active={active} />
      <Sparkles count={lite ? 18 : 40} scale={[7, 4, 3]} size={2.2} speed={0.25} color="#FFB56B" opacity={0.6} />
    </SceneCanvas>
  )
}
