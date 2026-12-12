import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import { trackEvent } from '../lib/analytics/analytics.js'
import { whatsAppLink } from '../config/site.config.js'
import BayonaRealArchive from '../components/home/BayonaRealArchive.jsx'
import { LandingMonthBuilder } from '../components/home/HomeValueLead.jsx'
import './home-v8.css'

const OrbitScene = lazy(() => import('../components/home/HeroV8Scene.jsx'))

const paths = [
  {
    number: '01',
    key: 'TRAIN',
    title: 'ENTRENAMIENTO',
    second: 'PERSONAL.',
    description: 'Entrena con una estrategia adaptada a tu punto de partida. Fuerza, técnica, seguimiento y progreso sostenible.',
    image: '/images/bayona-generated/home-pillar-build-1600.webp',
    imageAlt: 'Imagen conceptual de entrenamiento de fuerza y técnica',
    href: '/programs',
    label: 'VER ENTRENAMIENTO',
  },
  {
    number: '02',
    key: 'EXPLORE',
    title: 'PARKOUR',
    second: '& MOVIMIENTO.',
    description: 'Aprende a controlar tu cuerpo, explorar el espacio y desarrollar confianza paso a paso.',
    image: '/images/bayona-generated/parkour-hero-1600.webp',
    imageAlt: 'Imagen conceptual de práctica de parkour en un entorno urbano',
    href: '/parkour-academy',
    label: 'ENTRAR EN PARKOUR LAB',
  },
  {
    number: '03',
    key: 'EVOLVE',
    title: 'MOVILIDAD',
    second: '& BIENESTAR.',
    description: 'Recupera libertad de movimiento, gana capacidad física y construye hábitos que puedas mantener.',
    image: '/images/bayona-generated/home-method-1600.webp',
    imageAlt: 'Imagen conceptual de movilidad corporal',
    href: '/programs',
    label: 'DESCUBRIR EL MÉTODO',
  },
]

const steps = [
  { n: '01', title: 'ESCUCHAMOS.', body: 'Tu experiencia, tus objetivos, tu disponibilidad y el movimiento que hoy puedes hacer.' },
  { n: '02', title: 'CONSTRUIMOS.', body: 'Un plan progresivo con dirección. Sin copiar rutinas ni perseguir resultados irreales.' },
  { n: '03', title: 'EVOLUCIONAMOS.', body: 'Revisamos, aprendemos y ajustamos lo que haces según tu respuesta real.' },
]

const guides = [
  { code: '01 / GUÍA', title: 'TU PRIMER MES DE MOVIMIENTO', info: 'Una base práctica para volver a empezar.', href: '/downloads/sebastian-bayona/tu-primer-mes-de-movimiento.pdf' },
  { code: '02 / GUÍA', title: 'MOVERTE CADA DÍA', info: 'Ideas sencillas para construir constancia.', href: '/downloads/sebastian-bayona/moverte-cada-dia.pdf' },
  { code: '03 / KIT', title: 'TU PRIMERA SEMANA', info: 'Un punto de partida estructurado.', href: '/downloads/bayona-editorial/primera-semana.pdf' },
]

class OrbitBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function EmblemFallback() {
  return <div className="v8-emblem v8-emblem--fallback" aria-hidden="true"><span>SB</span></div>
}

