import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Github, Linkedin, Mail, ShieldCheck, Cpu, Network, LockKeyhole, Download, MoveUpRight } from 'lucide-react'
import { cv, email, experience, github, linkedin, projects, skills } from './data'

const sections = ['about', 'expertise', 'projects', 'experience', 'contact']
const reveal = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.16 }, transition: { duration: .6, ease: 'easeOut' as const } }

function Topology() {
  return <div className="topology" aria-label="Illustration of IoT devices routed through an edge security gateway to a cloud service">
    <div className="topo-head"><span><i className="live-dot" /> REFERENCE MODEL</span><span>NET / 001</span></div>
    <svg viewBox="0 0 540 330" role="img" aria-hidden="true">
      <defs><linearGradient id="path" x1="0" x2="1"><stop stopColor="#a3e635" stopOpacity=".15"/><stop offset=".52" stopColor="#a3e635"/><stop offset="1" stopColor="#67e8f9" stopOpacity=".5"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <path className="wire faint" d="M88 92 218 151 M86 234 218 183 M280 167 414 92 M280 169 414 234 M88 92 86 234 M414 92 414 234" />
      <path className="wire active" d="M88 92 218 151 M86 234 218 183 M280 167 414 92 M280 169 414 234" />
      <path className="wire dash" d="M248 167 414 162" />
      {[['n1',88,92],['n2',86,234],['n3',414,92],['n4',414,234]].map(([id,x,y])=><g key={String(id)} className="node"><circle cx={Number(x)} cy={Number(y)} r="16"/><circle cx={Number(x)} cy={Number(y)} r="4"/></g>)}
      <g className="gateway" filter="url(#glow)"><rect x="218" y="137" width="62" height="62" rx="17"/><path d="M249 150 263 156v11c0 11-7 18-14 21-7-3-14-10-14-21v-11z"/><path d="m243 167 5 5 9-10"/></g>
      <g className="cloud-node"><rect x="394" y="144" width="40" height="36" rx="10"/><path d="M405 165h18m-18-8h12"/></g>
      <circle className="packet" r="3.5"><animateMotion dur="3.8s" repeatCount="indefinite" path="M88 92 218 151 280 167 414 162"/></circle>
      <circle className="packet alt" r="3"><animateMotion dur="4.8s" begin="-2s" repeatCount="indefinite" path="M86 234 218 183 280 169 414 162"/></circle>
    </svg>
    <div className="topo-labels"><span><b>01</b> DEVICE LAYER</span><span><b>02</b> EDGE GATEWAY</span><span><b>03</b> CLOUD SERVICE</span></div>
    <div className="topo-caption"><span>POLICY ENFORCEMENT <i>●</i></span><span>ZERO TRUST / EDGE</span></div>
  </div>
}

function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  return <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation">
    <a className="brand" href="#home" aria-label="Nikolaos Deligiannis home"><span className="brand-mark">ND</span><span>NIKOLAOS<br/>DELIGIANNIS</span></a>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <div className={`nav-links ${open ? 'is-open' : ''}`}>
      {sections.map((s, i) => <a key={s} onClick={() => setOpen(false)} className={active === s ? 'active' : ''} href={`#${s}`}><span>0{i + 1}</span> {s[0].toUpperCase() + s.slice(1)}</a>)}
      <a className="nav-cv" href={cv} download>CV <Download size={13}/></a>
    </div>
  </nav></header>
}

function SectionTitle({ index, label, title, lead }: { index: string; label: string; title: string; lead?: string }) {
  return <div className="section-title"><div className="section-kicker"><span>{index}</span><i/>{label}</div><h2>{title}</h2>{lead && <p>{lead}</p>}</div>
}

function Architecture({ compact = false }: { compact?: boolean }) {
  return <div className={`architecture ${compact ? 'compact' : ''}`}>
    <div className="arch-label">REFERENCE ARCHITECTURE <span>THESIS / DRAFT</span></div>
    <div className="arch-flow">
      <div className="arch-group"><small>DEVICE ZONE</small><div className="arch-box device"><Cpu/><strong>IoT devices</strong><em>MUD profiles</em></div><div className="arch-box device"><Network/><strong>Local network</strong><em>Untrusted by default</em></div></div>
      <div className="arch-link"><span>policy + traffic</span><i/></div>
      <div className="arch-group edge-group"><small>EDGE / TRUST BOUNDARY</small><div className="arch-box edge"><ShieldCheck/><strong>Security gateway</strong><em>Linux · Python policy controller</em><div className="arch-chips"><span>MUD policy</span><span>nftables</span></div></div></div>
      <div className="arch-link"><span>restricted TLS</span><i/></div>
      <div className="arch-group"><small>UPSTREAM</small><div className="arch-box cloud"><LockKeyhole/><strong>Cloud service</strong><em>Hybrid TLS exploration</em></div><div className="arch-note">X25519 + ML-KEM-768<br/>research path</div></div>
    </div>
    <div className="arch-foot"><span><i className="lime-dot"/> DESIGNED / IN PROGRESS</span><span>Policy intent → firewall rules</span></div>
  </div>
}

