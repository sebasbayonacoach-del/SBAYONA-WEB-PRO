import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Compass, MoveUpRight, Pause, Play, RotateCcw } from 'lucide-react'
import { trackEvent } from '../lib/analytics/analytics.js'
import { whatsAppLink } from '../config/site.config.js'
import './home-v10.css'

const GrandTourScene = lazy(() => import('../components/home/BayonaGrandTourScene.jsx'))

const DURATION_MS = 120000
const CHAPTERS = [
  { id: 'prologo', number: '01', meta: 'LE PROLOGUE / EL ORIGEN',
    kicker: 'BAYONA — MAISON DU MOUVEMENT', lines: ['EL ARTE', 'DE', 'MOVERTE.'],
    description: 'Una visita privada por un universo donde la ciencia se encuentra con el movimiento. Siete espacios, una visión: explorar todo lo que puedes llegar a ser.',
    action: 'INICIAR VISITA PRIVADA', next: 'precision', detail: 'SEBASTIÁN BAYONA · COLOMBIA × ESPAÑA' },
  { id: 'precision', number: '02', meta: 'L’ART DU DÉTAIL / LA PRECISIÓN',
    kicker: 'SALÓN I — LA PRECISIÓN', lines: ['TODO', 'EMPIEZA', 'EN EL DETALLE.'],
    description: 'La técnica no es un lujo. Es el fundamento. Cada decisión, cada gesto y cada repetición merecen intención y un método.',
    action: 'DESCUBRIR EL MÉTODO', href: '/about', detail: '01 / EL CONOCIMIENTO' },
  { id: 'fuerza', number: '03', meta: 'LA FORCE / LA FUERZA',
    kicker: 'SALÓN II — LA FUERZA', lines: ['LA FUERZA', 'TIENE', 'FORMA.'],
    description: 'Entrenamiento personal para desarrollar capacidad real. Un plan pensado para tu cuerpo, tu ritmo y la persona que quieres construir.',
    action: 'VER PROGRAMAS DE ENTRENAMIENTO', href: '/programs', detail: '02 / ENTRENAMIENTO PERSONAL' },
  { id: 'parkour', number: '04', meta: 'LA LIBERTÉ / EL MOVIMIENTO',
    kicker: 'SALÓN III — LA LIBERTAD', lines: ['LA LIBERTAD', 'SE', 'ENTRENA.'],
    description: 'Un lenguaje que transforma obstáculos en posibilidades. Explora el parkour como práctica de control, respeto y descubrimiento.',
    action: 'ENTRAR EN PARKOUR LAB', href: '/parkour-academy', detail: '03 / MOVIMIENTO Y PARKOUR' },
  { id: 'evolucion', number: '05', meta: 'L’ÉVOLUTION / EL MÉTODO',
    kicker: 'SALÓN IV — LA EVOLUCIÓN', lines: ['CIENCIA.', 'DISCIPLINA.', 'EVOLUCIÓN.'],
    description: 'El lujo verdadero está en lo esencial: comprender, progresar y sostener lo aprendido. Tu evolución no necesita artificios.',
    action: 'EXPLORAR BAYONA+', href: '/app', detail: '04 / PROGRESO CON DIRECCIÓN' },
  { id: 'origenes', number: '06', meta: 'DEUX MONDES / DOS ORÍGENES',
    kicker: 'SALÓN V — SIN FRONTERAS', lines: ['DOS', 'ORÍGENES.', 'UNA VISIÓN.'],
    description: 'Colombia y España se encuentran en una filosofía común: carácter, rigor y la convicción de que el movimiento nos conecta.',
    action: 'CONOCE MI HISTORIA', href: '/about', detail: '05 / COLOMBIA × ESPAÑA' },
  { id: 'final', number: '07', meta: 'VOTRE HISTOIRE / TU HISTORIA',
    kicker: 'EPÍLOGO — EL SIGUIENTE PASO', lines: ['EL SIGUIENTE', 'CAPÍTULO', 'ES TUYO.'],
    description: 'El viaje no termina aquí. Cuéntame qué te gustaría conseguir y exploraremos juntos el camino, las opciones y la disponibilidad.',
    action: 'HABLAR CON SEBASTIÁN', external: true, detail: 'LA EXPERIENCIA CONTINÚA CONTIGO' },
]
const formatClock = (milliseconds) => {
  const secs = Math.floor(milliseconds / 1000)
  return String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0')
}

// Layout-driven timeline: each salon may be taller than one viewport.
// Measure their real document positions so navigation, 3D camera and clock
// agree on phones and desktops, regardless of fonts or section content.
const salonStops = () => CHAPTERS.map((item, index) => {
  const element = document.getElementById('v10-' + item.id)
  return element ? element.getBoundingClientRect().top + window.scrollY : index * window.innerHeight
})

