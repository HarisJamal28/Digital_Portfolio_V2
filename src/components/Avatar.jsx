import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createGazeMaterial } from './gazeMaterial.js'
import { GAZE_SHEET, TUNING } from '../config.js'

const { damp, clamp } = THREE.MathUtils

/**
 * The puppet. One plane running the gaze shader, inside a group that:
 *   • slides to the left or right of the screen depending on `side` (+1 right, -1 left)
 *   • looks at the cursor, measured FROM HIS HEAD (so it still works when he's on the left)
 *   • tilts, breathes, and leans a little while sliding
 */
export default function Avatar({ pointer, side, onReady }) {
  const viewport = useThree((s) => s.viewport)
  const size = useThree((s) => s.size)

  const tex = useLoader(THREE.TextureLoader, GAZE_SHEET)
  useMemo(() => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8 }, [tex])
  const material = useMemo(() => createGazeMaterial(tex, TUNING.sharpen), [tex])
  const aspect = tex.image.width / tex.image.height // one cell

  const group = useRef()
  const gaze = useRef(new THREE.Vector2(1, 1))
  const x = useRef(null) // current world x (null until first frame so he starts in place)

  useEffect(() => { onReady?.() }, [onReady])

  const narrow = size.width < TUNING.narrowBreakpoint
  const planeH = viewport.height * (narrow ? TUNING.heightNarrow : TUNING.heightDesktop)
  const planeW = planeH * aspect
  const baseY = -viewport.height / 2 + planeH / 2 - planeH * 0.04
  // Stand flush with the chosen edge (a touch of the shoulder runs off-screen).
  const targetX = side * (viewport.width / 2 - planeW / 2 + planeW * 0.06)

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const t = state.clock.elapsedTime
    const g = gaze.current
    const grp = group.current
    if (x.current === null) x.current = targetX

    // Slide between sides.
    const prevX = x.current
    x.current = damp(x.current, targetX, TUNING.slide, dt)
    const travel = (targetX - x.current) / viewport.width // -1..1, 0 when arrived

    // Where is his head on screen? (head ≈ 33% down the sprite)
    const headPx = size.width / 2 + (x.current / viewport.width) * size.width
    const headWorldY = baseY + planeH * 0.17
    const headPy = size.height / 2 - (headWorldY / viewport.height) * size.height

    // Cursor → grid coordinate, relative to the head.
    let nx = 0, ny = 0
    if (pointer.current.x !== null) {
      nx = clamp((pointer.current.x - headPx) / (size.width * TUNING.cursorReach), -1, 1)
      ny = clamp((pointer.current.y - headPy) / (size.height * TUNING.cursorReach), -1, 1)
    }
    g.x = damp(g.x, nx + 1, TUNING.gazeSmoothing, dt)
    g.y = damp(g.y, ny + 1, TUNING.gazeSmoothing, dt)
    material.uniforms.uGaze.value.copy(g)
    material.uniforms.uSharp.value = TUNING.gridSharpness

    const gx = g.x - 1
    const gy = g.y - 1
    grp.rotation.set(gy * TUNING.tiltX, gx * TUNING.tiltY, -travel * 0.5)
    grp.position.set(
      x.current + gx * TUNING.shiftX,
      baseY - gy * TUNING.shiftY,
      0,
    )
    const dip = 1 - Math.min(0.05, Math.abs(travel) * 0.12) // tiny squash while travelling
    grp.scale.setScalar(dip * (1 + Math.sin(t * 1.7) * TUNING.breathing))
    void prevX
  })

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[planeW, planeH]} />
        <primitive object={material} attach="material" />
      </mesh>
    </group>
  )
}
