import React, { useState, useEffect, useRef } from 'react'
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Download,
  Trophy,
  Cpu,
  Brain,
  Wrench,
  GraduationCap,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  Languages,
  Award,
  Instagram,
  ArrowUp,
  Loader2
} from 'lucide-react'
import profileImg from './assets/profile.jpg'

/* ─────────────────────────────────────────────
   WEB3FORMS ACCESS KEY
   Sign up free at https://web3forms.com to get
   your own key; replace the value below.
   ───────────────────────────────────────────── */
const WEB3FORMS_KEY = 'd8d0bce1-7596-48df-8dcf-867960f940dd'

const SECTIONS = ['hero', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact']

/* ── 404 fallback for unknown paths (SPA) ── */
const NotFound = () => (
  <section className="notfound">
    <div className="container notfound-inner">
      <span className="notfound-emoji">⚡</span>
      <h1 className="notfound-code">404</h1>
      <h2 className="notfound-title">Page Not Found</h2>
      <p className="notfound-text">
        The page you're looking for doesn't exist, was moved, or is still under construction.
      </p>
      <a href="/" className="btn btn-primary">
        <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> Back to Home
      </a>
    </div>
  </section>
)

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toastMessage, setToastMessage]     = useState('')
  const [showToast, setShowToast]           = useState(false)
  const [toastError, setToastError]         = useState(false)
  const [activeSection, setActiveSection]   = useState('hero')
  const [showScrollTop, setShowScrollTop]   = useState(false)
  const [formLoading, setFormLoading]       = useState(false)
  const [notFound, setNotFound]             = useState(typeof window !== 'undefined' && window.location.pathname !== '/')

  /* ── Entrance animation observer ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('animate-in') }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  /* ── Active nav section observer ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { threshold: 0.4 }
    )
    SECTIONS.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  /* ── Scroll-to-top visibility ── */
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── 404 detection on path change ── */
  useEffect(() => {
    const onPop = () => setNotFound(window.location.pathname !== '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  /* ── Helpers ── */
  const triggerToast = (msg, isError = false) => {
    setToastMessage(msg)
    setToastError(isError)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3500)
  }

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    triggerToast(`${label} copied to clipboard!`)
  }

  /* ── Web3Forms contact submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormLoading(true)
    try {
      const formData = new FormData(e.target)
      formData.append('access_key', WEB3FORMS_KEY)
      formData.append('subject', `Portfolio Contact: ${formData.get('name')}`)
      const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.success) {
        triggerToast('✅ Message sent! I\'ll get back to you soon.')
        e.target.reset()
      } else {
        throw new Error(data.message || 'Submission failed')
      }
    } catch (err) {
      triggerToast(`❌ Failed to send. Email me at aryasingh14600@gmail.com`, true)
    } finally {
      setFormLoading(false)
    }
  }

  if (notFound) return <NotFound />

  return (
    <div>
      {/* ═══════════════════ NAVBAR ═══════════════════ */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            ⚡ Arya<span>Singh</span>
          </div>

          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`}>
            {[
              ['About',          '#about'],
              ['Skills',         '#skills'],
              ['Experience',     '#experience'],
              ['Projects',       '#projects'],
              ['Contact',        '#contact'],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  className={activeSection === href.slice(1) ? 'active' : ''}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section id="hero" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-tag">
              <span></span> Available for Opportunities
            </div>
            <h1 className="hero-title">
              Hi, I'm <br />
              <span className="gradient-text">Arya Singh</span>
            </h1>
            <p className="hero-description">
              A passionate Software Developer specializing in crafting AI-powered solutions,
              scalable full-stack applications, and real-time visualization dashboards.
            </p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">
                Let's Connect <ArrowRight size={18} />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                View Resume <ExternalLink size={16} />
              </a>
              <a
                href="/resume.pdf"
                download="Arya_Singh_Resume.pdf"
                className="btn btn-secondary"
                style={{ padding: '0.9rem 1.2rem' }}
                title="Download Resume"
                onClick={() => triggerToast('Downloading resume PDF…')}
              >
                <Download size={18} />
              </a>
            </div>

            {/* Social Icons below CTA buttons */}
            <div className="hero-social-icons" style={{ marginTop: '2rem' }}>
              <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer" className="hero-social-icon" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/aryasingh014" target="_blank" rel="noopener noreferrer" className="hero-social-icon" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/rajput_a_r_y_a/" target="_blank" rel="noopener noreferrer" className="hero-social-icon" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="mailto:aryasingh14600@gmail.com" className="hero-social-icon" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-img-container">
            <div className="hero-img-wrapper">
              <img src={profileImg} alt="Arya Singh Portrait" loading="lazy" width="320" height="320" />
            </div>
            <div className="hero-img-ring"></div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ ABOUT & EDUCATION ═══════════════════ */}
      <section id="about">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-subtitle">Get to Know Me</span>
            <h2 className="section-title">About &amp; Education</h2>
          </div>

          <div className="about-grid">
            <div className="about-text glass-card animate-on-scroll">
              <h3>Career Objective</h3>
              <p>
                Seeking a challenging and growth-oriented opportunity where I can apply my technical expertise,
                problem-solving abilities, and hands-on project experience to develop innovative and impactful solutions.
              </p>
              <p>
                My goal is to continuously enhance my professional skills, contribute effectively to collaborative teams,
                and grow as a technology professional while delivering meaningful value to organisations.
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-secondary)', fontWeight: 600 }}>
                <MapPin size={18} /> Chhapra, Saran, Bihar, India
              </p>
            </div>

            <div className="glass-card animate-on-scroll">
              <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <GraduationCap /> Education Journey
              </h3>

              <div className="education-timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <span className="timeline-date">2022 – 2026</span>
                  <h4 className="timeline-title">Bachelor of Technology in Information Technology</h4>
                  <p className="timeline-subtitle">Excel Engineering College, Anna University</p>
                  <span className="timeline-gpa">CGPA: 8.45 (Till 7th Sem)</span>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <span className="timeline-date">2020</span>
                  <h4 className="timeline-title">Intermediate (12th)</h4>
                  <p className="timeline-subtitle">AND Public School (CBSE)</p>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <span className="timeline-date">2018</span>
                  <h4 className="timeline-title">Matriculation (10th)</h4>
                  <p className="timeline-subtitle">St. Joseph Academy (CBSE)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ SKILLS ═══════════════════ */}
      <section id="skills" style={{ background: 'rgba(6, 9, 20, 0.4)' }}>
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-subtitle">My Toolbox</span>
            <h2 className="section-title">Technical Expertise</h2>
          </div>

          <div className="skills-grid">
            <div className="skill-category technical glass-card animate-on-scroll">
              <h3><Cpu size={20} /> Languages &amp; Frameworks</h3>
              <div className="skills-list">
                {[
                  ['HTML & CSS',      'Advanced'],
                  ['Java',            'Intermediate'],
                  ['Python',          'Beginner'],
                  ['React.js',        'Intermediate'],
                  ['Node.js / Express','Intermediate'],
                ].map(([name, level]) => (
                  <div className="skill-item" key={name}>
                    <span>{name}</span>
                    <span className="skill-tag">{level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="skill-category tools glass-card animate-on-scroll">
              <h3><Wrench size={20} /> Tools &amp; Technologies</h3>
              <div className="skills-list">
                {[
                  ['Git & GitHub',       'Version Control'],
                  ['VS Code',            'IDE'],
                  ['IntelliJ IDEA',      'IDE'],
                  ['MongoDB',            'Database'],
                  ['FastAPI / Rest APIs', 'Backend'],
                ].map(([name, level]) => (
                  <div className="skill-item" key={name}>
                    <span>{name}</span>
                    <span className="skill-tag">{level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="skill-category soft glass-card animate-on-scroll">
              <h3><Brain size={20} /> Professional Qualities</h3>
              <div className="skills-list">
                {[
                  ['Teamwork',               'Collaboration'],
                  ['Leadership',             'Active Role'],
                  ['Time Management',        'Punctual'],
                  ['Effective Communication','Articulate'],
                  ['Problem Solving',        'Analytical'],
                ].map(([name, level]) => (
                  <div className="skill-item" key={name}>
                    <span>{name}</span>
                    <span className="skill-tag">{level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ EXPERIENCE ═══════════════════ */}
      <section id="experience">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-subtitle">Professional Background</span>
            <h2 className="section-title">Internships &amp; Roles</h2>
          </div>

          <div className="experience-list">
            {/* Kogniv — Jan 2026 (chronologically first) */}
            <div className="experience-card glass-card animate-on-scroll">
              <div className="experience-meta">
                <h3 className="experience-company">Cube AI Solution</h3>
                <span className="experience-role">AI Developer Intern</span>
                <span className="experience-date">Jan 2026</span>
              </div>
              <div className="experience-details">
                <h4>Kogniv — Enterprise Voice Assistant</h4>
                <ul>
                  <li>Developed an AI-powered voice assistant tailored for corporate workflows and customer interaction.</li>
                  <li>Utilised <strong>Python</strong>, <strong>FastAPI</strong>, <strong>LangChain</strong>, and <strong>OpenAI APIs</strong> to handle natural language understanding and speech.</li>
                  <li>Implemented real-time speech recognition and synthesis models.</li>
                  <li>Built robust backend REST APIs and integrated scalable cloud environments.</li>
                </ul>
              </div>
            </div>

            {/* HireFlow — April 2026 */}
            <div className="experience-card glass-card animate-on-scroll">
              <div className="experience-meta">
                <h3 className="experience-company">Cube AI Solution</h3>
                <span className="experience-role">Software Developer Intern</span>
                <span className="experience-date">April 2026</span>
              </div>
              <div className="experience-details">
                <h4>HireFlow — AI-Powered HRMS</h4>
                <ul>
                  <li>Built an end-to-end Human Resource Management System (HRMS) powered by Generative AI.</li>
                  <li>Integrated recruitment automation and predictive workforce analytics to streamline candidate sourcing and tracking.</li>
                  <li>Created smart task management workflows and automated payroll processing systems.</li>
                  <li>Developed an interactive HR assistant leveraging <strong>React.js</strong>, <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>MongoDB</strong>.</li>
                </ul>
              </div>
            </div>

            {/* SAIL */}
            <div className="experience-card glass-card animate-on-scroll">
              <div className="experience-meta">
                <h3 className="experience-company">Salem Steel Plant – SAIL</h3>
                <span className="experience-role">Industrial Trainee</span>
                <span className="experience-date">Feb 2025 – Apr 2025</span>
              </div>
              <div className="experience-details">
                <h4>PLC Data Visualization Dashboard</h4>
                <ul>
                  <li>Engineered a monitoring and metrics dashboard for Siemens S7-400 PLCs.</li>
                  <li>Utilised the <strong>OPC UA</strong> communication protocol for real-time secure industrial hardware communication.</li>
                  <li>Designed interface pipelines to visualise metrics such as temperature, voltage, and motor speeds.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ PROJECTS ═══════════════════ */}
      <section id="projects" style={{ background: 'rgba(6, 9, 20, 0.4)' }}>
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-subtitle">My Creative Work</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>

          <div className="projects-grid">
            {/* HireFlow */}
            <div className="project-card glass-card animate-on-scroll">
              <div className="project-icon"><Cpu size={24} /></div>
              <h3 className="project-title">HireFlow HRMS</h3>
              <p className="project-desc">
                An AI-driven Human Resource Management System with predictive candidate analysis, payroll automation,
                and a conversational HR assistant.
              </p>
              <div className="project-tags">
                {['React.js','Node.js','Express','MongoDB','GenAI'].map(t => (
                  <span className="project-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links-row">
                <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={14} /> GitHub
                </a>
                <a href="#contact" className="project-link">
                  Request Demo <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Kogniv */}
            <div className="project-card glass-card animate-on-scroll">
              <div className="project-icon"><Brain size={24} /></div>
              <h3 className="project-title">Kogniv Voice Assistant</h3>
              <p className="project-desc">
                An enterprise voice assistant with LLM query orchestration, speech-to-text synthesis, and microservices for business logic automation.
              </p>
              <div className="project-tags">
                {['Python','FastAPI','LangChain','OpenAI API'].map(t => (
                  <span className="project-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links-row">
                <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={14} /> GitHub
                </a>
                <a href="#contact" className="project-link">
                  Request Demo <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Speech to Sign */}
            <div className="project-card glass-card animate-on-scroll">
              <div className="project-icon"><Languages size={24} /></div>
              <h3 className="project-title">Speech-to-Sign Converter</h3>
              <p className="project-desc">
                Accessibility app converting real-time speech into 3D sign-language avatar animations with multi-device &amp; offline support.
              </p>
              <div className="project-tags">
                {['MediaPipe','TensorFlow','3D Avatars','AI/ML'].map(t => (
                  <span className="project-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links-row">
                <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={14} /> GitHub
                </a>
                <a href="#contact" className="project-link">
                  Request Demo <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* PLC Dashboard */}
            <div className="project-card glass-card animate-on-scroll">
              <div className="project-icon"><Wrench size={24} /></div>
              <h3 className="project-title">PLC Industrial Dashboard</h3>
              <p className="project-desc">
                An industrial-grade SCADA web dashboard monitoring temperature, voltage, and rotation speeds in real-time over OPC UA.
              </p>
              <div className="project-tags">
                {['OPC UA','React','Siemens S7-400','Industrial IoT'].map(t => (
                  <span className="project-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links-row">
                <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={14} /> GitHub
                </a>
                <a href="#contact" className="project-link">
                  Request Demo <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ CERTIFICATIONS ═══════════════════ */}
      <section id="certifications">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-subtitle">Credentials &amp; Achievements</span>
            <h2 className="section-title">Awards &amp; Certifications</h2>
          </div>

          <div className="extradetails-grid">
            {/* Certifications */}
            <div className="extra-card glass-card animate-on-scroll">
              <h3><CheckCircle size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Certifications</h3>
              <div className="certs-list">
                <div className="cert-item">
                  <CheckCircle size={20} className="cert-icon" />
                  <div className="cert-info">
                    <h4>ISRO Course Completion (AI &amp; ML)</h4>
                    <p>Certified in foundations of AI &amp; ML applications in Space Science.</p>
                  </div>
                </div>
                <div className="cert-item">
                  <CheckCircle size={20} className="cert-icon" />
                  <div className="cert-info">
                    <h4>NCC 'B' &amp; 'C' Certificates</h4>
                    <p>National Cadet Corps discipline and leadership service training.</p>
                  </div>
                </div>
                <div className="cert-item">
                  <Languages size={20} className="cert-icon" />
                  <div className="cert-info">
                    <h4>Languages</h4>
                    <p>Professional proficiency in <strong>English</strong> and bilingual fluency in <strong>Hindi</strong>.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Competitions & Awards */}
            <div className="extra-card glass-card animate-on-scroll">
              <h3><Trophy size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Competitions &amp; Awards</h3>
              <div className="awards-list">
                <h4 className="achievement-subtitle">Competitions</h4>
                <div className="award-item">
                  <Trophy size={20} className="award-icon" />
                  <div className="award-info">
                    <h4>2nd Prize — Project Competition</h4>
                    <p>Runner-up for designing an automated Bomb Detection robotics/IoT project.</p>
                  </div>
                </div>

                <h4 className="achievement-subtitle">Awards</h4>
                <div className="award-item">
                  <Award size={20} className="award-icon" />
                  <div className="award-info">
                    <h4>Best Outgoing Student Award (2025)</h4>
                    <p>Awarded by Excel Engineering College recognising academic excellence and contributions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ CONTACT ═══════════════════ */}
      <section id="contact">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-subtitle">Get in Touch</span>
            <h2 className="section-title">Let's Collaborate</h2>
          </div>

          <div className="contact-grid">
            <div className="contact-info animate-on-scroll">
              <p className="contact-info-desc">
                I'm always open to discussing new software development roles, internship opportunities,
                or technical collaborations. Shoot me a message or copy my contact details!
              </p>

              <div className="contact-cards">
                <div
                  className="contact-item"
                  onClick={() => copyToClipboard('aryasingh14600@gmail.com', 'Email')}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && copyToClipboard('aryasingh14600@gmail.com', 'Email')}
                >
                  <div className="contact-icon-box"><Mail size={20} /></div>
                  <div className="contact-text-box">
                    <h4>Email</h4>
                    <p>aryasingh14600@gmail.com</p>
                  </div>
                </div>

                <div
                  className="contact-item"
                  onClick={() => copyToClipboard('+916202086714', 'Phone Number')}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && copyToClipboard('+916202086714', 'Phone Number')}
                >
                  <div className="contact-icon-box"><Phone size={20} /></div>
                  <div className="contact-text-box">
                    <h4>Phone</h4>
                    <p>+91 62020 86714</p>
                  </div>
                </div>

                <a href="https://www.linkedin.com/in/aryasingh014" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon-box"><Linkedin size={20} /></div>
                  <div className="contact-text-box">
                    <h4>LinkedIn</h4>
                    <p>linkedin.com/in/aryasingh014</p>
                  </div>
                </a>

                <a href="https://www.instagram.com/rajput_a_r_y_a/" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon-box"><Instagram size={20} /></div>
                  <div className="contact-text-box">
                    <h4>Instagram</h4>
                    <p>@rajput_a_r_y_a</p>
                  </div>
                </a>

                <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <div className="contact-icon-box"><Github size={20} /></div>
                  <div className="contact-text-box">
                    <h4>GitHub</h4>
                    <p>github.com/aryasingh014</p>
                  </div>
                </a>
              </div>
            </div>

            {/* ── Web3Forms contact form ── */}
            <div className="glass-card animate-on-scroll">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                {/* honeypot anti-spam */}
                <input type="checkbox" name="botcheck" style={{ display: 'none' }} />

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    className="form-control"
                    placeholder="John Doe"
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    className="form-control"
                    placeholder="john@example.com"
                    autoComplete="email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    className="form-control"
                    placeholder="Tell me about your project or role…"
                  />
                </div>
                <button
                  type="submit"
                  className={`btn btn-primary${formLoading ? ' btn-loading' : ''}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={formLoading}
                >
                  {formLoading
                    ? <><div className="spinner" /> Sending…</>
                    : <>Send Message <ArrowRight size={18} /></>
                  }
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ TOAST ═══════════════════ */}
      <div
        className={`toast${showToast ? ' show' : ''}${toastError ? ' toast-error' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>

      {/* ═══════════════════ SCROLL-TO-TOP ═══════════════════ */}
      <button
        className={`scroll-top-btn${showScrollTop ? ' visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer>
        <div className="container footer-container">
          <div className="footer-text">
            © {new Date().getFullYear()} Arya Singh. All rights reserved.
          </div>
          <div className="footer-links">
            <a href="https://github.com/aryasingh014" target="_blank" rel="noopener noreferrer">
              <Github size={18} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/aryasingh014" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> LinkedIn
            </a>
            <a href="https://www.instagram.com/rajput_a_r_y_a/" target="_blank" rel="noopener noreferrer">
              <Instagram size={18} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