const journeyProgressAt = (position) => {
  const stops = salonStops()
  if (position <= stops[0]) return 0
  for (let i = 0; i < stops.length - 1; i += 1) {
    if (position < stops[i + 1]) {
      const span = Math.max(1, stops[i + 1] - stops[i])
      return (i + (position - stops[i]) / span) / (stops.length - 1)
    }
  }
  return 1
}

const scrollAtJourneyProgress = (progress) => {
  const stops = salonStops()
  const scaled = Math.min(1, Math.max(0, progress)) * (stops.length - 1)
  const index = Math.min(stops.length - 2, Math.floor(scaled))
  const fraction = scaled - index
  return stops[index] + (stops[index + 1] - stops[index]) * fraction
}

const WHATSAPP = whatsAppLink('Hola, Sebastián. He recorrido la visita privada BAYONA Grand Tour y quiero conocer las opciones de entrenamiento personal, disponibilidad y condiciones.')

class JourneyErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function ScreenFallback() {
  return (
    <div className="v10-screen-fallback" role="img" aria-label="Emblema BAYONA y siete salones arquitectónicos">
      <div className="v10-screen-fallback__orbit" />
      <div className="v10-screen-fallback__mark">SB</div>
      <span>BAYONA / HUMAN MOVEMENT STUDIO</span>
    </div>
  )
}

