import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Compass, MoveUpRight } from 'lucide-react'
import { trackEvent } from '../lib/analytics/analytics.js'
import { whatsAppLink } from '../config/site.config.js'
import './home-v9.css'

const JourneyScene = lazy(() => import('../components/home/BayonaJourneyScene.jsx'))

const CHAPTERS = [
  {
    id: 'origen', number: '01', meta: 'THE ENTRY / EL ORIGEN', kicker: 'SEBASTIÁN BAYONA PRESENTA',
    lines: ['NO MIRES', 'LA WEB.', 'ATRAVIÉSALA.'],
    description: 'Esto no es una página para mirar desde fuera. Es una invitación a descubrir lo que tu cuerpo puede llegar a hacer.',
    action: 'INICIAR EL VIAJE', next: 'fuerza',
  },
  {
    id: 'fuerza', number: '02', meta: 'YOUR POWER / LA FUERZA', kicker: 'CAPÍTULO 02 / POTENCIAL',
    lines: ['DESPIERTA', 'TU', 'FUERZA.'],
    description: 'Un plan con criterio. Técnica, constancia y fuerza que se construye paso a paso. Entrenamiento personal con dirección.',
    action: 'CONOCE LOS PROGRAMAS', href: '/programs',
  },
  {
    id: 'parkour', number: '03', meta: 'FREEDOM / EL MOVIMIENTO', kicker: 'CAPÍTULO 03 / LIBERTAD',
    lines: ['EL MUNDO', 'ES TU', 'TERRENO.'],
    description: 'Parkour es aprender a mirar diferente: explorar, superar obstáculos y controlar cada movimiento con confianza.',
    action: 'EXPLORAR PARKOUR LAB', href: '/parkour-academy',
  },
  {
    id: 'evolucion', number: '04', meta: 'EVOLVE / EL MÉTODO', kicker: 'CAPÍTULO 04 / EVOLUCIÓN',
    lines: ['ENTIENDE.', 'ENTRENA.', 'EVOLUCIONA.'],
    description: 'Ciencia del entrenamiento, recursos y un ecosistema digital para dar sentido a cada paso. Sin promesas vacías.',
    action: 'DESCUBRIR BAYONA+', href: '/app',
  },
  {
    id: 'conexion', number: '05', meta: 'YOUR NEXT MOVE / EL COMIENZO', kicker: 'CAPÍTULO 05 / CONEXIÓN',
    lines: ['EL VIAJE', 'AHORA ES', 'TUYO.'],
    description: 'De Colombia a España. Una misma convicción: moverse con libertad y progresar con un método hecho para personas.',
    action: 'HABLAR CON SEBASTIÁN',
    external: true,
  },
]

const WHATSAPP = whatsAppLink('Hola, Sebastián. He recorrido la experiencia 3D BAYONA y quiero conocer las opciones de entrenamiento personal, disponibilidad y condiciones.')

class JourneyErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function ScreenFallback() {
  return (
    <div className="v9-screen-fallback" role="img" aria-label="Representación gráfica de la identidad BAYONA y sus cinco capítulos">
      <div className="v9-screen-fallback__orbit" />
      <div className="v9-screen-fallback__mark">SB</div>
      <span>BAYONA / HUMAN MOVEMENT STUDIO</span>
    </div>
  )
}

