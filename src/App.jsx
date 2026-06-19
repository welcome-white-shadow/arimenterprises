import { useState, useEffect } from 'react'
import {
  TbWorld,
  TbBuildingFactory2,
  TbPlant2,
  TbSolarPanel,
  TbSpeakerphone,
  TbPlane,
  TbUsersGroup,
  TbTruckDelivery,
  TbTargetArrow,
  TbRouteSquare,
  TbCpu,
  TbNetwork,
  TbHeartHandshake,
  TbArrowRight,
  TbArrowUpRight,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbX,
  TbBrandWhatsapp,
  TbPhone,
} from 'react-icons/tb'

/* WhatsApp: +91 98204 87811 */
const WA_NUMBER = '919820487811'
const WA_MSG = encodeURIComponent(
  "Hello ARIM Enterprises! I'd like to know more about your services.",
)
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`

const divisions = [
  {
    Icon: TbWorld,
    title: 'Trading, Import & Export',
    items: [
      'Global wholesale & import-export solutions',
      'Electronic equipment & machinery trading',
      'E-commerce & online retail services',
      'Warehousing, cargo handling & supply chain',
      'Business & management consultancy',
    ],
  },
  {
    Icon: TbBuildingFactory2,
    title: 'Manufacturing',
    items: [
      'Perfumes, cosmetics, sanitizers & specialty products',
      'Garment manufacturing',
      'Furniture & kitchen equipment production',
      'Food product manufacturing',
    ],
  },
  {
    Icon: TbPlant2,
    title: 'Agriculture & Farming',
    items: [
      'Crop cultivation & agricultural development',
      'Agricultural products trading & distribution',
      'Nursery & plant propagation services',
    ],
  },
  {
    Icon: TbSolarPanel,
    title: 'Renewable Energy & Technology',
    items: [
      'Solar & renewable energy solutions',
      'Computer, server & IT equipment supply',
      'IT & technology consulting',
    ],
  },
  {
    Icon: TbSpeakerphone,
    title: 'Media & Marketing',
    items: [
      'Advertising & digital marketing',
      'Media production & influencer solutions',
    ],
  },
  {
    Icon: TbPlane,
    title: 'Tour & Travel Services',
    items: [
      'Domestic & international travel solutions',
      'Tour packages & travel planning',
      'Visa assistance & travel support',
    ],
  },
  {
    Icon: TbUsersGroup,
    title: 'HR & Manpower Solutions',
    items: [
      'IT staffing & technical manpower support',
      'Non-IT recruitment & workforce solutions',
      'Permanent, contract & project-based hiring',
      'Corporate staffing support services',
    ],
  },
  {
    Icon: TbTruckDelivery,
    title: 'Transport & Logistics',
    items: [
      'Taxi & cab services',
      'Freight transport & logistics management',
      'Vehicle rental & support services',
    ],
  },
]

const reasons = [
  {
    Icon: TbTargetArrow,
    title: 'Multi-industry expertise',
    text: 'Deep operational know-how across nine distinct sectors under one trusted group.',
  },
  {
    Icon: TbRouteSquare,
    title: 'End-to-end solutions',
    text: 'From sourcing to delivery — we manage the full lifecycle so you don’t have to.',
  },
  {
    Icon: TbCpu,
    title: 'Technology-driven',
    text: 'Modern systems and digital workflows power every part of our operations.',
  },
  {
    Icon: TbNetwork,
    title: 'Strong business network',
    text: 'A reliable partner network spanning India and international markets.',
  },
  {
    Icon: TbHeartHandshake,
    title: 'Customer-focused approach',
    text: 'Long-term relationships built on transparency, quality and accountability.',
  },
]

const stats = [
  { value: '9+', label: 'Industries served' },
  { value: '100%', label: 'End-to-end delivery' },
  { value: 'India', label: '& global markets' },
  { value: '24/7', label: 'Business support' },
]

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#divisions', label: 'Divisions' },
  { href: '#why', label: 'Why Us' },
  { href: '#contact', label: 'Contact' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [enquiry, setEnquiry] = useState(null) // selected division title
  useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll + close on Escape while the enquiry popup is open
  useEffect(() => {
    if (!enquiry) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setEnquiry(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [enquiry])

  // Lock body scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const handleEnquirySubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = (fd.get('name') || '').toString().trim()
    const phone = (fd.get('phone') || '').toString().trim()
    const message = (fd.get('message') || '').toString().trim()
    const body =
      `New enquiry — ${enquiry}\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}` +
      (message ? `\nMessage: ${message}` : '')
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(body)}`, '_blank')
    setEnquiry(null)
  }

  return (
    <div className={`page ${menuOpen ? 'nav-open' : ''}`}>
      {/* ---------- Navbar ---------- */}
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <img src="logo.png" alt="ARIM Enterprises" className="brand-logo" />
            <span className="brand-text">
              <span className="brand-name">ARIM Enterprises</span>
              <span className="brand-tag">Command Excellence</span>
            </span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-sm" onClick={() => setMenuOpen(false)}>
              Get in touch <TbArrowUpRight />
            </a>
          </nav>

          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <TbX /> : <TbMenu2 />}
          </button>
        </div>
      </header>

      <div
        className={`nav-backdrop ${menuOpen ? 'show' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ---------- Hero ---------- */}
      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden="true">
          <span className="orb orb-1" />
          <span className="orb orb-2" />
          <span className="grid-lines" />
        </div>
        <div className="container hero-inner">
          <span className="hero-badge" data-reveal>
            <span className="dot" /> Diversified business group · Est. for the long run
          </span>
          <h1 data-reveal>
            Building enterprise value across{' '}
            <span className="accent">industries that matter.</span>
          </h1>
          <p className="hero-sub" data-reveal>
            ARIM Enterprises delivers scalable solutions in trading, manufacturing,
            agriculture, renewable energy, technology, media, travel, logistics and
            workforce — across India and international markets.
          </p>
          <div className="hero-actions" data-reveal>
            <a href="#divisions" className="btn">
              Explore our divisions <TbArrowRight />
            </a>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <TbBrandWhatsapp /> WhatsApp us
            </a>
          </div>

          <div className="hero-stats" data-reveal>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Overview ---------- */}
      <section className="section" id="about">
        <div className="container about-grid">
          <div className="about-copy" data-reveal>
            <span className="kicker">Company Overview</span>
            <h2>One group. Many industries. One standard of excellence.</h2>
            <p className="lead">
              ARIM Enterprises is a diversified business group delivering solutions across
              trading, manufacturing, agriculture, renewable energy, technology, media,
              travel, logistics and workforce solutions. We provide scalable business
              services across India and international markets — under a single banner of
              quality and accountability.
            </p>
            <a href="#divisions" className="link-arrow">
              See what we do <TbArrowRight />
            </a>
          </div>
          <div className="about-panel" data-reveal>
            <div className="panel-card">
              <img src="logo.png" alt="ARIM Enterprises" />
              <p className="panel-sub">
                A trusted partner for businesses that need reliability at scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Divisions ---------- */}
      <section className="section section-alt" id="divisions">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">What we do</span>
            <h2>Our business divisions</h2>
            <p className="section-intro">
              Eight specialised divisions working together to cover the full spectrum of
              your business needs.
            </p>
          </div>
          <div className="grid">
            {divisions.map((d, i) => (
              <article className="card" key={d.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
                <div className="card-icon">
                  <d.Icon />
                </div>
                <h3>{d.title}</h3>
                <ul>
                  {d.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="card-cta"
                  onClick={() => setEnquiry(d.title)}
                >
                  <TbBrandWhatsapp /> Enquire on WhatsApp
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why choose us ---------- */}
      <section className="section" id="why">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">Why ARIM Enterprises</span>
            <h2>Built for reliable, scalable growth</h2>
            <p className="section-intro">
              The principles that make us a dependable long-term partner.
            </p>
          </div>
          <div className="reasons">
            {reasons.map((r, i) => (
              <div className="reason" key={r.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
                <div className="reason-icon">
                  <r.Icon />
                </div>
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact / CTA ---------- */}
      <section className="section cta" id="contact">
        <div className="cta-bg" aria-hidden="true" />
        <div className="container cta-inner" data-reveal>
          <span className="kicker kicker-light">Get in touch</span>
          <h2>Let’s build something great together.</h2>
          <p>
            Looking for a trusted multi-industry partner? Reach out and our team will get
            back to you.
          </p>
          <div className="contact-rows">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="contact-row">
              <TbBrandWhatsapp /> +91 98204 87811
            </a>
            <a href="mailto:accounts@arimenterprises.in" className="contact-row">
              <TbMail /> accounts@arimenterprises.in
            </a>
            <span className="contact-row">
              <TbMapPin /> India · Serving global markets
            </span>
          </div>
          <div className="cta-actions">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-gold">
              <TbBrandWhatsapp /> Chat on WhatsApp
            </a>
            <a href="tel:+919820487811" className="btn btn-outline-light">
              <TbPhone /> Call us
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src="logo.png" alt="ARIM Enterprises" className="footer-logo" />
            <p className="footer-tag">
              A diversified business group driving innovation, growth and business
              excellence across industries.
            </p>
          </div>
          <div className="footer-col">
            <h5>Explore</h5>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h5>Contact</h5>
            <a href={WA_LINK} target="_blank" rel="noreferrer">
              +91 98204 87811
            </a>
            <a href="mailto:accounts@arimenterprises.in">accounts@arimenterprises.in</a>
            <span>India · Global markets</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} ARIM Enterprises. All rights reserved.</span>
        </div>
      </footer>

      {/* ---------- Enquiry popup ---------- */}
      {enquiry && (
        <div className="modal-backdrop" onClick={() => setEnquiry(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setEnquiry(null)}
              aria-label="Close"
            >
              <TbX />
            </button>
            <span className="kicker">Get a quote</span>
            <h3 className="modal-title">{enquiry}</h3>
            <p className="modal-sub">
              Share your details and we’ll continue the conversation on WhatsApp.
            </p>
            <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
              <input name="name" type="text" placeholder="Your name" required />
              <input name="phone" type="tel" placeholder="Phone / WhatsApp number" required />
              <textarea
                name="message"
                rows="3"
                placeholder="Tell us what you need (optional)"
              />
              <button type="submit" className="btn btn-gold modal-submit">
                <TbBrandWhatsapp /> Send on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ---------- Floating WhatsApp ---------- */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        className="wa-float"
        aria-label="Chat on WhatsApp"
      >
        <TbBrandWhatsapp />
      </a>
    </div>
  )
}

export default App