function HeroArtwork() {
  const ref = useRef(null)
  const [capable, setCapable] = useState(false)
  const [active, setActive] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    try {
      const probe = document.createElement('canvas')
      setCapable(Boolean(probe.getContext('webgl2') || probe.getContext('webgl')))
    } catch { setCapable(false) }
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(query.matches)
    const update = () => setReducedMotion(query.matches)
    query.addEventListener?.('change', update)
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: .01 })
    if (ref.current) observer.observe(ref.current)
    return () => { observer.disconnect(); query.removeEventListener?.('change', update) }
  }, [])

  return (
    <div className="v8-art" ref={ref} aria-label="Emblema SB en un entorno tridimensional interactivo">
      <div className="v8-art__field" aria-hidden="true" />
      {capable && <OrbitBoundary fallback={<EmblemFallback />}>
        <Suspense fallback={null}><OrbitScene active={active} reducedMotion={reducedMotion} /></Suspense>
      </OrbitBoundary>}
      <div className="v8-art__monogram" aria-hidden="true">
        <span className="v8-art__initials">SB</span>
        <span className="v8-art__initials-shadow">SB</span>
      </div>
      <span className="v8-art__cross v8-art__cross--tl" aria-hidden="true">+</span>
      <span className="v8-art__cross v8-art__cross--br" aria-hidden="true">+</span>
      <span className="v8-art__caption v8-art__caption--top">OBJECT / SB-08</span>
      <span className="v8-art__caption v8-art__caption--bottom">MOVEMENT IN MOTION <i aria-hidden="true" /></span>
      <span className="v8-art__serial">08</span>
    </div>
  )
}

