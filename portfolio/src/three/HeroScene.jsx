import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import { gsap } from '../lib/motion'
import SceneCanvas from './SceneCanvas'
import Studio from './Studio'
import { codeGlyphTexture } from './textures'

function OrbitRing({ radius = 2.55, rotation = [1.22, 0.18, -0.38], speed = 0.18 }) {
  const ring = useRef()
  const comet = useRef()
  useFrame((_, dt) => {
    ring.current.rotation.z += dt * speed
    const a = ring.current.rotation.z * 2.4
    comet.current.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0)
  })
  return (
    <group rotation={rotation}>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[radius, 0.012, 8, 220]} />
          <meshBasicMaterial color="#FFB56B" toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[radius, 0.07, 8, 160]} />
          <meshBasicMaterial color="#FF8A3D" transparent opacity={0.12} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={comet}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#FFE2C4" toneMapped={false} />
      </mesh>
    </group>
  )
}

function CodeTile() {
  const glyph = useMemo(codeGlyphTexture, [])
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.6}>
      <group position={[-2.05, 0.35, 0.8]} rotation={[0.1, 0.45, -0.08]}>
        <RoundedBox args={[0.95, 0.95, 0.14]} radius={0.06} smoothness={3}>
          <meshPhysicalMaterial color="#1c1c20" metalness={0.6} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} />
        </RoundedBox>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[0.8, 0.8]} />
          <meshBasicMaterial map={glyph} transparent toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}

function Rig({ active, children }) {
  const group = useRef()
  const intro = useRef({ v: 0 })
  useEffect(() => {
    if (active) gsap.to(intro.current, { v: 1, duration: 1.8, ease: 'cine', delay: 0.2 })
  }, [active])
  useFrame((state) => {
    const g = group.current
    const v = intro.current.v
    g.scale.setScalar(0.6 + 0.4 * v)
    g.rotation.y += (state.pointer.x * 0.25 - g.rotation.y + (1 - v) * -0.8) * 0.05
    g.rotation.x += (-state.pointer.y * 0.15 - g.rotation.x) * 0.05
    g.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.06
    g.visible = v > 0.01
  })
  return <group ref={group}>{children}</group>
}

export default function HeroScene({ active, lite }) {
  return (
    <SceneCanvas className="scene-hero" camera={{ position: [0, 0, 8.5], fov: 35 }}>
      <Studio />
      <Rig active={active}>
        <OrbitRing />
        {!lite && <OrbitRing radius={3.1} rotation={[1.3, -0.3, 0.5]} speed={-0.09} />}
        <CodeTile />
      </Rig>
    </SceneCanvas>
  )
}
