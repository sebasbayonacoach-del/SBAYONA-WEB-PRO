import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import { trackEvent } from '../../lib/analytics/analytics.js'

const Scene = lazy(() => import('./HeroV7Scene.jsx'))
const MODES = [
  { code: '01', label: 'ÓRBITA', detail: 'CONTROL' },
  { code: '02', label: 'IMPULSO', detail: 'FUERZA' },
  { code: '03', label: 'FLUJO', detail: 'LIBERTAD' },
]

function WebGLFallback() {
  return (
    <div className="web7-hero__fallback" aria-hidden="true">
      <span className="web7-hero__fallback-ring web7-hero__fallback-ring--one" />
      <span className="web7-hero__fallback-ring web7-hero__fallback-ring--two" />
      <span className="web7-hero__fallback-core">B<span>7</span></span>
    </div>
  )
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) {
    // Degradación aislada: si WebGL falla no se pierde el contenido comercial.
    if (import.meta.env.DEV) console.warn('[BAYONA 7] WebGL fallback', error)
  }
  render() {
    return this.state.failed ? <WebGLFallback /> : this.props.children
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Mismo orden y composición desktop/móvil. Los breakpoints reducen escala,
 * no sustituyen el diseño ni intercambian la posición del titular y el 3D.
 */
export default function HeroV7() {
  const [mode, setMode] = useState(0)
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(true)
  const sceneRef = useRef(null)
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    setEnabled(supportsWebGL())
    if (!sceneRef.current || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: .02 })
    observer.observe(sceneRef.current)
    return () => observer.disconnect()
  }, [])

  const switchMode = (index) => {
    setMode(index)
    trackEvent('studio_home_3d_mode', { mode: MODES[index].label, source: 'hero' })
  }

  return (
    <section className="atelier-hero web7-hero" id="inicio" aria-labelledby="atelier-hero-title">
      <div className="web7-hero__grid-lines" aria-hidden="true" />
      <div className="atelier-frame web7-hero__frame">
        <div className="web7-hero__top">
          <span className="web7-hero__mark" aria-hidden="true">B<span>7</span></span>
          <span className="atelier-kicker">SEBASTIÁN BAYONA <i aria-hidden="true" /> HUMAN MOVEMENT STUDIO</span>
          <span className="atelier-edition">COLOMBIA × ESPAÑA</span>
        </div>

        <div className="web7-hero__stage">
          <div className="web7-hero__copy">
            <p className="atelier-hero__eyebrow">DONDE LA CIENCIA SE ENCUENTRA CON EL MOVIMIENTO</p>
            <h1 id="atelier-hero-title"><span className="atelier-hero__person">SEBASTIÁN</span><em>BAYONA.</em></h1>
            <p className="atelier-hero__subhead">EL ARTE DE MOVERTE</p>
            <p className="atelier-hero__summary">Entrenamiento con dirección. Parkour, fuerza y progreso real, de Colombia a España.</p>
            <div className="atelier-hero__actions">
              <a className="atelier-button atelier-button--light" href="#ediciones" onClick={() => trackEvent('studio_home_market_hero', { source: 'home_3d' })}>
                EXPERIENCIAS <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="atelier-text-link" href="#regalos-gratis" onClick={() => trackEvent('studio_home_free_hero', { source: 'home_3d' })}>
                RECURSOS GRATIS <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="atelier-hero__value-proof">GUÍAS GRATIS <span>·</span> PLAN DE 30 DÍAS <span>·</span> SIN REGISTRO</p>
          </div>

          <div className="web7-hero__visual" aria-label="Motor visual de movimiento interactivo">
            <div className="web7-hero__visual-top">
              <span>ENGINE / 007</span>
              <span className="web7-hero__live"><i aria-hidden="true" /> THREE.D / LIVE</span>
            </div>
            <div className="web7-hero__scene" ref={sceneRef}>
              <div className="web7-hero__scene-grid" aria-hidden="true" />
              {enabled ? (
                <SceneErrorBoundary>
                  <Suspense fallback={<WebGLFallback />}>
                    <Scene mode={mode} reducedMotion={reducedMotion} active={active} />
                  </Suspense>
                </SceneErrorBoundary>
              ) : <WebGLFallback />}
              <span className="web7-hero__axis web7-hero__axis--top" aria-hidden="true">+Y</span>
              <span className="web7-hero__axis web7-hero__axis--bottom" aria-hidden="true">X / Z</span>
            </div>
            <div className="web7-hero__viewer-footer">
              <span>ARRASTRA PARA GIRAR</span>
              <span>OBJETO 3D / {MODES[mode].detail}</span>
            </div>
            <div className="web7-hero__modes" role="group" aria-label="Elegir experiencia tridimensional">
              {MODES.map((item, index) => (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={mode === index}
                  onClick={() => switchMode(index)}
                  className={mode === index ? 'web7-hero__mode is-active' : 'web7-hero__mode'}
                >
                  <span>{item.code}</span><strong>{item.label}</strong><MoveUpRight size={12} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="web7-hero__bottom">
          <span>ES / CO · ENTRENAMIENTO ONLINE · PARKOUR</span>
          <span className="web7-hero__rule" aria-hidden="true" />
          <a href="#manifiesto">DESCUBRE EL MÉTODO <ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
