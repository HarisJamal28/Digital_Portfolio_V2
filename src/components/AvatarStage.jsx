import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Avatar from './Avatar.jsx'

// A full-screen, click-through WebGL layer that stays put while the page scrolls.
export default function AvatarStage({ pointer, side }) {
  return (
    <div className="stage" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 10], fov: 35 }} dpr={[1, 2]} flat gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <Avatar pointer={pointer} side={side} />
        </Suspense>
      </Canvas>
    </div>
  )
}
