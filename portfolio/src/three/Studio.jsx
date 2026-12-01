import { Environment, Lightformer } from '@react-three/drei'

/** Warm key, orange rim, soft fill + a locally-built environment for metal reflections (no HDR download). */
export default function Studio({ rim = [-4, 2, -3] }) {
  return (
    <>
      <ambientLight intensity={0.18} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#FFB56B" />
      <pointLight position={rim} intensity={30} color="#FF8A3D" distance={14} />
      <directionalLight position={[-3, -2, 4]} intensity={0.35} color="#F4F0EA" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.4} color="#FFB56B" position={[0, 4, -6]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#F4F0EA" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={3} color="#FF8A3D" position={[5, 1, -2]} scale={2.5} />
      </Environment>
    </>
  )
}
