'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  HeartHandshake,
  Menu,
  MessageCircle,
  Hourglass,
  X,
} from 'lucide-react'

const treatments = [
  {
    short: 'Labios',
    name: 'Perfilado y aumento de labios',
    note: 'Conversamos sobre forma, proporción y tus preferencias.',
    image: '/fotos/lips.webp',
    alt: 'Evaluación estética de labios en una sala de tonos cálidos',
  },
  {
    short: 'Rinomodelación',
    name: 'Rinomodelación con ácido hialurónico',
    note: 'Una mirada de perfil y una conversación previa.',
    image: '/fotos/rinomodelacion.webp',
    alt: 'Evaluación de perfil durante una consulta estética',
  },
  {
    short: 'Relleno facial',
    name: 'Relleno facial',
    note: 'Pómulos, mentón y contorno facial.',
    image: '/fotos/relleno.webp',
    alt: 'Evaluación estética de la zona de los pómulos',
  },
  {
    short: 'Toxina botulínica',
    name: 'Toxina botulínica',
    note: 'Una conversación sobre expresión y movimiento.',
    image: '/fotos/toxina.webp',
    alt: 'Revisión estética de la frente antes de un tratamiento',
  },
  {
    short: 'Bioestimuladores',
    name: 'Bioestimuladores de colágeno',
    note: 'Conoce las opciones en una evaluación individual.',
    image: '/fotos/bioestimuladores.webp',
    alt: 'Preparación para una consulta de bioestimulación facial',
  },
  {
    short: 'Lunares de carne',
    name: 'Eliminación de lunares de carne',
    note: 'La zona requiere una evaluación previa.',
    image: '/fotos/lunares.webp',
    alt: 'Examen cercano de una pequeña zona de la piel',
  },
  {
    short: 'Evaluación facial',
    name: 'Evaluación de estética facial',
    note: 'Un espacio para conversar y resolver tus dudas.',
    image: '/fotos/evaluacion.webp',
    alt: 'Conversación privada durante una evaluación facial',
  },
]

const zones = [
  { label: 'Frente', title: 'Toxina botulínica', detail: 'Una conversación sobre expresión, movimiento y opciones.' },
  { label: 'Pómulos', title: 'Relleno facial', detail: 'Pómulos, mentón y contorno se conversan en conjunto.' },
  { label: 'Nariz', title: 'Rinomodelación', detail: 'Revisamos el perfil y resolvemos tus preguntas.' },
  { label: 'Labios', title: 'Perfilado y aumento de labios', detail: 'Forma y proporción se conversan contigo, sin apuro.' },
  { label: 'Mentón', title: 'Relleno facial', detail: 'El mentón se evalúa dentro de la armonía del rostro.' },
]

const faqs = [
  { q: '¿La reserva queda agendada?', a: 'No. Puedes probar un flujo de reserva de demostración, pero no se genera una hora real ni se envía o guarda información.' },
  { q: '¿Se guardan mis datos?', a: 'No. Esta página no envía ni almacena datos. El chat y las reservas son simulaciones locales.' },
  { q: '¿Cuánto cuesta cada tratamiento?', a: 'Esta demostración no publica precios. En una atención real, las opciones y sus valores se conversan durante la evaluación.' },
  { q: '¿Atelier Derma es una clínica real?', a: 'No. Atelier Derma es una clínica ficticia; este sitio es una demostración de Studio Onyx y no ofrece servicios reales.' },
]

function SectionEyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow-light' : ''}`}>{children}</p>
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Atelier Derma, inicio">
        <span className="wordmark-symbol">A</span>
        <span>atelier derma<span className="wordmark-sub">ESTÉTICA FACIAL</span></span>
      </a>
      <nav id="primary-navigation" className={`nav-links${open ? ' nav-open' : ''}`} aria-label="Navegación principal">
        <a href="#tratamientos" onClick={() => setOpen(false)}>Tratamientos</a>
        <a href="#experiencia" onClick={() => setOpen(false)}>La experiencia</a>
        <a href="#preguntas" onClick={() => setOpen(false)}>Preguntas</a>
        <a className="nav-mobile-cta" href="#reserva" onClick={() => setOpen(false)}>Agendar evaluación <ArrowUpRight size={16} /></a>
      </nav>
      <a className="header-cta" href="#reserva">Agendar evaluación <ArrowUpRight size={16} /></a>
      <button className="menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-image"><Image src="/fotos/editorial.webp" alt="Retrato con luz natural cálida y fondo beige" fill priority sizes="100vw" className="cover-image" /></div>
      <div className="hero-shade" />
      <div className="hero-meta"><span>ESTÉTICA FACIAL · SANTIAGO</span></div>
      <div className="hero-copy">
        <p className="hero-kicker"><span className="hero-kicker-line" />ESTÉTICA FACIAL, A TU RITMO</p>
        <h1 className="font-serif">Tu rostro,<br /><em>a tu manera.</em></h1>
        <div className="hero-bottom">
          <p>Una experiencia de estética facial que empieza por escucharte.</p>
          <a className="button-primary" href="#reserva">Agendar evaluación <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <a className="hero-scroll" href="#manifiesto"><span>DESCUBRIR</span><ArrowDown size={15} /></a>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="manifesto section-pad" id="manifiesto">
      <p className="manifesto-label">UNA BELLEZA SIN MOLDE</p>
      <div className="manifesto-copy">
        <h2>Lo que te hace única<br />es el <em>punto de partida.</em></h2>
        <p>Una buena experiencia comienza con una conversación honesta, una mirada atenta y espacio para decidir.</p>
        <a className="text-link" href="#experiencia">Conoce la experiencia <ArrowRight size={17} /></a>
      </div>
    </section>
  )
}

