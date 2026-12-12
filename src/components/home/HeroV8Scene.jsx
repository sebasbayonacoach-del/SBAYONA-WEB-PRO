import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function Orbit({ active, reducedMotion }) {
  const rig = useRef(null)
  const chrome = useRef(null)
  const positions = useMemo(() => {
    const points = new Float32Array(84 * 3)
    const phi = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < 84; i += 1) {
      const y = 1 - (i / 83) * 2
      const radius = Math.sqrt(Math.max(0, 1 - y * y)) * 2.7
      points[i * 3] = radius * Math.cos(i * phi)
      points[i * 3 + 1] = y * 2.7
      points[i * 3 + 2] = radius * Math.sin(i * phi)
    }
    return points
  }, [])

  useFrame(({ clock }, delta) => {
    if (!active || reducedMotion) return
    const dt = Math.min(delta, .05)
    if (rig.current) {
      rig.current.rotation.y += dt * .09
      rig.current.rotation.x = Math.sin(clock.elapsedTime * .15) * .10
    }
    if (chrome.current) chrome.current.rotation.z -= dt * .07
  })

  return (
    <group ref={rig} rotation={[.24, -.25, -.18]}>
      <mesh rotation={[.64, .48, .24]}>
        <torusGeometry args={[2, .058, 12, 180]} />
        <meshPhysicalMaterial color="#dfff00" metalness={.5} roughness={.18} clearcoat={1} emissive="#a3bf00" emissiveIntensity={.18} />
      </mesh>
      <group ref={chrome} rotation={[1.14, -.3, -.48]}>
        <mesh>
          <torusGeometry args={[1.76, .033, 10, 160]} />
          <meshStandardMaterial color="#eeeeee" metalness={.92} roughness={.12} />
        </mesh>
        <mesh rotation={[.23, .42, .94]}>
          <torusGeometry args={[2.20, .012, 8, 160]} />
          <meshBasicMaterial color="#a6a6a6" transparent opacity={.55} />
        </mesh>
      </group>
      <mesh rotation={[-.42, .5, .15]}>
        <icosahedronGeometry args={[1.50, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={.065} depthWrite={false} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#d7ff21" size={.017} sizeAttenuation transparent opacity={.7} depthWrite={false} />
      </points>
    </group>
  )
}

export default function HeroV8Scene({ active = true, reducedMotion = false }) {
  const compact = typeof window !== 'undefined' && window.innerWidth < 760
  return (
    <Canvas
      aria-label="Órbitas tridimensionales de la identidad Sebastián Bayona"
      camera={{ position: [0, 0, compact ? 9.0 : 7.6], fov: 45, near: .1, far: 45 }}
      dpr={[1, compact ? 1.2 : 1.5]}
      frameloop={!active || reducedMotion ? 'demand' : 'always'}
      gl={{ antialias: !compact, alpha: true, powerPreference: 'low-power' }}
      style={{ touchAction: 'pan-y' }}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[4, 6, 8]} intensity={3.5} color="#ffffff" />
      <directionalLight position={[-5, -3, 5]} intensity={2} color="#ffffff" />
      <pointLight position={[0, 0, 4]} intensity={18} color="#dfff00" distance={12} />
      <Orbit active={active} reducedMotion={reducedMotion} />
      <OrbitControls enablePan={false} enableZoom={false} enableDamping={!reducedMotion} dampingFactor={.09} rotateSpeed={.44} />
    </Canvas>
  )
}