function ProjectCard({ project, onOpen, index }: { project: typeof projects[number]; onOpen: () => void; index: number }) {
  return <motion.article {...reveal} transition={{ ...reveal.transition, delay: index * .06 }} className={`project-card ${project.featured ? 'featured' : ''}`}>
    <div className="project-meta"><span className="project-number">{project.number} / {project.category}</span><span className="status"><i/> {project.status}</span></div>
    <div className="project-main"><div className="project-copy"><h3>{project.title}<br/><span>{project.subtitle}</span></h3><p>{project.description}</p><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div><button className="text-action" onClick={onOpen}>Read case study <ArrowUpRight size={15}/></button></div>
      {project.featured ? <Architecture compact/> : <div className={`project-art art-${project.number}`} aria-hidden="true">{project.number === '02' ? <div className="mesh"><span/><span/><span/><span/><i/><b>TCP</b></div> : project.number === '03' ? <div className="model-bars"><span/><span/><span/><span/><span/><label>MODEL COMPARISON</label></div> : <div className="packet-view"><span/><span/><span/><span/><span/><label>PACKET / 042</label></div>}</div>}</div>
  </motion.article>
}

function ProjectModal({ project, onClose }: { project: typeof projects[number] | null; onClose: () => void }) {
  useEffect(() => { if (!project) return; const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; const close = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', close); return () => { document.body.style.overflow = old; window.removeEventListener('keydown', close) } }, [project, onClose])
  return <AnimatePresence>{project && <motion.div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: .25 }}>
      <div className="modal-top"><span>{project.number} / CASE STUDY</span><button aria-label="Close case study" onClick={onClose}><X/></button></div>
      <div className="modal-content"><div className="section-kicker"><span>{project.status}</span><i/>{project.category}</div><h2 id="case-title">{project.title} <span>{project.subtitle}</span></h2><p className="modal-intro">{project.details.overview}</p><div className="modal-grid"><section><h3>01 / PROBLEM</h3><p>{project.details.problem}</p></section><section><h3>02 / ARCHITECTURE</h3><p>{project.details.architecture}</p></section><section><h3>03 / IMPLEMENTATION</h3><ul>{project.details.implementation.map(x => <li key={x}>{x}</li>)}</ul></section><section><h3>04 / EVALUATION & STATUS</h3><p>{project.details.evaluation}</p></section><section><h3>05 / NEXT STEPS</h3><p>{project.details.future}</p></section><section><h3>TECHNOLOGIES</h3><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div></section></div><div className="modal-note"><span>REPOSITORY</span><p>Repository link will be added when available.</p></div></div>
    </motion.section>
  </motion.div>}</AnimatePresence>
}