export default function HomeV9() {
  const pageRef = useRef(null)
  const progressRef = useRef(0)
  const lastStageRef = useRef(0)
  const [tourStatus, setTourStatus] = useState('idle')
  const tourStatusRef = useRef('idle')
  const [elapsedMs, setElapsedMs] = useState(0)
  const elapsedRef = useRef(0)
  const playAnchorRef = useRef(0)
  const playStartedRef = useRef(0)
  const rafRef = useRef(null)
  const [chapter, setChapter] = useState(0)
  const [available3d, setAvailable3d] = useState(false)
  const [show3d, setShow3d] = useState(true)
  const [motionReduced, setMotionReduced] = useState(false)

  useEffect(() => {
    document.body.classList.add('bayona-v10-active')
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
      const value = journeyProgressAt(window.scrollY)
      progressRef.current = value
      const current = Math.max(0, Math.min(CHAPTERS.length - 1, Math.round(value * (CHAPTERS.length - 1))))
      if (tourStatusRef.current !== 'playing') {
        const localTime = value * DURATION_MS
        if (Math.abs(elapsedRef.current - localTime) > 400) {
          elapsedRef.current = localTime
          setElapsedMs(localTime)
        }
      }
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
      document.body.classList.remove('bayona-v10-active')
      media.removeEventListener?.('change', onMotion)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const stopTour = useCallback((nextStatus = 'paused') => {
    if (tourStatusRef.current !== 'playing') return
    elapsedRef.current = Math.min(DURATION_MS, playAnchorRef.current + performance.now() - playStartedRef.current)
    setElapsedMs(elapsedRef.current)
    tourStatusRef.current = nextStatus
    setTourStatus(nextStatus)
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
  }, [])

  const playTour = useCallback(() => {
    if (motionReduced || tourStatusRef.current === 'playing') return
    if (tourStatusRef.current === 'complete') {
      window.scrollTo({ left: 0, top: scrollAtJourneyProgress(0), behavior: 'instant' })
      elapsedRef.current = 0
    } else {
      elapsedRef.current = journeyProgressAt(window.scrollY) * DURATION_MS
    }
    setElapsedMs(elapsedRef.current)
    playAnchorRef.current = elapsedRef.current
    playStartedRef.current = performance.now()
    tourStatusRef.current = 'playing'
    setTourStatus('playing')
    trackEvent('v10_grand_tour_play', { duration_seconds: 120 })
  }, [motionReduced])

  useEffect(() => {
    if (motionReduced && tourStatusRef.current === 'playing') stopTour()
  }, [motionReduced, stopTour])

  useEffect(() => {
    if (tourStatus !== 'playing') return undefined
    let lastUi = -1
    let lastScroll = -1
    const tick = (now) => {
      if (tourStatusRef.current !== 'playing') return
      const elapsed = Math.min(DURATION_MS, playAnchorRef.current + now - playStartedRef.current)
      elapsedRef.current = elapsed
      if (now - lastUi > 200 || elapsed >= DURATION_MS) {
        setElapsedMs(elapsed)
        lastUi = now
      }
      if (now - lastScroll > 32 || elapsed >= DURATION_MS) {
        lastScroll = now
        window.scrollTo({ left: 0, top: scrollAtJourneyProgress(elapsed / DURATION_MS), behavior: 'instant' })
      }
      if (elapsed >= DURATION_MS) {
        tourStatusRef.current = 'complete'
        setTourStatus('complete')
        trackEvent('v10_grand_tour_complete', { duration_seconds: 120 })
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    const manual = () => stopTour()
    const keys = (event) => {
      if (['ArrowDown', 'ArrowUp', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stopTour()
    }
    const hide = () => { if (document.hidden) stopTour() }
    window.addEventListener('wheel', manual, { passive: true })
    window.addEventListener('touchstart', manual, { passive: true })
    window.addEventListener('keydown', keys)
    document.addEventListener('visibilitychange', hide)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      window.removeEventListener('wheel', manual)
      window.removeEventListener('touchstart', manual)
      window.removeEventListener('keydown', keys)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [tourStatus, stopTour])

  const jumpTo = useCallback((id) => {
    stopTour()
    const target = document.getElementById('v10-' + id)
    if (!target) return
    // Manual chapter selection must land exactly on the requested salon.
    // The global smooth-scroll rule could leave the HUD on an adjacent salon.
    target.scrollIntoView({ behavior: 'instant', block: 'start' })
    const index = CHAPTERS.findIndex(item => item.id === id)
    if (index >= 0) {
      lastStageRef.current = index
      setChapter(index)
      elapsedRef.current = index / (CHAPTERS.length - 1) * DURATION_MS
      setElapsedMs(elapsedRef.current)
    }
    trackEvent('v10_chapter_navigation', { chapter: id })
  }, [stopTour])

  const toggleGraphics = () => {
    setShow3d(old => !old)
    trackEvent('v10_graphics_toggle', { enabled: !show3d })
  }

  return (
    <div className="bayona-v10" id="contenido-principal" ref={pageRef}>
      <div className="v10-world" data-3d-active={available3d && show3d ? 'true' : 'false'}>
        {available3d && show3d ? (
          <JourneyErrorBoundary fallback={<ScreenFallback />}>
            <Suspense fallback={<ScreenFallback />}>
              <GrandTourScene progressRef={progressRef} reducedMotion={motionReduced} />
            </Suspense>
          </JourneyErrorBoundary>
        ) : <ScreenFallback />}
        <div className="v10-world__shade" />
        <div className="v10-world__grain" aria-hidden="true" />
      </div>

      <div className="v10-interface" aria-label="Navegación de la experiencia 3D">
        <div className="v10-interface__left">
          <span className="v10-live"><i aria-hidden="true" /> MAISON DU MOUVEMENT · {available3d && show3d ? '3D' : 'LIGERA'}</span>
          <span className="v10-interface__chapter">{CHAPTERS[chapter].number} / 07 — {CHAPTERS[chapter].meta}</span>
        </div>
        <div className="v10-interface__right">
          <div className="v10-clock" aria-label="Duración de la visita guiada">
            <span>VISITA PRIVADA</span>
            <strong>{formatClock(elapsedMs)} <i>/ 02:00</i></strong>
          </div>
          <button type="button" className="v10-tour-toggle" disabled={motionReduced}
            onClick={tourStatus === 'playing' ? () => stopTour() : playTour}
            aria-label={motionReduced ? 'Visita guiada desactivada por preferencia de movimiento reducido' : tourStatus === 'playing' ? 'Pausar recorrido guiado' : tourStatus === 'complete' ? 'Repetir recorrido guiado de dos minutos' : 'Reproducir recorrido guiado de dos minutos'}
            aria-pressed={tourStatus === 'playing'}>
            {tourStatus === 'playing' ? <Pause size={15} aria-hidden="true" /> : tourStatus === 'complete' ? <RotateCcw size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            <span>{tourStatus === 'playing' ? 'PAUSAR' : tourStatus === 'complete' ? 'REPETIR' : 'REPRODUCIR'}</span>
          </button>
          <button type="button" className="v10-graphics-toggle" onClick={toggleGraphics} disabled={!available3d}
            aria-label={show3d ? 'Desactivar efectos 3D' : 'Activar efectos 3D'}
            aria-pressed={available3d && show3d}>
            {available3d && show3d ? '3D ON' : '3D OFF'}
          </button>
          <Link to="/programs" className="v10-skip" onClick={() => trackEvent('v10_skip_to_programs')}>ENTRENAR <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </div>

      <nav className="v10-rail" aria-label="Capítulos del viaje">
        {CHAPTERS.map((item, index) => (
          <button key={item.id} type="button" aria-label={'Ir al capítulo ' + item.number + ': ' + item.meta}
            aria-current={index === chapter ? 'step' : undefined}
            className={index === chapter ? 'v10-rail__step is-current' : 'v10-rail__step'}
            onClick={() => jumpTo(item.id)} title={item.meta}>
            <span>{item.number}</span><i aria-hidden="true" />
          </button>
        ))}
      </nav>

      <div className="v10-chapters">
        {CHAPTERS.map((item, index) => (
          <section className={'v10-chapter v10-chapter--' + index} id={'v10-' + item.id}
            key={item.id} aria-labelledby={'v10-title-' + item.id}>
            {index === 0 ? <span id="empieza" className="v10-entry-anchor" aria-hidden="true" /> : null}
            <div className="v10-chapter__content">
              <div className="v10-chapter__kicker"><span className="v10-flare" aria-hidden="true" /> {item.kicker}</div>
              {index === 0 ? (
                <h1 id={'v10-title-' + item.id} className="v10-chapter__heading" aria-label={item.lines.join(' ')}>
                  {item.lines.map((line, i) => <span className={i === 2 ? 'v10-chapter__highlight' : ''} key={line}>{line}</span>)}
                </h1>
              ) : (
                <h2 id={'v10-title-' + item.id} className="v10-chapter__heading" aria-label={item.lines.join(' ')}>
                  {item.lines.map((line, i) => <span className={i === 2 ? 'v10-chapter__highlight' : ''} key={line}>{line}</span>)}
                </h2>
              )}
              <p className="v10-chapter__description">{item.description}</p>
              <div className="v10-chapter__actions">
                {item.external ? (
                  <a className="v10-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackEvent('v10_contact_whatsapp')}>
                    {item.action} <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                ) : item.href ? (
                  <Link className="v10-cta" to={item.href} onClick={() => trackEvent('v10_chapter_cta', { chapter: item.id })}>
                    {item.action} <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                ) : (
                  <button className="v10-cta" type="button" onClick={motionReduced ? () => jumpTo(item.next) : playTour}>
                    {motionReduced ? 'EXPLORAR MANUALMENTE' : item.action} {motionReduced ? <ArrowDown size={19} aria-hidden="true" /> : <Play size={19} aria-hidden="true" />}
                  </button>
                )}
                {index < CHAPTERS.length - 1 ? (
                  <button className="v10-next" type="button" onClick={() => jumpTo(CHAPTERS[index + 1].id)}>
                    SIGUIENTE SALÓN <ChevronDown size={18} aria-hidden="true" />
                  </button>
                ) : <button className="v10-next" type="button" onClick={() => jumpTo('origen')}>VOLVER AL PRÓLOGO <Compass size={18} aria-hidden="true" /></button>}
              </div>
              <div className="v10-chapter__folio"><span>{item.detail}</span><strong>0{index + 1} — 07</strong></div>
            </div>
          </section>
        ))}
      </div>

      <footer className="v10-end" id="v10-recursos">
        <div className="v10-end__title">
          <div className="v10-end__eyebrow"><span className="v10-flare" /> MÁS ALLÁ DEL VIAJE</div>
          <h2>EL MOVIMIENTO<br /><em>CONTINÚA.</em></h2>
          <p>Tu viaje 3D es el comienzo. Entra en los programas reales, accede a recursos gratuitos o conoce la aplicación BAYONA+.</p>
        </div>
        <div className="v10-end__links">
          <Link to="/programs" onClick={() => trackEvent('v10_end_programs')}>ENTRENAMIENTO PERSONAL <MoveUpRight size={23} aria-hidden="true" /></Link>
          <Link to="/parkour-academy" onClick={() => trackEvent('v10_end_parkour')}>PARKOUR LAB <MoveUpRight size={23} aria-hidden="true" /></Link>
          <Link to="/resources" onClick={() => trackEvent('v10_end_resources')}>RECURSOS GRATIS <MoveUpRight size={23} aria-hidden="true" /></Link>
          <Link to="/app" onClick={() => trackEvent('v10_end_app')}>BAYONA+ / APP <MoveUpRight size={23} aria-hidden="true" /></Link>
        </div>
        <div className="v10-end__foot"><span>COLOMBIA × ESPAÑA</span><span>DONDE LA CIENCIA SE ENCUENTRA CON EL MOVIMIENTO</span><Link to="/about">CONOCE MI HISTORIA <ArrowRight size={14} aria-hidden="true" /></Link></div>
      </footer>
      <div className="v10-progress" role="progressbar" aria-label="Progreso de la visita privada" aria-valuemin={0} aria-valuemax={120} aria-valuenow={Math.floor(elapsedMs / 1000)}>
        <span style={{ transform: 'scaleX(' + Math.min(1, Math.max(0, elapsedMs / DURATION_MS)) + ')' }} />
      </div>
    </div>
  )
}