function Treatments() {
  return (
    <section className="treatments section-pad" id="tratamientos">
      <div className="section-heading">
        <div><SectionEyebrow light>EXPLORA LAS OPCIONES</SectionEyebrow><h2>Estética facial<br /><em>para conversar.</em></h2></div>
        <p>Cada rostro es distinto.<br />Cada conversación, también.</p>
      </div>
      <div className="treatment-grid">
        {treatments.map((treatment) => (
          <article className="treatment-card" key={treatment.short}>
            <div className="treatment-photo">
              <Image src={treatment.image} alt={treatment.alt} fill sizes="(max-width: 680px) 90vw, (max-width: 1050px) 44vw, 30vw" className="cover-image" />
            </div>
            <div className="treatment-card-copy">
              <h3>{treatment.name}</h3>
              <p>{treatment.note}</p>
              <a className="treatment-link" href="#reserva" onClick={() => window.dispatchEvent(new CustomEvent('atelier-treatment', { detail: treatment.short }))}>
                Reservar este tratamiento <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="treatment-disclaimer">Contenido demostrativo y fotografías ilustrativas generadas con IA. Las indicaciones y los valores se conversan en una evaluación real.</p>
    </section>
  )
}

function FaceSelector() {
  const [active, setActive] = useState(0)
  const zone = zones[active]
  return (
    <section className="face-section section-pad">
      <div className="face-intro">
        <SectionEyebrow>ELIGE UNA ZONA</SectionEyebrow>
        <h2>¿Qué te gustaría<br /><em>conversar?</em></h2>
        <p>Explora las zonas del rostro. Esta selección solo muestra información referencial.</p>
        <div className="zone-buttons" role="group" aria-label="Selecciona una zona del rostro">
          {zones.map((item, index) => <button key={item.label} className={active === index ? 'zone-active' : ''} aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}
        </div>
      </div>
      <div className="face-visual">
        <div className="face-image-wrap">
          <Image src="/fotos/detail.webp" alt="Rostro de frente con luz cálida y fondo beige" fill sizes="(max-width: 680px) 90vw, 58vw" className="cover-image face-image" />
          {zones.map((item, index) => <button key={item.label} className={`face-point face-point-${index}${active === index ? ' face-point-active' : ''}`} style={{ left: `${[50, 37, 50, 50, 50][index]}%`, top: `${[23, 41, 40, 51, 58][index]}%` }} aria-label={`Ver ${item.label}`} aria-pressed={active === index} onClick={() => setActive(index)}><span /></button>)}
          <span className="face-image-caption">SELECCIONA UN PUNTO PARA EXPLORAR</span>
        </div>
        <div className="face-result" aria-live="polite">
          <span>PARA CONVERSAR</span><h3>{zone.title}</h3><p>{zone.detail}</p>
          <a href="#reserva" onClick={() => window.dispatchEvent(new CustomEvent('atelier-treatment', { detail: zone.title === 'Relleno facial' ? 'Relleno facial' : zone.title === 'Toxina botulínica' ? 'Toxina botulínica' : zone.title === 'Rinomodelación' ? 'Rinomodelación' : 'Labios' }))}>Explorar tratamiento <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const steps = [
    { title: 'Te escuchamos', body: 'Partimos con una conversación tranquila sobre lo que buscas.' },
    { title: 'Lo evaluamos', body: 'Revisamos tus objetivos y resolvemos tus dudas, sin apuro.' },
    { title: 'Tú decides', body: 'Con información clara, decides si quieres continuar.' },
  ]
  return (
    <section className="experience section-pad" id="experiencia">
      <div className="experience-heading"><SectionEyebrow>LA EXPERIENCIA</SectionEyebrow><h2>Primero, una buena conversación.</h2><p>Un espacio para preguntar, escuchar y decidir a tu manera.</p></div>
      <div className="steps-grid">{steps.map((item, index) => <article className="step-card" key={item.title}><span className="step-number">{['A', 'B', 'C'][index]}</span><div className="step-rule" /><h3>{item.title}</h3><p>{item.body}</p><ArrowDownRight className="step-arrow" size={20} /></article>)}</div>
    </section>
  )
}

function Booking() {
  const [treatment, setTreatment] = useState('')
  const [day, setDay] = useState('')
  const [time, setTime] = useState('')
  const [complete, setComplete] = useState(false)
  const [step, setStep] = useState(1)

  useEffect(() => {
    const handleTreatment = (event: Event) => {
      const selected = (event as CustomEvent<string>).detail
      setTreatment(selected)
      setDay('')
      setTime('')
      setStep(1)
      setComplete(false)
    }
    window.addEventListener('atelier-treatment', handleTreatment)
    return () => window.removeEventListener('atelier-treatment', handleTreatment)
  }, [])

  const choices = treatments.map((item) => item.short)
  const days = ['Mañana', 'Jueves', 'Sábado']
  const times = ['10:30', '12:00', '15:30', '17:00']

  return (
    <section className="booking section-pad" id="reserva">
      <div className="booking-left">
        <SectionEyebrow light>UN PRIMER PASO</SectionEyebrow>
        <h2>Empecemos<br />por conversar.</h2>
        <p>Prueba el flujo de reserva. Es una simulación: no genera una cita real ni envía o guarda datos.</p>
        <div className="booking-note"><Clock3 size={19} /><span>Elige un tratamiento<br /><strong>y un horario de prueba</strong></span></div>
      </div>
      <div className="booking-panel">
        {complete ? <div className="booking-success" aria-live="polite"><span className="success-icon"><Check size={25} /></span><p>SIMULACIÓN COMPLETADA</p><h3>Tu hora de prueba<br />está lista.</h3><span>{treatment}<br />{day} · {time}<br /><br />No se guardó ni envió ningún dato.</span><button className="text-link" onClick={() => { setComplete(false); setStep(1); setTreatment(''); setDay(''); setTime('') }}>Volver a empezar <ArrowRight size={16} /></button></div> : <>
          <div className="booking-progress"><span>PASO {step} DE 3</span><div className="progress-track"><i style={{ width: `${step * 33.33}%` }} /></div></div>
          {step === 1 && <div className="booking-step"><h3>¿Qué te gustaría explorar?</h3><p>Elige una opción para comenzar.</p><div className="choice-list">{choices.map((choice) => <button key={choice} className={treatment === choice ? 'choice-selected' : ''} aria-pressed={treatment === choice} onClick={() => setTreatment(choice)}>{choice}<span>{treatment === choice ? <Check size={16} /> : <ArrowUpRight size={15} />}</span></button>)}</div><button className="booking-next" disabled={!treatment} onClick={() => setStep(2)}>Elegir día y hora <ArrowRight size={17} /></button></div>}
          {step === 2 && <div className="booking-step"><h3>Busca un momento para ti.</h3><p>Horarios ficticios para esta demostración.</p><span className="field-caption">DÍA</span><div className="pill-row">{days.map((item) => <button key={item} className={day === item ? 'pill-selected' : ''} aria-pressed={day === item} onClick={() => setDay(item)}>{item}</button>)}</div><span className="field-caption">HORA</span><div className="pill-row">{times.map((item) => <button key={item} className={time === item ? 'pill-selected' : ''} aria-pressed={time === item} onClick={() => setTime(item)}>{item}</button>)}</div><div className="booking-actions"><button className="back-button" onClick={() => setStep(1)}>Atrás</button><button className="booking-next" disabled={!day || !time} onClick={() => setStep(3)}>Revisar selección <ArrowRight size={17} /></button></div></div>}
          {step === 3 && <div className="booking-step"><h3>Confirma tu<br />selección.</h3><p>Este resumen es solo parte de la demostración.</p><div className="booking-summary"><div><span>TRATAMIENTO</span><strong>{treatment}</strong></div><div><span>DÍA Y HORA</span><strong>{day} · {time}</strong></div><div><span>ABONO SIMULADO</span><strong>$15.000</strong></div></div><div className="mock-note"><Check size={17} /><span>No se cobra, no se reserva ni se guarda información.</span></div><div className="booking-actions"><button className="back-button" onClick={() => setStep(2)}>Atrás</button><button className="booking-next" onClick={() => setComplete(true)}>Simular pago del abono <ArrowRight size={17} /></button></div></div>}
        </>}
      </div>
    </section>
  )
}

type ChatMessage = { sender: 'bot' | 'user'; text: string }
type ChatStep = 'intro' | 'treatment' | 'day' | 'time' | 'confirm' | 'done'

function ChatDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: '¡Hola! Puedo ayudarte a explorar los tratamientos y probar una reserva.' },
    { sender: 'bot', text: 'Elige tratamiento, día y hora. Es una demo: no contacta a nadie ni guarda datos.' },
    { sender: 'bot', text: 'Empecemos por el tratamiento; después eliges un día y una hora.' },
  ])
  const [step, setStep] = useState<ChatStep>('intro')
  const [selectedTreatment, setSelectedTreatment] = useState('')
  const [selectedDay, setSelectedDay] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const transcriptRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const transcript = transcriptRef.current
    if (transcript) transcript.scrollTop = transcript.scrollHeight
  }, [messages])

  const quickReplies = step === 'intro'
    ? ['Probar una reserva', 'Ver tratamientos', '¿Es una clínica real?']
    : step === 'treatment'
      ? treatments.map((item) => item.short)
      : step === 'day'
        ? ['Mañana', 'Jueves', 'Sábado']
        : step === 'time'
          ? ['10:30', '12:00', '15:30', '17:00']
          : step === 'confirm'
            ? ['Confirmar simulación']
            : ['Empezar otra simulación']

  const respond = (choice: string) => {
    if (step === 'intro') {
      if (choice === 'Probar una reserva') {
        setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: '¿Qué tratamiento te gustaría explorar?' }])
        setStep('treatment')
      } else {
        const answer = choice === 'Ver tratamientos'
          ? 'Puedes explorar labios, rinomodelación, relleno facial, toxina botulínica, bioestimuladores y evaluación facial.'
          : 'No. Atelier Derma es una clínica ficticia y este chat es una demostración. No se envían ni guardan datos.'
        setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: answer }])
      }
      return
    }

    if (step === 'treatment') {
      setSelectedTreatment(choice)
      setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: '¿Qué día prefieres? Las opciones son ficticias.' }])
      setStep('day')
      return
    }

    if (step === 'day') {
      setSelectedDay(choice)
      setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: '¿Qué hora te acomoda?' }])
      setStep('time')
      return
    }

    if (step === 'time') {
      setSelectedTime(choice)
      setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: `Resumen: ${selectedTreatment}, ${selectedDay} a las ${choice}. ¿Quieres terminar esta simulación?` }])
      setStep('confirm')
      return
    }

    if (step === 'confirm') {
      setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: `Simulación terminada: ${selectedTreatment}, ${selectedDay} a las ${selectedTime}. No se creó una reserva y no se guardó ni envió información.` }])
      setStep('done')
      return
    }

    setMessages((current) => [...current, { sender: 'user', text: choice }, { sender: 'bot', text: 'Empecemos de nuevo. Puedes probar otra reserva o consultar las opciones.' }])
    setSelectedTreatment('')
    setSelectedDay('')
    setSelectedTime('')
    setStep('intro')
  }

  return (
    <section className="chat-section section-pad">
      <div className="chat-copy"><SectionEyebrow>UNA CONVERSACIÓN</SectionEyebrow><h2>¿Una pregunta?<br />Hablemos.</h2><p>Explora las opciones o prueba cómo sería elegir tratamiento, día y hora.</p><span className="chat-sim-badge"><span />SIMULACIÓN · SIN ENVÍO NI ALMACENAMIENTO</span></div>
      <div className="chat-window">
        <div className="chat-top"><div className="chat-avatar">A</div><div><strong>Asistente Atelier</strong><span><i /> Demo interactiva</span></div><MessageCircle size={21} /></div>
        <div ref={transcriptRef} className="chat-transcript" aria-live="polite" aria-label="Conversación de demostración">{messages.map((message, index) => <div key={`${index}-${message.sender}`} className={`chat-bubble chat-${message.sender}`}>{message.text}</div>)}</div>
        <div className="chat-prompts"><span>{step === 'treatment' ? 'ELIGE UN TRATAMIENTO' : step === 'day' ? 'ELIGE UN DÍA' : step === 'time' ? 'ELIGE UNA HORA' : step === 'confirm' ? 'RESERVA SIMULADA' : 'PRUEBA UNA OPCIÓN'}</span><div className="quick-replies">{quickReplies.map((choice) => <button key={choice} onClick={() => respond(choice)}>{choice}</button>)}</div></div>
        <p className="chat-privacy">No se reciben ni almacenan mensajes. No es una reserva real.</p>
      </div>
    </section>
  )
}