export default function App() {
  const [selected, setSelected] = useState<typeof projects[number] | null>(null)
  return <><Navbar/><main id="home">
    <section className="hero shell">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
        <div className="eyebrow"><span className="tiny-square"/> COMPUTER SCIENCE <i>/</i> CYBERSECURITY <i>/</i> ATHENS, GR</div>
        <h1>Building secure<br/>systems. Exploring<br/><em>what’s next.</em></h1>
        <p className="hero-intro">I’m Nikolaos, a Computer Science student at the Athens University of Economics and Business, focused on cybersecurity, network security and secure infrastructure.</p>
        <div className="hero-actions"><a className="button primary" href="#projects">Explore projects <ArrowDownRight size={16}/></a><a className="button ghost" href={cv} download>Download CV <Download size={15}/></a></div>
        <div className="socials"><a href={github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <MoveUpRight size={12}/></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <MoveUpRight size={12}/></a></div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .12 }}><Topology/></motion.div>
      <div className="hero-index"><span>01 — INTRODUCTION</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
    </section>
    <section id="about" className="section shell about"><SectionTitle index="01" label="ABOUT" title="Focused on understanding systems and securing them."/>
      <motion.div className="about-grid" {...reveal}><div className="about-text"><p>I’m a Computer Science student at the Athens University of Economics and Business with a strong interest in cybersecurity and network security.</p><p>My work combines networking, programming and Linux-based infrastructure with practical security engineering. I’m particularly interested in how modern systems can be designed to remain secure in increasingly connected environments.</p><p>Currently, I’m working on a bachelor’s thesis involving Zero Trust Architecture and Post-Quantum Cryptography for IoT security.</p></div><div className="profile-card"><div className="profile-head"><span>PROFILE / 001</span><span className="profile-mark">ND</span></div><dl><div><dt>EDUCATION</dt><dd>BSc Computer Science</dd></div><div><dt>UNIVERSITY</dt><dd>Athens University of Economics<br/>and Business</dd></div><div><dt>GRADUATION</dt><dd>Expected 2027</dd></div><div><dt>LOCATION</dt><dd>Athens, Greece</dd></div><div><dt>LANGUAGES</dt><dd>Greek · Native<br/>English · C2<br/>German · Basic</dd></div></dl></div></motion.div>
    </section>
    <section id="expertise" className="section shell expertise"><SectionTitle index="02" label="EXPERTISE" title="Technologies I work with." lead="A practical toolkit built around networks, systems and security."/><div className="skill-grid">{skills.map((s, i) => <motion.article key={s.title} className="skill-card" {...reveal} transition={{ ...reveal.transition, delay: i * .06 }}><div className="skill-head"><span>{s.icon}</span><small>0{i + 1}</small></div><h3>{s.title}</h3><div className="tags">{s.items.map(t => <span key={t}>{t}</span>)}</div></motion.article>)}</div><div className="cert-row"><div><span className="cert-icon"><ShieldCheck size={19}/></span><div><small>PROFESSIONAL DEVELOPMENT</small><h3>CompTIA Security+ <span>In progress</span></h3></div></div><span className="cert-track">CURRENTLY STUDYING <i/></span></div></section>
    <section id="projects" className="section shell projects"><SectionTitle index="03" label="SELECTED WORK" title="Engineering through practical projects." lead="Projects and experiments across secure systems, networks and machine learning."/><div className="projects-list">{projects.map((p, i) => <ProjectCard key={p.number} project={p} index={i} onOpen={() => setSelected(p)}/>)}</div></section>
    <section id="experience" className="section shell experience"><SectionTitle index="04" label="EXPERIENCE & ACHIEVEMENTS" title="Learning by doing."/><div className="timeline">{experience.map((item, i) => <motion.article key={item.title} className={`timeline-item ${item.highlight ? 'highlight' : ''}`} {...reveal} transition={{ ...reveal.transition, delay: i * .05 }}><div className="timeline-date">{item.date}</div><div className="timeline-dot"/><div className="timeline-content"><div className="timeline-kind">{item.type}</div><h3>{item.title}</h3><div className="timeline-place">{item.place}</div><p>{item.text}</p>{item.highlight && <span className="winner-badge">✳ FIRST PLACE</span>}</div></motion.article>)}</div></section>
    <section id="contact" className="section shell contact"><div className="contact-label"><div className="section-kicker"><span>05</span><i/>CONTACT</div><div className="contact-coordinate">ATHENS, GR<br/>37°58′ N / 23°43′ E</div></div><div className="contact-content"><h2>Let’s connect and<br/><em>build something meaningful.</em></h2><p>Interested in cybersecurity, secure systems or engineering opportunities? Feel free to get in touch.</p><div className="contact-links"><a href={`mailto:${email}`}><Mail size={18}/><span><small>EMAIL</small>{email}</span><ArrowUpRight/></a><a href={github} target="_blank" rel="noreferrer"><Github size={18}/><span><small>GITHUB</small>NickDelig</span><ArrowUpRight/></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/><span><small>LINKEDIN</small>Nikolaos Deligiannis</span><ArrowUpRight/></a><a href={cv} download><Download size={18}/><span><small>DOCUMENT</small>Download CV</span><ArrowRight/></a></div></div></section>
  </main><footer className="footer shell"><a className="brand" href="#home"><span className="brand-mark">ND</span><span>NIKOLAOS<br/>DELIGIANNIS</span></a><span className="footer-note">DESIGNED & ENGINEERED WITH INTENTION</span><span className="copyright">© {new Date().getFullYear()} N. DELIGIANNIS</span></footer><ProjectModal project={selected} onClose={() => setSelected(null)}/></>
}
