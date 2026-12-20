import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, ArrowUpRight, ChevronRight, Github, X } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type FormEvent } from 'react'

const ParticleBackground = lazy(() => import('./ParticleBackground'))

type Panel = 'menu' | 'projects' | 'process' | 'labs' | 'about' | 'contact'

const words = ['PURPOSE', 'CLARITY', 'IMPACT']
const assets = import.meta.env.BASE_URL
const projects = [
  { index: '01', title: 'Cashflow Solutions', type: 'Corporate website · Live', image: `${assets}cashflow.webp`, link: 'https://www.cashflowsolutions.co.in/', stack: 'Six-page responsive website, service architecture, lead capture and launch coordination.' },
  { index: '02', title: 'Finnpulse Advisors', type: 'Fractional CFO · Live', image: `${assets}finnpulse.webp`, link: 'https://www.finnpulse.com/', stack: 'CFO positioning, multi-page experience, interactive readiness assessment and lead funnel.' },
  { index: '03', title: 'Distributor Platform', type: 'Ordering · Billing · Tally', stack: 'Retailer ordering, live stock, quotation-to-invoice workflows and Tally Prime integration.' },
  { index: '04', title: 'Marketplace Analytics', type: 'Profitability · Returns · BI', stack: 'SKU-level P&L, return-driver analysis and seller-health reporting for marketplace data.' },
]
const menuItems: { label: string; panel: Panel }[] = [
  { label: 'PROJECTS', panel: 'projects' },
  { label: 'PROCESS', panel: 'process' },
  { label: 'PRODUCT LAB', panel: 'labs' },
  { label: 'ABOUT', panel: 'about' },
  { label: 'LET’S WORK', panel: 'contact' },
]

function ScrambleText({ word }: { word: string }) {
  const [text, setText] = useState(word)

  useEffect(() => {
    let tick = 0
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const interval = window.setInterval(() => {
      tick += 1
      setText(word.split('').map((letter, index) => tick > 7 + index ? letter : glyphs[Math.floor(Math.random() * glyphs.length)]).join(''))
      if (tick >= 7 + word.length) window.clearInterval(interval)
    }, 38)
    return () => window.clearInterval(interval)
  }, [word])

  return <span aria-label={word} className="headline-word">{text}</span>
}

function TypewriterBio() {
  const [loop, setLoop] = useState(0)
  const reducedMotion = useReducedMotion()
  const bio = 'I’m Pratik — I help growing businesses connect operations, financial data and the right technology, turning complexity into clear decisions and practical progress.'

  useEffect(() => {
    const interval = window.setInterval(() => setLoop((current) => current + 1), 7000)
    return () => window.clearInterval(interval)
  }, [])

  return <p className="hero-bio" aria-label={bio}>
    {Array.from(bio).map((character, index) => <motion.span
      aria-hidden="true"
      key={`${loop}-${index}`}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: reducedMotion ? 0 : index * 0.008, duration: 0.05 }}
    >{character}</motion.span>)}
  </p>
}

