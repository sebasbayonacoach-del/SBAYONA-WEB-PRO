import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'

const ACID = '#c9ae84'
const SILVER = '#f0e9df'
const BLUE = '#a5b0b0'

function StarCorridor({ compact }) {
  const count = compact ? 310 : 780
  const coordinates = useMemo(() => {
    let seed = 891223
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }
    const result = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const t = random() * Math.PI * 2
      const r = 3.7 + random() * 14
      result[i * 3] = Math.cos(t) * r
      result[i * 3 + 1] = Math.sin(t) * r
      result[i * 3 + 2] = 15 - random() * 95
    }
    return result
  }, [count])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[coordinates, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#d9c8ac" size={compact ? .035 : .026} sizeAttenuation transparent opacity={.78} depthWrite={false} />
    </points>
  )
}

function PassageRibs({ compact }) {
  const passages = useMemo(() => {
    const total = compact ? 32 : 46
    return Array.from({ length: total }, (_, i) => ({
      z: 5 - i * (compact ? 3.0 : 2.05),
      rotation: i * .12,
      width: 4.65 + Math.sin(i * 1.55) * .18,
      vibrant: i % 7 === 0,
    }))
  }, [compact])
  return (
    <group>
      {passages.map((rib, i) => (
        <group key={i} position={[0, .05, rib.z]} rotation={[0, 0, rib.rotation]}>
          <mesh>
            <torusGeometry args={[rib.width, rib.vibrant ? .036 : .011, 7, 92]} />
            <meshBasicMaterial
              color={rib.vibrant ? ACID : '#65615c'} transparent opacity={rib.vibrant ? .62 : .26}
              depthWrite={false}
            />
          </mesh>
          {rib.vibrant ? (
            <mesh rotation={[0, .09, 0]}>
              <torusGeometry args={[rib.width - .13, .008, 6, 90]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={.48} depthWrite={false} />
            </mesh>
          ) : null}
        </group>
      ))}
    </group>
  )
}

function ChromeMark({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale} rotation={[.22, -.30, -.28]}>
      <mesh>
        <torusGeometry args={[2.8, .075, 12, 118]} />
        <meshStandardMaterial color={SILVER} metalness={.95} roughness={.10} emissive="#657672" emissiveIntensity={.18} />
      </mesh>
      <mesh rotation={[.76, .35, .55]}>
        <torusGeometry args={[2.35, .11, 12, 118]} />
        <meshBasicMaterial color={ACID} transparent opacity={.9} />
      </mesh>
      <mesh rotation={[1.15, -.5, .15]}>
        <torusGeometry args={[2.03, .025, 9, 110]} />
        <meshBasicMaterial color="#cfd9d4" transparent opacity={.6} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshStandardMaterial color="#9faeaa" metalness={.96} roughness={.12} flatShading />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <octahedronGeometry args={[.68, 0]} />
        <meshStandardMaterial color="#ffffff" metalness={.65} roughness={.22} emissive="#d9b78c" emissiveIntensity={.32} />
      </mesh>
    </group>
  )
}