function Reception() {
  return (
    <section className="reception-section">
      <Image src="/fotos/recepcion.webp" alt="Recepción elegante de clínica en tonos marfil y champagne" fill sizes="100vw" className="cover-image reception-image" />
      <div className="reception-shade" />
      <div className="reception-copy"><p>UN ESPACIO PARA TI</p><h2>Un lugar para conversar con calma.</h2><a className="button-primary" href="#reserva">Agendar evaluación <ArrowUpRight size={17} /></a></div>
    </section>
  )
}

function Reassurance() {
  const items = [
    { title: 'Evaluación previa', Icon: ClipboardCheck },
    { title: 'Plan a tu medida', Icon: HeartHandshake },
    { title: 'Decides sin apuro', Icon: Hourglass },
    { title: 'Reserva en línea', Icon: CalendarDays },
  ]
  return <section className="reassurance section-pad" aria-label="Información sobre la experiencia">{items.map(({ title, Icon }) => <div className="reassurance-item" key={title}><Icon size={23} strokeWidth={1.5} aria-hidden="true" /><span>{title}</span></div>)}</section>
}

function FAQ() {
  return (
    <section className="faq section-pad" id="preguntas">
      <div className="faq-heading"><SectionEyebrow>ANTES DE EMPEZAR</SectionEyebrow><h2>Todo claro<br />desde el inicio.</h2><p>Una demostración transparente.</p></div>
      <div className="faq-list">{faqs.map((item, index) => <details key={item.q} className="faq-item" open={index === 0}><summary>{item.q}<ChevronDown size={20} /></summary><p>{item.a}</p></details>)}</div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top"><a className="wordmark footer-wordmark" href="#inicio"><span className="wordmark-symbol">A</span><span>atelier derma<span className="wordmark-sub">ESTÉTICA FACIAL</span></span></a><a href="#inicio" className="back-top">VOLVER ARRIBA <ArrowUpRight size={16} /></a></div>
      <div className="footer-bottom"><p>Atelier Derma es una clínica ficticia.<br />Este sitio es una demostración, no ofrece servicios reales.</p><span>ATELIER DERMA · DEMO DE STUDIO ONYX</span></div>
    </footer>
  )
}

export default function AtelierLanding() {
  return (
    <main className="atelier-site font-sans">
      <div className="demo-strip"><span><i />SITIO DE DEMOSTRACIÓN</span><p>Clínica ficticia · Sin servicios, cobros ni datos reales</p><a href="#preguntas">¿Qué significa? <ArrowUpRight size={14} /></a></div>
      <Header />
      <Hero />
      <Manifesto />
      <Treatments />
      <FaceSelector />
      <Experience />
      <Booking />
      <ChatDemo />
      <Reception />
      <FAQ />
      <Reassurance />
      <Footer />
    </main>
  )
}