function ContactForm() {
  const [openingEmail, setOpeningEmail] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry — ${form.get('name')}`)
    const body = encodeURIComponent(
      `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nBusiness: ${form.get('business')}\n\nProject brief:\n${form.get('brief')}`,
    )
    window.location.href = `mailto:psathe413@gmail.com?subject=${subject}&body=${body}`
    setOpeningEmail(true)
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
      <label>What are you looking to improve?
        <select name="business" defaultValue="" required>
          <option value="" disabled>Select a focus area</option>
          <option>Business systems &amp; CRM</option>
          <option>Tally, MIS &amp; finance automation</option>
          <option>Data analytics &amp; BI</option>
          <option>Process digitisation</option>
          <option>Technology advisory</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Tell me a little about it<textarea name="brief" rows={3} required placeholder="The process today, the challenge, and what a better outcome looks like..." /></label>
      <button className="submit-button" type="submit">{openingEmail ? 'OPENING YOUR EMAIL APP' : 'START A CONVERSATION'} <ArrowUpRight size={17} /></button>
      <p className="form-note">Your message is prepared in your email app; nothing is sent or stored on this site.</p>
    </form>
  )
}

function DrawerContent({ panel }: { panel: Panel }) {
  if (panel === 'projects') {
    return <div className="drawer-content">
      <p className="drawer-kicker">SELECTED WORK / 2024—26</p>
      <h2>Work that moves<br /><span>business forward.</span></h2>
      <p className="drawer-intro">A selection of client assignments across websites, business systems, finance and analytics. Some clients are anonymised for confidentiality.</p>
      <div className="project-list">
        {projects.map((project) => <article className="project-row" key={project.index}>
          <span className="project-index">{project.index}</span>
          {project.image && <img className="project-image" src={project.image} alt={`${project.title} project preview`} loading="lazy" />}
          <div className="project-copy">
            <p className="project-type">{project.type}</p><h3>{project.title}</h3><p>{project.stack}</p>
          </div>
          {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}><ArrowUpRight size={18} /></a>}
        </article>)}
      </div>
      <div className="more-work">
        <b>ALSO IN THE ARCHIVE</b>
        <p>Coaching institute ERP · Secondary sales visibility POC · 5-year financial projection tool · Competitor price monitoring</p>
      </div>
    </div>
  }

  if (panel === 'process') {
    const steps = [
      ['01', 'Understand', 'Study the business process, users, constraints and the outcome that matters.'],
      ['02', 'Recommend', 'Compare practical platforms, agree requirements, and map a realistic roadmap.'],
      ['03', 'Implement', 'Configure suitable tools and coordinate specialists only where a genuine gap exists.'],
      ['04', 'Validate', 'Check workflows, data, roles and reports with the people who will use them.'],
      ['05', 'Adopt & improve', 'Make handover clear, help teams build confidence and identify the next improvement.'],
    ]
    return <div className="drawer-content"><p className="drawer-kicker">HOW I WORK</p><h2>Clarity first.<br /><span>Then momentum.</span></h2><p className="drawer-intro">A structured, platform-aware approach keeps decisions practical and implementation accountable.</p><div className="process-list">{steps.map(([index, title, copy]) => <article key={index}><span>{index}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div>
  }

  if (panel === 'labs') {
    return <div className="drawer-content"><p className="drawer-kicker">PROHIT CORETECH / PRODUCT INITIATIVES</p><h2>Ideas in<br /><span>the making.</span></h2><p className="drawer-intro">Independent concepts and team products, clearly separated from delivered client work.</p><div className="lab-list">
      <article><span>CONCEPT / ARCHITECTURE</span><h3>MoneySync AI</h3><p>A statement-first financial intelligence workspace concept focused on verified figures, reconciliation and source-linked answers. Production implementation is not represented as live.</p></article>
      <article><span>PORTAL IN DEVELOPMENT</span><h3>Tally MIS Automation</h3><p>Automated management reports from Tally exports, with validation designed to match source figures.</p></article>
      <article><span>TEAM-BUILT PRODUCT</span><h3>PROHIT Educare</h3><p>A multi-tenant coaching academy platform. My role: product ownership, requirements and go-to-market.</p></article>
      <article><span>IN DEVELOPMENT</span><h3>PROHIT Daily Task</h3><p>A productivity PWA concept with deep-work sprints and tools for service-business workflows.</p></article>
    </div></div>
  }

  if (panel === 'about') {
    return <div className="drawer-content"><p className="drawer-kicker">A LITTLE CONTEXT</p><h2>Business sense.<br /><span>Systems thinking.</span></h2><p className="drawer-intro">I’m Pratik Sathe, an independent business technology and data solutions consultant in Mumbai, and co-founder of PROHIT CoreTech.</p>
      <div className="about-stats"><div><strong>12<span>+</span></strong><small>YEARS IN ANALYTICS &amp; MIS</small></div><div><strong>25</strong><small>TEAM MEMBERS LED</small></div><div><strong>18</strong><small>FMCG CLIENTS SERVED</small></div></div>
      <div className="about-block"><h3>EXPERIENCE</h3><p>Business data and operations roles across FMCG, pharma and e-commerce — from retailer payout validation at scale to sell-through forecasting and marketplace profitability.</p></div>
      <div className="about-block"><h3>EDUCATION</h3><p>Integrated PG in Management · IIM Kozhikode<br />B.Sc. Computer Science · University of Mumbai</p></div>
      <div className="about-block"><h3>TOOLKIT</h3><p>Power BI · SQL · Python · Excel · Tally Prime · Next.js · TypeScript · Laravel · PostgreSQL</p></div>
      <a className="text-link" href="https://github.com/Pratik05081991" target="_blank" rel="noreferrer"><Github size={16} /> VIEW MY GITHUB <ArrowUpRight size={15} /></a>
    </div>
  }

  if (panel === 'contact') {
    return <div className="drawer-content"><p className="drawer-kicker">LET’S MAKE SOMETHING WORK BETTER</p><h2>Have a workflow<br /><span>worth improving?</span></h2><p className="drawer-intro">Tell me what’s getting in the way. We can start with the business challenge and find the right-sized next step.</p><ContactForm /><div className="contact-direct"><a href="mailto:psathe413@gmail.com">psathe413@gmail.com <ArrowUpRight size={15} /></a><a href="https://wa.me/919773969033" target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={15} /></a></div></div>
  }

  return null
}

function InfoDrawer({ open, onClose, onExitComplete, panel, setPanel }: { open: boolean; onClose: () => void; onExitComplete: () => void; panel: Panel; setPanel: (panel: Panel) => void }) {
  const drawerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    document.body.classList.add('drawer-open')
    drawerRef.current?.querySelector<HTMLButtonElement>('.drawer-close')?.focus()

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !drawerRef.current) return
      const focusable = Array.from(drawerRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled])'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('drawer-open')
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return <AnimatePresence onExitComplete={onExitComplete}>
    {open && <>
      <motion.button className="drawer-scrim" type="button" aria-label="Close information panel" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.aside ref={drawerRef} className="info-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-heading" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }}>
        <header className="drawer-header">
          <span id="drawer-heading">PRATIK SATHE <i>/</i> {panel === 'menu' ? 'EXPLORE' : panel.toUpperCase()}</span>
          {panel === 'menu' ? <span className="drawer-back-spacer" /> : <button className="drawer-back" type="button" onClick={() => setPanel('menu')} aria-label="Back to menu"><ArrowLeft size={17} /> MENU</button>}
          <button className="drawer-close" type="button" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        </header>
        {panel === 'menu' ? <div className="drawer-menu">
          <p>MENU / 2026</p>
          {menuItems.map((item, index) => <button key={item.panel} type="button" onClick={() => setPanel(item.panel)}><span className="menu-number">0{index + 1}</span><span>{item.label}</span><ChevronRight size={21} /></button>)}
          <div className="drawer-menu-footer"><a href="mailto:psathe413@gmail.com"><span>EMAIL</span>psathe413@gmail.com</a><a href="https://www.prohitcoretech.com/" target="_blank" rel="noreferrer"><span>STUDIO</span>PROHIT CORETECH <ArrowUpRight size={14} /></a></div>
        </div> : <div className="drawer-scroll"><DrawerContent panel={panel} /></div>}
      </motion.aside>
    </>}
  </AnimatePresence>
}

export default function App() {
  const [wordIndex, setWordIndex] = useState(0)
  const [panel, setPanel] = useState<Panel>('menu')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const interval = window.setInterval(() => setWordIndex((current) => (current + 1) % words.length), 4000)
    return () => window.clearInterval(interval)
  }, [])

  const openPanel = (next: Panel, trigger?: HTMLElement) => {
    if (trigger) triggerRef.current = trigger
    setPanel(next)
    setDrawerOpen(true)
  }
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])
  const restoreFocus = useCallback(() => triggerRef.current?.focus({ preventScroll: true }), [])

  return <div className="portfolio-shell">
    <Suspense fallback={<div className="particle-background" aria-hidden="true" />}>
      <ParticleBackground />
    </Suspense>
    <header className="site-header">
      <a className="brand-lockup" href="#home" aria-label="Pratik Sathe home">
        <span className="brand-mark">PS</span>
        <span className="brand-name">PRATIK SATHE<small>BUSINESS TECHNOLOGY / MUMBAI</small></span>
      </a>
      <nav className="header-links" aria-label="Portfolio navigation">
        <button type="button" onClick={(event) => openPanel('projects', event.currentTarget)}>ARCHIVE</button>
        <button type="button" onClick={(event) => openPanel('process', event.currentTarget)}>PROCESS</button>
        <button type="button" onClick={(event) => openPanel('labs', event.currentTarget)}>PRODUCT LAB</button>
      </nav>
      <button className="commission-button" type="button" onClick={(event) => openPanel('menu', event.currentTarget)}>LET’S TALK <ArrowUpRight size={15} /></button>
    </header>

    <main id="home" className="hero-main">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-copy">
        <p className="hero-eyebrow"><span className="status-dot" /> INDEPENDENT CONSULTANT · PROHIT CORETECH</p>
        <h1 className="hero-headline"><span className="outline-line">BUSINESS, WITH</span><ScrambleText word={words[wordIndex]} /></h1>
        <TypewriterBio />
        <div className="hero-actions">
          <button className="lime-button" type="button" onClick={(event) => openPanel('projects', event.currentTarget)}>EXPLORE SELECTED WORK <ArrowDownRight size={17} /></button>
          <button className="quiet-button" type="button" onClick={(event) => openPanel('about', event.currentTarget)}>A LITTLE ABOUT ME <ArrowUpRight size={15} /></button>
        </div>
        <div className="hero-meta"><span>12+ YEARS / ANALYTICS &amp; MIS</span><span>MUMBAI, INDIA / 19.0760° N</span></div>
      </div>

      <div className="portrait-wrap" aria-hidden="true">
        <div className="portrait-glow" />
        <img src={`${assets}pratik-sathe.jpg`} alt="" className="portrait-image" />
      </div>
      <div className="hero-side-note">TECHNOLOGY<br />THAT SERVES<br />THE BUSINESS <ArrowDownRight size={15} /></div>
      <div className="hero-index"><span>PS / 26</span><span>SCROLL LESS. THINK CLEARER.</span></div>
    </main>

    <footer className="marquee-footer" aria-label="Pratik Sathe, business technology and data solutions">
      <div className="marquee-track" aria-hidden="true"><span>PRATIK SATHE <i>✳</i> BUSINESS TECHNOLOGY <i>✳</i> DATA SOLUTIONS <i>✳</i> PRATIK SATHE <i>✳</i> BUSINESS TECHNOLOGY <i>✳</i> DATA SOLUTIONS <i>✳</i></span><span>PRATIK SATHE <i>✳</i> BUSINESS TECHNOLOGY <i>✳</i> DATA SOLUTIONS <i>✳</i> PRATIK SATHE <i>✳</i> BUSINESS TECHNOLOGY <i>✳</i> DATA SOLUTIONS <i>✳</i></span></div>
    </footer>

    <div className="social-rail">
      <a href="https://github.com/Pratik05081991" target="_blank" rel="noreferrer" aria-label="Pratik Sathe on GitHub"><Github size={17} /></a>
      <a href="mailto:psathe413@gmail.com" aria-label="Email Pratik Sathe"><ArrowUpRight size={17} /></a>
      <span />
      <b>CONNECT</b>
    </div>

    <InfoDrawer open={drawerOpen} onClose={closeDrawer} onExitComplete={restoreFocus} panel={panel} setPanel={setPanel} />
  </div>
}
