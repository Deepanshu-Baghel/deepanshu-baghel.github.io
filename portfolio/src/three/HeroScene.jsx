import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import { gsap } from '../lib/motion'
import SceneCanvas from './SceneCanvas'
import Studio from './Studio'
import { codeGlyphTexture } from './textures'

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

export default function HeroScene({ active }) {
  return (
    <SceneCanvas className="scene-hero" camera={{ position: [0, 0, 8.5], fov: 35 }}>
      <Studio />
      <Rig active={active}>
        <CodeTile />
      </Rig>
    </SceneCanvas>
  )
}