function PowerCore({ reducedMotion }) {
  const spin = useRef(null)
  useFrame(({ clock }, dt) => {
    if (spin.current && !reducedMotion) {
      spin.current.rotation.y += Math.min(dt,.06) * .12
      spin.current.rotation.x = Math.sin(clock.elapsedTime * .15) * .14
    }
  })
  return (
    <group position={[1.45, 0, -24]}>
      <group ref={spin}>
        <mesh rotation={[.45, -.25, .4]}>
          <torusKnotGeometry args={[1.55, .28, 180, 12, 2, 5]} />
          <meshStandardMaterial color="#cfd6d5" metalness={1} roughness={.15} />
        </mesh>
        <mesh rotation={[.5, 1.05, .3]}>
          <torusGeometry args={[2.85, .052, 10, 128]} />
          <meshBasicMaterial color={ACID} />
        </mesh>
        <mesh rotation={[1.1, -.3, .7]}>
          <torusGeometry args={[2.45, .012, 8, 128]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={.68} depthWrite={false} />
        </mesh>
        {Array.from({ length: 10 }, (_, i) => {
          const angle = i * Math.PI * 2 / 10
          return (
            <mesh key={i} position={[Math.cos(angle) * 3.35, Math.sin(angle) * 3.35, Math.sin(angle * 2) * .32]} rotation={[angle * .4, angle * .3, -angle]}>
              <octahedronGeometry args={[i % 3 === 0 ? .43 : .22, 0]} />
              <meshStandardMaterial color={i % 3 === 0 ? ACID : '#b9c9c4'} metalness={.76} roughness={.24} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

function ParkourArchitecture() {
  const frames = useMemo(() => Array.from({length: 9}, (_, i) => ({
    x: -1.5 + Math.sin(i * 1.45) * 2.7,
    y: -2.6 + i * .57,
    z: -36 + i * .30,
    s: 1.1 + (i % 3) * .38,
  })), [])
  return (
    <group position={[1.65, 0, 0]}>
      <group position={[0, 0, -36]} rotation={[.12, .28, -.16]}>
        <mesh>
          <torusGeometry args={[3.18, .032, 9, 120]} />
          <meshBasicMaterial color={ACID} transparent opacity={.65} />
        </mesh>
        <mesh rotation={[Math.PI / 2, .2, .3]}>
          <torusGeometry args={[2.5, .012, 8, 110]} />
          <meshBasicMaterial color="#dce4e1" transparent opacity={.7} depthWrite={false} />
        </mesh>
      </group>
      {frames.map((s, i) => (
        <group key={i} position={[s.x, s.y, s.z]}>
          <mesh scale={[s.s * 1.3, .18, s.s * .82]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={i % 3 === 0 ? ACID : '#a9b5b2'} metalness={.75} roughness={.18} />
          </mesh>
          <mesh rotation={[0, 0, i * .12]}>
            <boxGeometry args={[s.s * 1.34, s.s * 1.45, .045]} />
            <meshBasicMaterial color="#c5dbd2" wireframe transparent opacity={.43} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function EvolutionField() {
  const field = useRef(null)
  useFrame(({ clock }, dt) => {
    if (!field.current) return
    field.current.rotation.y += Math.min(dt, .06) * .10
    field.current.rotation.z = Math.sin(clock.elapsedTime * .22) * .11
  })
  return (
    <group position={[1.6, 0, -48]}>
      <group ref={field}>
        <mesh>
          <icosahedronGeometry args={[2.42, 3]} />
          <meshBasicMaterial color="#afcbc0" wireframe transparent opacity={.24} depthWrite={false} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.17, 1]} />
          <meshStandardMaterial color="#e2ece4" metalness={.85} roughness={.17} flatShading />
        </mesh>
        <mesh rotation={[.5, -.8, .26]}>
          <torusGeometry args={[3.2, .047, 9, 140]} />
          <meshBasicMaterial color={ACID} />
        </mesh>
        <mesh rotation={[1.15, .55, -.2]}>
          <torusGeometry args={[2.83, .016, 7, 140]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={.74} depthWrite={false} />
        </mesh>
        <mesh rotation={[-.18, -.4, .44]}>
          <torusGeometry args={[2.95, .009, 7, 140]} />
          <meshBasicMaterial color={BLUE} transparent opacity={.6} depthWrite={false} />
        </mesh>
      </group>
    </group>
  )
}

function FinalGateway() {
  return (
    <group position={[1.55, .1, -72]}>
      <mesh rotation={[.18, -.30, 0]}>
        <torusGeometry args={[3.15, .24, 16, 160]} />
        <meshStandardMaterial color="#e5ded4" metalness={.93} roughness={.12} emissive="#c6ad87" emissiveIntensity={.15} />
      </mesh>
      <mesh rotation={[.18, -.3, 0]}>
        <torusGeometry args={[2.86, .10, 10, 154]} />
        <meshBasicMaterial color={ACID} />
      </mesh>
      <mesh rotation={[.1, -.28, .4]}>
        <torusGeometry args={[2.45, .012, 7, 140]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={.83} depthWrite={false} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[1.24, 0]} />
        <meshStandardMaterial color="#e5dbce" metalness={.88} roughness={.14} emissive="#aa8b64" emissiveIntensity={.24} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <octahedronGeometry args={[.7, 0]} />
        <meshBasicMaterial color="#c9ae84" transparent opacity={.75} />
      </mesh>
    </group>
  )
}


/** Atelier of precision: three platinum-gold gyroscopes around a polished center. */
function PrecisionSalon() {
  const ref = useRef(null)
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = Math.sin(clock.elapsedTime * .13) * .14
  })
  return (
    <group position={[1.5, 0, -12]}>
      <group ref={ref} rotation={[.4, -.35, .1]}>
        <mesh>
          <sphereGeometry args={[1.15, 32, 24]} />
          <meshStandardMaterial color="#dbd6cd" metalness={.96} roughness={.10} />
        </mesh>
        <mesh rotation={[.7, .18, .2]}>
          <torusGeometry args={[2.8, .048, 10, 140]} />
          <meshStandardMaterial color={ACID} metalness={.79} roughness={.16} />
        </mesh>
        <mesh rotation={[1.19, -.65, .4]}>
          <torusGeometry args={[2.35, .035, 8, 130]} />
          <meshStandardMaterial color="#eee5d9" metalness={.91} roughness={.12} />
        </mesh>
        <mesh rotation={[-.19, .9, .8]}>
          <torusGeometry args={[2.05, .02, 8, 130]} />
          <meshBasicMaterial color="#fff4e3" transparent opacity={.75} />
        </mesh>
      </group>
    </group>
  )
}

/** Museum architecture: a series of understated stone-gold columns and vaults. */
function GalleryArchitecture({ compact }) {
  const bays = compact ? 6 : 8
  return (
    <group>
      {Array.from({ length: bays }, (_, i) => {
        const z = -8 - i * 10
        return (
          <group key={i} position={[1.5, 0, z]}>
            {[-6.3, 6.3].map(x => (
              <group key={x} position={[x, -2.0, 0]}>
                <mesh>
                  <cylinderGeometry args={[.18, .23, 7.2, 12]} />
                  <meshStandardMaterial color="#7f7a72" metalness={.3} roughness={.47} />
                </mesh>
                <mesh position={[0, 3.54, 0]}>
                  <cylinderGeometry args={[.42, .20, .18, 12]} />
                  <meshStandardMaterial color="#c9b797" metalness={.7} roughness={.2} />
                </mesh>
                <mesh position={[0, -3.58, 0]}>
                  <boxGeometry args={[.85, .28, .85]} />
                  <meshStandardMaterial color="#8f8577" metalness={.4} roughness={.32} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 2.55, 0]} rotation={[0, 0, 0]}>
              <torusGeometry args={[6.3, .035, 8, 72, Math.PI]} />
              <meshBasicMaterial color="#aa9678" transparent opacity={.48} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

/** The fifth salon: monumental geometric portal in brushed champagne metal. */
function MaisonSalon() {
  return (
    <group position={[1.55, 0, -60]} rotation={[.15, -.2, 0]}>
      <mesh>
        <torusGeometry args={[3.1, .17, 16, 150]} />
        <meshStandardMaterial color="#cbb89c" metalness={.85} roughness={.19} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, .35]}>
        <torusGeometry args={[2.6, .045, 10, 140]} />
        <meshStandardMaterial color="#f4eee5" metalness={.9} roughness={.12} />
      </mesh>
      <mesh rotation={[1.1, -.4, .6]}>
        <torusGeometry args={[2.23, .019, 8, 150]} />
        <meshBasicMaterial color={ACID} transparent opacity={.78} />
      </mesh>
      <mesh>
        <dodecahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial color="#ddccaf" metalness={.93} roughness={.15} flatShading />
      </mesh>
    </group>
  )
}

function CameraTravel({ progressRef, reducedMotion, compact }) {
  const first = useRef(true)
  useFrame(({ camera, clock }, delta) => {
    const progress = Math.min(1, Math.max(0, progressRef.current))
    const z = 9 - progress * 72
    const x = Math.sin(progress * Math.PI * 3.1) * (compact ? .25 : .67)
    const y = Math.sin(progress * Math.PI * 3.8) * (compact ? .16 : .35)
    const factor = first.current || reducedMotion ? 1 : 1 - Math.exp(-Math.min(delta,.07) * 3.6)
    camera.position.x = MathUtils.lerp(camera.position.x, x, factor)
    camera.position.y = MathUtils.lerp(camera.position.y, y, factor)
    camera.position.z = MathUtils.lerp(camera.position.z, z, factor)
    camera.lookAt(compact ? .45 : 1.25, .05, camera.position.z - 13)
    if (!reducedMotion && !compact) camera.rotation.z += Math.sin(clock.elapsedTime * .12) * .00012
    first.current = false
  })
  return null
}

export default function BayonaJourneyScene({ progressRef, reducedMotion = false }) {
  const compact = typeof window !== 'undefined' && window.innerWidth <= 760
  return (
    <Canvas
      aria-label="Viaje tridimensional por cinco escenarios del universo BAYONA"
      camera={{ position: [0, 0, 9], fov: compact ? 58 : 51, near: .1, far: 140 }}
      dpr={[1, compact ? 1.15 : 1.55]}
      gl={{ antialias: !compact, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
      frameloop="always"
      style={{ width:'100%', height:'100%', touchAction:'pan-y' }}
    >
      <color attach="background" args={['#090a0a']} />
      <fog attach="fog" args={['#090a0a', 11, 34]} />
      <ambientLight intensity={1.5} color="#efe3d5" />
      <directionalLight position={[5, 6, 7]} intensity={3.5} color="#ffffff" />
      <directionalLight position={[-6, -1, 7]} intensity={2.2} color="#c8b79c" />
      <pointLight position={[1.5, 1, 1]} intensity={26} color="#c9ae84" distance={17} />
      <pointLight position={[1.5, 2, -24]} intensity={25} color="#fff3e3" distance={18} />
      <pointLight position={[1.5, -1, -36]} intensity={20} color="#c9ae84" distance={16} />
      <pointLight position={[1.5, 2, -48]} intensity={25} color="#e6c6a9" distance={19} />
      <pointLight position={[1.5, 0, -72]} intensity={35} color="#c9ae84" distance={20} />
      <StarCorridor compact={compact} />
      <PassageRibs compact={compact} />
      <gridHelper args={[95, 29, '#78634c', '#292420']} position={[0, -6.1, -35]} />
      <GalleryArchitecture compact={compact} />
      <ChromeMark position={[1.5, 0, 0]} />
      <PrecisionSalon />
      <PowerCore reducedMotion={reducedMotion} />
      <ParkourArchitecture />
      <EvolutionField />
      <MaisonSalon />
      <FinalGateway />
      <CameraTravel progressRef={progressRef} reducedMotion={reducedMotion} compact={compact} />
    </Canvas>
  )
}
