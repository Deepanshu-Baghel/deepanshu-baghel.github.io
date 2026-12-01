import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Shared WebGL host. All five sections live on one page, so each canvas is created only
 * when it first enters the viewport (no up-front shader compiles), stops rendering when
 * off-screen, caps DPR, and draws one static frame for reduced-motion users.
 */
export default function SceneCanvas({ children, className = '', camera = { position: [0, 0, 8], fov: 35 }, interactive = false }) {
  const wrap = useRef(null)
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.isIntersecting) setMounted(true)
      },
      { rootMargin: '0px' },
    )
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className={`scene ${className}`} aria-hidden="true" style={{ pointerEvents: interactive ? 'auto' : 'none' }}>
      {mounted && (
        <Canvas
          dpr={1}
          frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
          gl={{ antialias: false, alpha: true }}
          camera={camera}
        >
          {children}
        </Canvas>
      )}
    </div>
  )
}