export default function HomeV8() {
  useEffect(() => {
    document.body.classList.add('bayona-v8-active')
    return () => document.body.classList.remove('bayona-v8-active')
  }, [])

  const whatsapp = whatsAppLink('Hola, Sebastián. He visto tu web BAYONA y me gustaría conocer tu entrenamiento online, disponibilidad y condiciones.')

  return (
    <div className="bayona-v8" id="contenido-principal">
      <section className="v8-hero" id="inicio" aria-labelledby="v8-title">
        <div className="v8-frame">
          <div className="v8-hero__meta">
            <span className="v8-meta__identity"><i aria-hidden="true" /> HUMAN MOVEMENT STUDIO</span>
            <span>BY SEBASTIÁN BAYONA</span>
            <span>ES / CO · EST. 2026</span>
          </div>
          <div className="v8-hero__layout">
            <div className="v8-hero__content">
              <div className="v8-hero__tag"><span className="v8-small-index">001 / MOVEMENT</span><span className="v8-signal" /></div>
              <h1 id="v8-title">NACISTE<br />PARA<br /><em>MOVERTE.</em></h1>
              <p className="v8-hero__summary">Soy Sebastián Bayona. Entrenamiento personal, fuerza y parkour con método, criterio y una idea: que tu cuerpo te abra posibilidades, no te ponga límites.</p>
              <div className="v8-hero__actions">
                <Link to="/programs" className="v8-btn v8-btn--acid" onClick={() => trackEvent('v8_hero_start', { destination: 'programs' })}>EMPEZAR A ENTRENAR <ArrowUpRight size={19} aria-hidden="true" /></Link>
                <Link to="/parkour-academy" className="v8-btn v8-btn--outline" onClick={() => trackEvent('v8_hero_parkour', { destination: 'parkour-academy' })}>VER PARKOUR LAB <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
              <p className="v8-hero__micro">ENTRENAMIENTO ONLINE <span>↗</span> COLOMBIA Y ESPAÑA</p>
            </div>
            <HeroArtwork />
          </div>
          <div className="v8-hero__foot">
            <span>EL ARTE DE MOVERTE <span className="v8-star">✳</span> LA CIENCIA DE PROGRESAR</span>
            <a href="#experiencias" aria-label="Deslizar hasta las experiencias">EXPLORA LA WEB <ArrowDownRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <div className="v8-ticker" aria-label="Disciplinas de entrenamiento y movimiento">
        <div className="v8-frame v8-ticker__track">
          <span>FUERZA</span><b>✳</b><span>CONTROL</span><b>✳</b><span>PARKOUR</span><b>✳</b><span>MOVILIDAD</span><b>✳</b><span>EVOLUCIÓN</span>
        </div>
      </div>

      <section className="v8-section v8-paths" id="experiencias" aria-labelledby="v8-paths-title">
        <div className="v8-frame">
          <div className="v8-section__eyebrow"><span>01 — EXPERIENCIAS</span><span>TRES CAMINOS. EL TUYO EMPIEZA AQUÍ.</span></div>
          <div className="v8-headline-grid">
            <h2 id="v8-paths-title">TU FORMA<br /><em>DE EVOLUCIONAR.</em></h2>
            <p>No necesitas encajar en una rutina. Necesitas encontrar una manera de entrenar que encaje contigo, con tus objetivos y con tu vida.</p>
          </div>
          <div className="v8-paths__grid">
            {paths.map(path => (
              <Link className="v8-path" to={path.href} key={path.number} onClick={() => trackEvent('v8_path', { type: path.key })}>
                <div className="v8-path__photo">
                  <img src={path.image} alt={path.imageAlt} width="1600" height="1000" loading="lazy" decoding="async" />
                  <span className="v8-path__no">{path.number} / 03</span>
                  <span className="v8-path__arrow" aria-hidden="true"><MoveUpRight size={20} /></span>
                </div>
                <div className="v8-path__info">
                  <small>{path.key} / BAYONA</small>
                  <h3>{path.title}<br /><span>{path.second}</span></h3>
                  <p>{path.description}</p>
                  <span className="v8-path__link">{path.label} <ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="v8-manifesto" id="manifiesto" aria-labelledby="v8-manifesto-title">
        <div className="v8-frame v8-manifesto__layout">
          <div className="v8-manifesto__sign"><span>SB / 008</span><span className="v8-manifesto__orb">✳</span><span>THE MOVEMENT<br />MANIFESTO</span></div>
          <div className="v8-manifesto__statement">
            <span className="v8-small-index">02 / LA FILOSOFÍA</span>
            <h2 id="v8-manifesto-title">NO SE TRATA<br />DE SER EL MEJOR.<br /><em>SE TRATA DE IR<br />MÁS ALLÁ DE TI.</em></h2>
            <p>La ciencia pone el método. La disciplina, la constancia. El movimiento te devuelve la libertad de descubrir hasta dónde puedes llegar.</p>
            <Link to="/about" className="v8-inline-link">CONOCE A SEBASTIÁN <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="v8-section v8-method" id="metodo" aria-labelledby="v8-method-title">
        <div className="v8-frame">
          <div className="v8-section__eyebrow"><span>03 — EL MÉTODO</span><span>CIENCIA + MOVIMIENTO</span></div>
          <div className="v8-headline-grid">
            <h2 id="v8-method-title">SIN ATAJOS.<br /><em>CON DIRECCIÓN.</em></h2>
            <p>El progreso no empieza con una rutina perfecta. Empieza con un plan que puedas entender, aplicar y ajustar.</p>
          </div>
          <div className="v8-method__grid">
            {steps.map(step => (
              <article className="v8-step" key={step.n}>
                <div className="v8-step__top"><span>{step.n}</span><span aria-hidden="true">↗</span></div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
          <Link className="v8-inline-link v8-inline-link--dark" to="/programs">DESCUBRE LOS PROGRAMAS <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="v8-digital" id="bayona-plus" aria-labelledby="v8-digital-title">
        <div className="v8-frame v8-digital__layout">
          <div className="v8-digital__visual" aria-hidden="true">
            <span className="v8-digital__device-label">YOUR MOVEMENT / EVERY DAY</span>
            <div className="v8-digital__device">
              <span className="v8-digital__device-top">BAYONA <span>+</span><i /></span>
              <div className="v8-digital__device-body">
                <small>TRAINING SYSTEM / 01</small>
                <strong>MOVE<br />BETTER.</strong>
                <div className="v8-digital__wave"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
                <span>Tu progreso. Tu espacio.</span>
              </div>
              <span className="v8-digital__device-bottom">DISCIPLINA / PROGRESO / MOVIMIENTO</span>
            </div>
            <span className="v8-digital__visual-code">SB+ / DIGITAL EXPERIENCE</span>
          </div>
          <div className="v8-digital__content">
            <span className="v8-small-index">04 — ECOSISTEMA DIGITAL</span>
            <h2 id="v8-digital-title">TU CAMINO.<br /><em>TU ESPACIO.</em></h2>
            <p>BAYONA+ reúne el acceso a nuestro entorno digital y los recursos de entrenamiento. Conoce la propuesta y descubre las funciones disponibles.</p>
            <div className="v8-digital__features"><span>ENTRENAMIENTO</span><span>RECURSOS</span><span>PROGRESO</span></div>
            <Link to="/app" className="v8-btn v8-btn--acid" onClick={() => trackEvent('v8_app_open')}>CONOCER BAYONA+ <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <span className="v8-digital__disclaimer">Las funciones disponibles y sus condiciones se explican antes de acceder.</span>
          </div>
        </div>
      </section>

      <section className="v8-section v8-free" id="regalos-gratis" aria-labelledby="v8-free-title">
        <div className="v8-frame">
          <div className="v8-section__eyebrow"><span>05 — RECURSOS</span><span>EMPIEZA SIN PAGAR NADA</span></div>
          <div className="v8-headline-grid">
            <h2 id="v8-free-title">EL PRIMER PASO<br /><em>ES GRATIS.</em></h2>
            <p>Conocimiento que puedes utilizar hoy. Guías reales en PDF, sin registro y sin promesas exageradas.</p>
          </div>
          <div className="v8-free__list">
            {guides.map(guide => (
              <a className="v8-guide" href={guide.href} key={guide.code} download onClick={() => trackEvent('v8_guide_download', { guide: guide.code })}>
                <span className="v8-guide__code">{guide.code}</span>
                <span className="v8-guide__name"><strong>{guide.title}</strong><small>{guide.info}</small></span>
                <span className="v8-guide__action">DESCARGAR PDF <ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="v8-month-builder"><LandingMonthBuilder /></div>
      <div className="v8-archive"><BayonaRealArchive /></div>

      <section className="v8-crossborder" id="ediciones" aria-labelledby="v8-crossborder-title">
        <div className="v8-frame v8-crossborder__layout">
          <div>
            <span className="v8-small-index">06 — UN MOVIMIENTO SIN FRONTERAS</span>
            <h2 id="v8-crossborder-title">COLOMBIA<br /><span>×</span> ESPAÑA.</h2>
          </div>
          <div className="v8-crossborder__detail">
            <p>Dos países forman parte de mi historia. Una forma de entender el entrenamiento: acompañamiento humano y progreso con intención, estés donde estés.</p>
            <a className="v8-inline-link" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('v8_crossborder_contact')}>CONSULTAR ENTRENAMIENTO ONLINE <ArrowUpRight size={18} aria-hidden="true" /></a>
            <small>La disponibilidad y las condiciones se confirman antes de contratar.</small>
          </div>
        </div>
      </section>

      <section className="v8-final" id="contacto" aria-labelledby="v8-final-title">
        <div className="v8-frame v8-final__inner">
          <span className="v8-small-index">07 — TU SIGUIENTE PASO</span>
          <h2 id="v8-final-title">EMPEZAMOS<br /><em>CONTIGO.</em></h2>
          <div className="v8-final__bottom">
            <p>Cuéntame qué quieres conseguir. Te explicaré las opciones de acompañamiento, sin compromiso de contratación.</p>
            <a className="v8-btn v8-btn--acid" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('v8_final_contact')}>HABLAR CON SEBASTIÁN <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <div className="v8-final__signature"><span>SEBASTIÁN BAYONA / HUMAN MOVEMENT STUDIO</span><span>DONDE LA CIENCIA SE ENCUENTRA CON EL MOVIMIENTO.</span></div>
        </div>
      </section>
    </div>
  )
}
