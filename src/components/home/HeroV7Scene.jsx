import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

/**
 * BAYONA VII / MOTOR DE MOVIMIENTO.
 * Malla Three.js real. El mismo modelo, cámara y controles funcionan
 * en escritorio y móvil; la cámara se adapta al aspecto del panel,
 * sin recortar el objeto ni reemplazarlo por una foto.
 */
function AdaptiveCamera() {
  const { camera, size, invalidate } = useThree()
  useEffect(() => {
    const aspect = Math.max(0.23, size.width / Math.max(1, size.height))
    const fovRadians = (38 * Math.PI) / 180
    const frameWidth = aspect < .6 ? 4.13 : 4.65
    const distance = Math.max(7, frameWidth / (2 * Math.tan(fovRadians / 2) * aspect))
    camera.position.set(0, 0, distance)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size.width, size.height, invalidate])
  return null
}

function OrbitalDust({ compact }) {
  const positions = useMemo(() => {
    const count = compact ? 54 : 124
    const points = new Float32Array(count * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2
      const ring = Math.sqrt(Math.max(0, 1 - y * y))
      const angle = golden * i
      const radius = 2.12 + ((i % 7) - 3) * .052
      points[i * 3] = Math.cos(angle) * ring * radius
      points[i * 3 + 1] = y * radius
      points[i * 3 + 2] = Math.sin(angle) * ring * radius
    }
    return points
  }, [compact])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#b4b4b4" size={compact ? .027 : .018} sizeAttenuation transparent opacity={.72} depthWrite={false} />
    </points>
  )
}

function MovementCore({ mode, reducedMotion, active }) {
  const group = useRef(null)
  const orbitOne = useRef(null)
  const orbitTwo = useRef(null)

  useFrame(({ clock }, delta) => {
    if (reducedMotion || !active) return
    const t = clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y += Math.min(delta, .05) * .15
      group.current.rotation.x = Math.sin(t * .22) * .10
    }
    if (orbitOne.current) orbitOne.current.rotation.z += Math.min(delta, .05) * .11
    if (orbitTwo.current) orbitTwo.current.rotation.x -= Math.min(delta, .05) * .09
  })

  return (
    <group ref={group} scale={.94}>
      <group ref={orbitOne} rotation={[.34, .2, .7]}>
        <mesh>
          <torusGeometry args={[1.71, .022, 8, 144]} />
          <meshStandardMaterial color="#ededed" metalness={.5} roughness={.22} />
        </mesh>
        <mesh rotation={[.42, .77, 0]}>
          <torusGeometry args={[1.95, .010, 8, 144]} />
          <meshBasicMaterial color="#8c8c8c" transparent opacity={.6} />
        </mesh>
      </group>
      <group ref={orbitTwo} rotation={[-.42, .46, .22]}>
        <mesh>
          <torusGeometry args={[1.59, .014, 8, 144]} />
          <meshBasicMaterial color="#c6c6c6" transparent opacity={.78} />
        </mesh>
      </group>

      {mode === 0 && (
        <group rotation={[.15, .55, .1]}>
          <mesh>
            <torusKnotGeometry args={[.93, .235, 190, 20, 2, 5]} />
            <meshPhysicalMaterial color="#f0f0f0" metalness={.67} roughness={.24} clearcoat={.85} clearcoatRoughness={.16} />
          </mesh>
          <mesh scale={.76} rotation={[0, .35, .15]}>
            <icosahedronGeometry args={[.79, 1]} />
            <meshBasicMaterial color="#aaaaaa" wireframe transparent opacity={.26} />
          </mesh>
        </group>
      )}

      {mode === 1 && (
        <group rotation={[.48, -.2, .12]}>
          <mesh scale={[1, 1.24, 1]}>
            <icosahedronGeometry args={[1.05, 2]} />
            <meshPhysicalMaterial color="#eaeaea" metalness={.55} roughness={.27} flatShading clearcoat={.65} />
          </mesh>
          <mesh scale={1.26} rotation={[.25, .6, 0]}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial color="#d9d9d9" wireframe transparent opacity={.32} />
          </mesh>
        </group>
      )}

      {mode === 2 && (
        <group rotation={[.25, 0, -.5]}>
          <mesh scale={[1, 1.48, 1]}>
            <torusGeometry args={[.93, .25, 28, 144]} />
            <meshPhysicalMaterial color="#efefef" metalness={.64} roughness={.21} clearcoat={.9} />
          </mesh>
          <mesh rotation={[1.1, .2, .6]} scale={[1.21, .74, 1.0]}>
            <torusGeometry args={[1.01, .09, 16, 144]} />
            <meshStandardMaterial color="#bdbdbd" metalness={.42} roughness={.29} />
          </mesh>
          <mesh scale={.35}>
            <octahedronGeometry args={[.88, 0]} />
            <meshPhysicalMaterial color="#ffffff" metalness={.42} roughness={.24} />
          </mesh>
        </group>
      )}

      <OrbitalDust compact={typeof window !== 'undefined' && window.innerWidth < 760} />
    </group>
  )
}

export default function HeroV7Scene({ mode = 0, reducedMotion = false, active = true }) {
  const compact = typeof window !== 'undefined' && window.innerWidth < 760
  return (
    <Canvas
      aria-label="Escultura tridimensional interactiva del movimiento BAYONA"
      camera={{ position: [0, 0, 8], fov: 38, near: .1, far: 100 }}
      dpr={[1, compact ? 1.25 : 1.6]}
      frameloop={reducedMotion || !active ? 'demand' : 'always'}
      gl={{ antialias: !compact, alpha: true, powerPreference: 'low-power' }}
      style={{ touchAction: 'none' }}
    >
      <AdaptiveCamera />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={['#ffffff', '#555555', 1.05]} />
      <directionalLight color="#ffffff" position={[4, 5, 6]} intensity={3.6} />
      <directionalLight color="#eeeeee" position={[-5, -2, 3]} intensity={2.25} />
      <pointLight color="#ffffff" position={[0, -4, 1]} intensity={30} distance={14} />
      <MovementCore mode={mode} reducedMotion={reducedMotion} active={active} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reducedMotion}
        dampingFactor={.09}
        rotateSpeed={.48}
        minPolarAngle={Math.PI * .22}
        maxPolarAngle={Math.PI * .78}
      />
    </Canvas>
  )
}