export default function HomeV9() {
  const pageRef = useRef(null)
  const progressRef = useRef(0)
  const lastStageRef = useRef(0)
  const [chapter, setChapter] = useState(0)
  const [available3d, setAvailable3d] = useState(false)
  const [show3d, setShow3d] = useState(true)
  const [motionReduced, setMotionReduced] = useState(false)

  useEffect(() => {
    document.body.classList.add('bayona-v9-active')
    let context = false
    try {
      const canvas = document.createElement('canvas')
      context = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
    } catch { context = false }
    setAvailable3d(context)
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setMotionReduced(media.matches)
    const onMotion = () => setMotionReduced(media.matches)
    media.addEventListener?.('change', onMotion)

    let scheduled = false
    function updateProgress() {
      scheduled = false
      if (!pageRef.current) return
      const rect = pageRef.current.getBoundingClientRect()
      const chapterHeight = Math.max(1, window.innerHeight)
      const value = Math.max(0, Math.min(1, -rect.top / (chapterHeight * (CHAPTERS.length - 1))))
      progressRef.current = value
      // One full viewport per chapter, snapping to nearest stage in the HUD.
      const current = Math.max(0, Math.min(CHAPTERS.length - 1, Math.round(value * (CHAPTERS.length - 1))))
      if (current !== lastStageRef.current) {
        lastStageRef.current = current
        setChapter(current)
      }
    }
    function onScroll() {
      if (scheduled) return
      scheduled = true
      window.requestAnimationFrame(updateProgress)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateProgress()
    return () => {
      document.body.classList.remove('bayona-v9-active')
      media.removeEventListener?.('change', onMotion)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const jumpTo = useCallback((id) => {
    const target = document.getElementById('v9-' + id)
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    trackEvent('v9_chapter_navigation', { chapter: id })
  }, [])

  const toggleGraphics = () => {
    setShow3d(old => !old)
    trackEvent('v9_graphics_toggle', { enabled: !show3d })
  }

  return (
    <div className="bayona-v9" id="contenido-principal" ref={pageRef}>
      <div className="v9-world" data-3d-active={available3d && show3d ? 'true' : 'false'}>
        {available3d && show3d ? (
          <JourneyErrorBoundary fallback={<ScreenFallback />}>
            <Suspense fallback={<ScreenFallback />}>
              <JourneyScene progressRef={progressRef} reducedMotion={motionReduced} />
            </Suspense>
          </JourneyErrorBoundary>
        ) : <ScreenFallback />}
        <div className="v9-world__shade" />
        <div className="v9-world__grain" aria-hidden="true" />
      </div>

      <div className="v9-interface" aria-label="Navegación de la experiencia 3D">
        <div className="v9-interface__left">
          <span className="v9-live"><i aria-hidden="true" /> EXPERIENCIA {available3d && show3d ? '3D EN VIVO' : 'LIGERA'}</span>
          <span className="v9-interface__chapter">{CHAPTERS[chapter].number} / 05 — {CHAPTERS[chapter].meta}</span>
        </div>
        <div className="v9-interface__right">
          <button type="button" className="v9-graphics-toggle" onClick={toggleGraphics} disabled={!available3d}
            aria-label={show3d ? 'Desactivar efectos 3D' : 'Activar efectos 3D'}
            aria-pressed={available3d && show3d}>
            {available3d && show3d ? '3D ON' : '3D OFF'}
          </button>
          <Link to="/programs" className="v9-skip" onClick={() => trackEvent('v9_skip_to_programs')}>IR A ENTRENAMIENTO <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </div>

      <nav className="v9-rail" aria-label="Capítulos del viaje">
        {CHAPTERS.map((item, index) => (
          <button key={item.id} type="button" aria-label={'Ir al capítulo ' + item.number + ': ' + item.meta}
            aria-current={index === chapter ? 'step' : undefined}
            className={index === chapter ? 'v9-rail__step is-current' : 'v9-rail__step'}
            onClick={() => jumpTo(item.id)} title={item.meta}>
            <span>{item.number}</span><i aria-hidden="true" />
          </button>
        ))}
      </nav>

      <div className="v9-chapters">
        {CHAPTERS.map((item, index) => (
          <section className={'v9-chapter v9-chapter--' + index} id={'v9-' + item.id}
            key={item.id} aria-labelledby={'v9-title-' + item.id}>
            {index === 0 ? <span id="empieza" className="v9-entry-anchor" aria-hidden="true" /> : null}
            <div className="v9-chapter__content">
              <div className="v9-chapter__kicker"><span className="v9-flare" aria-hidden="true" /> {item.kicker}</div>
              {index === 0 ? (
                <h1 id={'v9-title-' + item.id} className="v9-chapter__heading" aria-label={item.lines.join(' ')}>
                  {item.lines.map((line, i) => <span className={i === 2 ? 'v9-chapter__highlight' : ''} key={line}>{line}</span>)}
                </h1>
              ) : (
                <h2 id={'v9-title-' + item.id} className="v9-chapter__heading" aria-label={item.lines.join(' ')}>
                  {item.lines.map((line, i) => <span className={i === 2 ? 'v9-chapter__highlight' : ''} key={line}>{line}</span>)}
                </h2>
              )}
              <p className="v9-chapter__description">{item.description}</p>
              <div className="v9-chapter__actions">
                {item.external ? (
                  <a className="v9-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackEvent('v9_contact_whatsapp')}>
                    {item.action} <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                ) : item.href ? (
                  <Link className="v9-cta" to={item.href} onClick={() => trackEvent('v9_chapter_cta', { chapter: item.id })}>
                    {item.action} <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                ) : (
                  <button className="v9-cta" type="button" onClick={() => jumpTo(item.next)}>
                    {item.action} <ArrowDown size={19} aria-hidden="true" />
                  </button>
                )}
                {index < CHAPTERS.length - 1 ? (
                  <button className="v9-next" type="button" onClick={() => jumpTo(CHAPTERS[index + 1].id)}>
                    SIGUIENTE CAPÍTULO <ChevronDown size={18} aria-hidden="true" />
                  </button>
                ) : <button className="v9-next" type="button" onClick={() => jumpTo('origen')}>REPETIR VIAJE <Compass size={18} aria-hidden="true" /></button>}
              </div>
              <div className="v9-chapter__folio"><span>SEBASTIÁN BAYONA / HUMAN MOVEMENT STUDIO</span><strong>0{index + 1} — 05</strong></div>
            </div>
          </section>
        ))}
      </div>

      <footer className="v9-end" id="v9-recursos">
        <div className="v9-end__title">
          <div className="v9-end__eyebrow"><span className="v9-flare" /> MÁS ALLÁ DEL VIAJE</div>
          <h2>EL MOVIMIENTO<br /><em>CONTINÚA.</em></h2>
          <p>Tu viaje 3D es el comienzo. Entra en los programas reales, accede a recursos gratuitos o conoce la aplicación BAYONA+.</p>
        </div>
        <div className="v9-end__links">
          <Link to="/programs" onClick={() => trackEvent('v9_end_programs')}>ENTRENAMIENTO PERSONAL <MoveUpRight size={23} aria-hidden="true" /></Link>
          <Link to="/parkour-academy" onClick={() => trackEvent('v9_end_parkour')}>PARKOUR LAB <MoveUpRight size={23} aria-hidden="true" /></Link>
          <Link to="/resources" onClick={() => trackEvent('v9_end_resources')}>RECURSOS GRATIS <MoveUpRight size={23} aria-hidden="true" /></Link>
          <Link to="/app" onClick={() => trackEvent('v9_end_app')}>BAYONA+ / APP <MoveUpRight size={23} aria-hidden="true" /></Link>
        </div>
        <div className="v9-end__foot"><span>COLOMBIA × ESPAÑA</span><span>DONDE LA CIENCIA SE ENCUENTRA CON EL MOVIMIENTO</span><Link to="/about">CONOCE MI HISTORIA <ArrowRight size={14} aria-hidden="true" /></Link></div>
      </footer>
    </div>
  )
}
