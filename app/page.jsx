'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'


/* ===================== LogoMark ===================== */

// Reusable SVG mark inspired by the ZoFlowX logo —
// a stylized "X" formed by red, yellow and blue strokes.
// Used in the navbar, footer and decorative accents.

function LogoMark({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="lm-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="lm-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id="lm-yellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      {/* Blue stroke ↘ */}
      <path
        d="M6 6 L20 20 L14 26 L0 12 Z"
        fill="url(#lm-blue)"
        transform="translate(4 4)"
      />
      {/* Red stroke ↙ */}
      <path
        d="M22 6 L36 6 L18 24 L4 24 Z"
        fill="url(#lm-red)"
        transform="translate(0 4)"
        opacity="0.92"
      />
      {/* Yellow accent ↗ */}
      <path
        d="M22 22 L32 32 L26 32 L16 22 Z"
        fill="url(#lm-yellow)"
        transform="translate(0 0)"
      />
    </svg>
  )
}

/* ===================== ScrollTop ===================== */

function ScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      className={`scroll-top ${show ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <i className="bi bi-arrow-up" />
    </button>
  )
}

/* ===================== Navbar ===================== */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #ececec',
        padding: '0.75rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: scrolled
          ? '0 6px 24px rgba(0,0,0,0.06)'
          : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >

          {/* LEFT SIDE */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              flexShrink: 0,
            }}
          >

            {/* Logo */}
            <Link
              href="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
            <Image
  src="/zoflowx.com_.png"
  alt="ZoFlowX"
  width={165}
  height={48}
  priority
  style={{
    width: '165px',
    height: 'auto',
    objectFit: 'contain',
  }}
/>
            </Link>

            {/* Divider */}
            <div
              className="d-none d-lg-block"
              style={{
                width: 1,
                height: 52,
                background: '#dcdcdc',
              }}
            />

            {/* Zoho Partner Badge */}
            {/* <div
              className="d-none d-lg-flex"
              style={{
                alignItems: 'center',
              }}
            >
              <Image
                src="/zoflowx.com_.png"
                alt="Zoho Partner"
                width={85}
                height={48}
                style={{
                  width: '85px',
                  height: 'auto',
                  objectFit: 'contain',
                }}
              />
            </div> */}
          </div>

          {/* DESKTOP NAV */}
          <div
            className="d-none d-lg-flex align-items-center"
            style={{
              gap: 10,
            }}
          >
            {[
              ['Home', '/'],
              ['Case Studies', '#case-studies'],
              ['Solutions', '#services'],
              ['Products', '#'],
              ['Blogs', '#resources'],
              ['Contact Us', '#get-in-touch'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                style={{
                  fontFamily: 'Inter,sans-serif',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: '#374151',
                  padding: '8px 10px',
                  textDecoration: 'none',
                  position: 'relative',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#111827'

                  const underline =
                    e.currentTarget.querySelector('.nav-underline')

                  if (underline) {
                    underline.style.width = '100%'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#374151'

                  const underline =
                    e.currentTarget.querySelector('.nav-underline')

                  if (underline) {
                    underline.style.width = '0%'
                  }
                }}
              >
                {label}

                {/* Underline */}
                <span
                  className="nav-underline"
                  style={{
                    position: 'absolute',
                    left: 10,
                    bottom: 2,
                    width: '0%',
                    height: 2,
                    borderRadius: 10,
                    background:
                      'linear-gradient(90deg, #2563eb 0%, #eab308 50%, #ef4444 100%)',
                    transition: 'width 0.3s ease',
                  }}
                />
              </a>
            ))}
          </div>

          {/* RIGHT BUTTONS */}
          <div
            className="d-none d-lg-flex align-items-center"
            style={{
              gap: 16,
              flexShrink: 0,
            }}
          >

            {/* CTA BUTTON */}
            <a
            href ="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
              style={{
                background:
                  'linear-gradient(90deg, #2563eb 0%, #eab308 48%, #f97316 72%, #ef4444 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: 20,
                padding: '1rem 2.6rem',
                fontFamily: 'inter Sans,sans-serif',
                fontWeight: 700,
                fontSize: '0.95rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  'translateY(0)'
              }}
            >
              Talk to our Experts
            </a>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/918190009222"
              target="_blank"
              rel="noreferrer"
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                background: '#22c55e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                boxShadow: '0 8px 20px rgba(34,197,94,0.25)',
                transition: 'all 0.25s ease',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  'translateY(0)'
              }}
            >
              <i
                className="bi bi-whatsapp"
                style={{
                  color: '#fff',
                  fontSize: '1.7rem',
                }}
              />
            </a>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: '6px 10px',
              cursor: 'pointer',
            }}
          >
            <i
              className={`bi bi-${menuOpen ? 'x-lg' : 'list'}`}
              style={{
                fontSize: '1.2rem',
                color: '#111827',
              }}
            />
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div
            style={{
              padding: '18px 0 10px',
              borderTop: '1px solid #ececec',
              marginTop: 14,
            }}
          >
            {[
              ['Home', '/'],
              ['Case Studies', '#case-studies'],
              ['Solutions', '#services'],
              ['Blogs', '#resources'],
              ['Contact Us', '#get-in-touch'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '12px 4px',
                  fontFamily: 'Inter,sans-serif',
                  fontWeight: 600,
                  color: '#374151',
                  textDecoration: 'none',
                  borderBottom: '1px solid #f3f4f6',
                }}
              >
                {label}
              </a>
            ))}

            <div
              style={{
                marginTop: 16,
                display: 'flex',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <a
                href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
                style={{
                  background:
                    'linear-gradient(90deg, #2563eb 0%, #eab308 48%, #f97316 72%, #ef4444 100%)',
                  color: '#fff',
                  borderRadius: 16,
                  padding: '0.9rem 1.6rem',
                  fontFamily: 'inter Sans,sans-serif',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                }}
              >
                Talk to Experts
              </a>

              <a
                href="https://wa.me/918190009222"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: '#22c55e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <i
                  className="bi bi-whatsapp"
                  style={{
                    color: '#fff',
                    fontSize: '1.35rem',
                  }}
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

/* ===================== Footer ===================== */

const industriesList = [
  'Zoho for HR', 'Zoho for Healthcare', 'Zoho for Real Estate',
  'Zoho for Manufacturing', 'Zoho for E-commerce', 'Zoho for Travel',
  'Zoho for Finance', 'Zoho for Logistics', 'Zoho for Construction',
  'Zoho for Legal', 'Zoho for SaaS / IT', 'Zoho for Automotive',
]

const cities = [
  'Bangalore', 'Mumbai', 'Chennai', 'Hyderabad',
  'Pune', 'Delhi NCR', 'Ahmedabad', 'Kolkata',
  'Coimbatore', 'Jaipur', 'Kochi', 'Indore',
]

const company = [
  { label: 'Home',            href: '#hero' },
  { label: 'Industries',      href: '#industries' },
  { label: 'Solutions',       href: '#solutions' },
  { label: 'Why ZoFlowX',     href: '#why-us' },
  { label: 'Process',         href: '#process' },
  { label: 'Case Studies',    href: '#case-studies' },
  { label: 'Testimonials',    href: '#testimonials' },
  { label: 'FAQ',             href: '#faq' },
  { label: 'Contact',         href: '#contact' },
]

const related = [
  { label: 'Hire Zoho Developer',         href: '#' },
  { label: 'Zoho Customization Services', href: '#' },
  { label: 'Zoho CRM Data Migration',     href: '#' },
]

const socials = [
  { icon: 'bi-linkedin',   href: 'https://www.linkedin.com/in/arulraj-inboxist/', color: '#0a66c2', label: 'LinkedIn' },
  { icon: 'bi-whatsapp',   href: 'https://wa.me/918190009222',                    color: '#25d366', label: 'WhatsApp' },
  { icon: 'bi-envelope',   href: 'mailto:info@zoflowx.com',                       color: '#dc2626', label: 'Email' },
  { icon: 'bi-telephone',  href: 'tel:+918190009222',                             color: '#2563eb', label: 'Call' },
]

function Footer() {
  return (
    <footer style={{
      background: '#0b1220',
      color: 'rgba(255,255,255,0.78)',
      position: 'relative', overflow: 'hidden',
      paddingTop: 70, paddingBottom: 30,
    }}>
      <div aria-hidden style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        background: 'var(--grad-tri)',
      }} />

      <div aria-hidden style={{
        position: 'absolute', top: '-15%', left: '-5%', width: 460, height: 460,
        background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 65%)', filter: 'blur(40px)',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '-25%', right: '-5%', width: 460, height: 460,
        background: 'radial-gradient(circle, rgba(245,158,11,0.14), transparent 65%)', filter: 'blur(40px)',
      }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.10 }} className="grid-pattern-light" />

      <div className="container position-relative">
        <div className="row g-5">
          {/* Brand block */}
          <div className="col-lg-4">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <LogoMark />
              <span style={{
                fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
                fontSize: '1.45rem', color: '#fff', letterSpacing: '-0.018em',
              }}>ZoFlowX</span>
            </div>

            <p style={{
              fontFamily: 'Inter,sans-serif', color: 'rgba(255,255,255,0.7)',
              fontSize: '0.94rem', lineHeight: 1.72, marginBottom: 20, maxWidth: 380,
            }}>
              A Zoho Authorized Partner that configures the Zoho stack around how your industry actually operates — not the textbook version. Designed, built, integrated and maintained for the long term.
            </p>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '8px 14px', borderRadius: 50,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              marginBottom: 22, fontFamily: 'Inter,sans-serif', fontSize: '0.84rem',
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', background: '#10b981',
                boxShadow: '0 0 12px rgba(16,185,129,0.6)',
              }} />
              <span style={{ color: 'rgba(255,255,255,0.92)', fontWeight: 600 }}>Zoho Authorized Partner · India</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
              <a href="mailto:info@zoflowx.com" style={{
                color: 'rgba(255,255,255,0.78)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10,
                fontFamily: 'Inter,sans-serif', fontSize: '0.9rem', transition: 'color 0.28s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#fcd34d'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.78)'}
              >
                <i className="bi bi-envelope-fill" style={{ color: '#fca5a5' }} /> info@zoflowx.com
              </a>
              <a href="tel:+918190009222" style={{
                color: 'rgba(255,255,255,0.78)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10,
                fontFamily: 'Inter,sans-serif', fontSize: '0.9rem', transition: 'color 0.28s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#fcd34d'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.78)'}
              >
                <i className="bi bi-telephone-fill" style={{ color: '#93c5fd' }} /> +91 8190 009 222
              </a>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} style={{
                  width: 40, height: 40, borderRadius: 11,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.86)', fontSize: '1.05rem',
                  textDecoration: 'none', transition: 'all 0.3s var(--ease-out)',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = s.color
                    e.currentTarget.style.color = '#fff'
                    e.currentTarget.style.borderColor = s.color
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = `0 10px 24px ${s.color}44`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.86)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.boxShadow = ''
                  }}
                >
                  <i className={`bi ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Industries */}
          <div className="col-md-6 col-lg-3">
            <h5 style={{
              fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
              fontSize: '0.95rem', color: '#fff', marginBottom: 18,
              letterSpacing: '-0.01em',
            }}>Industries We Serve</h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
              {industriesList.map(svc => (
                <li key={svc}>
                  <a href="#industries" style={{
                    color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
                    fontFamily: 'Inter,sans-serif', fontSize: '0.88rem',
                    transition: 'color 0.28s, transform 0.28s', display: 'inline-block',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#fcd34d'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = '' }}
                  >{svc}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Related */}
          <div className="col-md-6 col-lg-2">
            <h5 style={{
              fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
              fontSize: '0.95rem', color: '#fff', marginBottom: 18, letterSpacing: '-0.01em',
            }}>Company</h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
              {company.map(c => (
                <li key={c.label}>
                  <a href={c.href} style={{
                    color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
                    fontFamily: 'Inter,sans-serif', fontSize: '0.88rem',
                    transition: 'color 0.28s, transform 0.28s', display: 'inline-block',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#93c5fd'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = '' }}
                  >{c.label}</a>
                </li>
              ))}
            </ul>

            <h5 style={{
              fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
              fontSize: '0.95rem', color: '#fff', marginBottom: 18, letterSpacing: '-0.01em',
            }}>Related Pages</h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
              {related.map(r => (
                <li key={r.label}>
                  <a href={r.href} style={{
                    color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
                    fontFamily: 'Inter,sans-serif', fontSize: '0.88rem',
                    transition: 'color 0.28s, transform 0.28s', display: 'inline-block',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#fca5a5'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = '' }}
                  >{r.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities + CTA */}
          <div className="col-lg-3">
            <h5 style={{
              fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
              fontSize: '0.95rem', color: '#fff', marginBottom: 18, letterSpacing: '-0.01em',
            }}>Indian Cities We Serve</h5>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {cities.map(city => (
                <span key={city} style={{
                  display: 'inline-block', padding: '6px 12px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  borderRadius: 50, color: 'rgba(255,255,255,0.78)',
                  fontFamily: 'Inter,sans-serif', fontSize: '0.78rem',
                  transition: 'all 0.28s var(--ease-out)', cursor: 'default',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(245,158,11,0.20)'
                    e.currentTarget.style.borderColor = 'rgba(245,158,11,0.50)'
                    e.currentTarget.style.color = '#fcd34d'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.78)'
                    e.currentTarget.style.transform = ''
                  }}
                >{city}</span>
              ))}
            </div>

            <div style={{
              marginTop: 22, padding: '16px 18px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: 14,
            }}>
              <div style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 600, fontSize: '0.88rem', color: '#fff', marginBottom: 4 }}>
                Ready to start?
              </div>
              <div style={{ fontFamily: 'Inter,sans-serif', fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', marginBottom: 10, lineHeight: 1.55 }}>
                Book a free 30-min Zoho audit. Get a clear answer on fit.
              </div>
              <a href="#contact" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                fontFamily: 'inter Sans,sans-serif', fontWeight: 700,
                fontSize: '0.84rem', color: '#fcd34d', textDecoration: 'none',
                transition: 'gap 0.28s',
              }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}
              >
                Book my free Zoho audit <i className="bi bi-arrow-right" />
              </a>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 50, paddingTop: 22, borderTop: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 14,
        }}>
          <div style={{ fontFamily: 'Inter,sans-serif', fontSize: '0.84rem', color: 'rgba(255,255,255,0.55)' }}>
            © {new Date().getFullYear()} ZoFlowX · Inboxist Martech Solutions Pvt Ltd. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
            <a href="#" style={{
              fontFamily: 'Inter,sans-serif', fontSize: '0.84rem',
              color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
              transition: 'color 0.28s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = '#fcd34d'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
            >Privacy Policy</a>
            <a href="#" style={{
              fontFamily: 'Inter,sans-serif', fontSize: '0.84rem',
              color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
              transition: 'color 0.28s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = '#fcd34d'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
            >Terms of Service</a>
            <a href="#" style={{
              fontFamily: 'Inter,sans-serif', fontSize: '0.84rem',
              color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
              transition: 'color 0.28s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = '#fcd34d'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
            >Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ===================== TrustedBrands ===================== */

// Trust strip — businesses whose dashboards we've shipped
const brands = [
  { name: 'Rank Me Now', alt: 'Rank Me Now logo', src: '/rank-me-now-logo.webp' },
  { name: 'Innoval Digital Solutions', alt: 'Innoval Digital Solutions logo', src: '/innoval-logo.png' },
  { name: 'Banana Life', alt: 'Banana Life logo', src: '/banana_life_logo.jfif.jpeg' },
  { name: 'MB Logistics', alt: 'MB Logistics logo', src: '/mb-logistics-logo.jfif.jpeg' },
  { name: 'Cflow', alt: 'Cflow logo', src: '/cflow-logo.jfif' },
  { name: 'Camp Monk', alt: 'Camp Monk logo', src: '/camp-monk-logo.jfif.jpeg' },
  { name: 'Shiv Tours & Travels', alt: 'Shiv Tours And Travels Tirunelveli logo', src: '/shiv-tours-and-travels-logo.png' },
  { name: 'TN Spaces · True North Co', alt: 'TN Spaces by True North Co logo', src: '/tn-spaces-logo.png' },
]

const tcolors = ['#2563eb', '#dc2626', '#f59e0b']

function TrustedBrands() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const marqueeBrands = [...brands, ...brands]

  return (
    <section ref={ref} id="brands" style={{
      background: '#fff', padding: '70px 0 60px', position: 'relative',
      borderTop: '1px solid #f0ece6', borderBottom: '1px solid #f0ece6',
    }}>
      <div className="container">
        <div className="text-center fade-up" style={{ marginBottom: 28 }}>
          <span style={{
            fontFamily: 'Inter,sans-serif', fontSize: '0.72rem',
            fontWeight: 600, letterSpacing: 2.5, textTransform: 'uppercase',
            color: '#64748b',
          }}>Trusted by 200+ businesses across 14 industries</span>
        </div>

        <div className="fade-up marquee">
          <div className="marquee-track" style={{ animation: 'marquee-x 36s linear infinite' }}>
            {marqueeBrands.map((b, i) => {
              const c = tcolors[i % 3]
              return (
                <div key={i} title={b.alt} style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  gap: 12, padding: '18px 32px', flexShrink: 0,
                  background: '#fafaf7', border: '1px solid #e8e3dc', borderRadius: 16,
                  minWidth: 220, transition: 'all 0.3s var(--ease-out)',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.borderColor = c
                    e.currentTarget.style.boxShadow = `0 14px 32px ${c}1f`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.borderColor = '#e8e3dc'
                    e.currentTarget.style.boxShadow = ''
                  }}
                >
                  {/* Circular logo on the left */}
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: '#fff', border: '1px solid #e8e3dc',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden', flexShrink: 0,
                  }}>
                    <img
                      src={b.src}
                      alt={b.alt}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4 }}
                      onError={e => {
                        e.currentTarget.style.display = 'none'
                        e.currentTarget.nextElementSibling.style.display = 'flex'
                      }}
                    />
                    {/* Fallback letter badge (only if image fails) */}
                    <span style={{
                      display: 'none', width: '100%', height: '100%',
                      alignItems: 'center', justifyContent: 'center',
                      background: 'var(--grad-tri)', color: '#fff',
                      fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
                      fontSize: '0.95rem',
                    }}>
                      {b.name.charAt(0)}
                    </span>
                  </div>

                  {/* Brand name */}
                  <span style={{
                    fontFamily: 'inter Sans,sans-serif', fontWeight: 700,
                    fontSize: '0.95rem', color: '#0b1220', whiteSpace: 'nowrap',
                  }}>{b.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== CaseStudies ===================== */

// Section 5 — Real builds. Real results
const cases = [
  {
    industry: 'Travel & Hospitality',
    color: '#2563eb',
    icon: 'bi-airplane-fill',
    company: 'Shiv Tours & Travels',
    headline: 'Booking workflow on autopilot, repeat customers tracked properly',
    summary:
      'Replaced WhatsApp + Excel chaos with a unified Zoho CRM, Books and Flow stack. Itinerary templates, automated quote-to-booking and a post-trip engagement loop.',
    metrics: [
      { label: 'Booking TAT',    value: '3d → 4h' },
      { label: 'Repeat rate',    value: '+38%' },
      { label: 'Manual tasks',   value: '−72%' },
    ],
    stack: ['Zoho CRM', 'Zoho Books', 'Zoho Flow', 'Zoho Sign'],
  },
  {
    industry: 'Paper Distribution',
    color: '#dc2626',
    icon: 'bi-bar-chart-fill',
    company: 'Image Star · Chennai',
    headline: 'Tally to Zoho Books, clean migration, GST-ready invoicing',
    summary:
      'Migrated 1,522 customers and 506 vendors from Tally with zero data loss. Custom GST tax invoice template, AR ageing, and finance review collapsed from 90 minutes to 10.',
    metrics: [
      { label: 'Migration time', value: '4 weeks' },
      { label: 'Customers',      value: '1,522' },
      { label: 'Manual exports', value: '0' },
    ],
    stack: ['Zoho Books', 'GST', 'Tally Migration', 'AR Ageing'],
  },
  {
    industry: 'Construction',
    color: '#f59e0b',
    icon: 'bi-bricks',
    company: 'Brite Decking · Australia',
    headline: 'Lead-to-revenue architecture with UTM cascade',
    summary:
      'Designed a 5-stage pipeline (Lead → Opp → Estimate → Sales Order → Invoice) wired into Zoho CRM, Books and Avanser call tracking. 7-step UTM source cascade for true attribution.',
    metrics: [
      { label: 'Win-rate clarity', value: '100%' },
      { label: 'Lead-to-quote',    value: '3d → 6h' },
      { label: 'Source attrib.',   value: '100%' },
    ],
    stack: ['Zoho CRM', 'Zoho Books', 'Avanser', 'UTM cascade'],
  },
]

function CaseStudies() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="case-studies" ref={ref} style={{ background: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '5%', right: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(220,38,38,0.06), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '5%', left: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.06), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">Case Studies</div>
            <h2 className="section-title">
              Real businesses. <span className="grad-blue-red">Real Zoho One rebuilds</span>
            </h2>
            <p className="section-sub">
              Every project ZoFlowX takes on ends in a measurable change, faster operations, cleaner data, better margins. Here's what that looks like in practice.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0 d-none d-lg-block">
            <a href="#contact" className="link-reveal">
              Read all case studies <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        <div className="row g-4">
          {cases.map((c, i) => (
            <div key={c.company} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
                padding: '28px 26px', height: '100%',
                transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(-7px)'
                  el.style.boxShadow = `0 30px 70px ${c.color}22`
                  el.style.borderColor = c.color
                  el.querySelector('.cs-bar').style.transform = 'scaleX(1)'
                  el.querySelector('.cs-icon').style.background = c.color
                  el.querySelector('.cs-icon').style.color = '#fff'
                  el.querySelector('.cs-icon').style.transform = 'rotate(-6deg) scale(1.08)'
                  el.querySelector('.cs-glow').style.opacity = '1'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.cs-bar').style.transform = 'scaleX(0)'
                  el.querySelector('.cs-icon').style.background = `${c.color}15`
                  el.querySelector('.cs-icon').style.color = c.color
                  el.querySelector('.cs-icon').style.transform = ''
                  el.querySelector('.cs-glow').style.opacity = '0'
                }}
              >
                <div className="cs-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: c.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.45s ease-out',
                }} />
                <div className="cs-glow" aria-hidden style={{
                  position: 'absolute', top: -60, right: -60, width: 220, height: 220,
                  borderRadius: '50%', background: `radial-gradient(circle, ${c.color}22, transparent 70%)`,
                  opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none',
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, position: 'relative' }}>
                  <div className="cs-icon" style={{
                    width: 52, height: 52, borderRadius: 13,
                    background: `${c.color}15`, color: c.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.45rem', transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)', flexShrink: 0,
                  }}>
                    <i className={`bi ${c.icon}`} />
                  </div>
                  <span style={{
                    background: `${c.color}10`, color: c.color,
                    fontSize: '0.66rem', fontWeight: 600, letterSpacing: 1.5,
                    textTransform: 'uppercase', padding: '4px 10px', borderRadius: 50,
                    fontFamily: 'Inter,sans-serif',
                  }}>{c.industry}</span>
                </div>

                <div style={{
                  fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
                  fontSize: '0.84rem', color: '#64748b', marginBottom: 6,
                  letterSpacing: '0.02em',
                }}>{c.company}</div>

                <h3 style={{
                  fontSize: '1.08rem', fontWeight: 600, marginBottom: 12,
                  color: '#0b1220', fontFamily: 'inter Sans,sans-serif',
                  lineHeight: 1.32, letterSpacing: '-0.012em',
                }}>{c.headline}</h3>

                <p style={{
                  fontSize: '0.9rem', color: '#64748b', lineHeight: 1.72,
                  marginBottom: 18, fontFamily: 'Inter,sans-serif', flex: 1,
                }}>{c.summary}</p>

                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
                  padding: '14px 0', borderTop: '1px solid #f0ece6', borderBottom: '1px solid #f0ece6',
                  marginBottom: 16,
                }}>
                  {c.metrics.map((m, mi, marr) => (
                    <div key={m.label} style={{
                      textAlign: 'center', padding: '0 6px',
                      borderRight: mi < marr.length - 1 ? '1px solid #f0ece6' : 'none',
                    }}>
                      <div style={{
                        fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
                        fontSize: '0.98rem', color: c.color, marginBottom: 3, lineHeight: 1.1,
                      }}>{m.value}</div>
                      <div style={{
                        fontSize: '0.66rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif',
                        lineHeight: 1.3,
                      }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {c.stack.map(s => (
                    <span key={s} style={{
                      fontSize: '0.7rem', fontWeight: 600,
                      background: '#f6f1ea', color: '#475569',
                      padding: '3px 9px', borderRadius: 50,
                      fontFamily: 'Inter,sans-serif',
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up text-center d-lg-none" style={{ marginTop: 40 }}>
          <a href="#contact" className="link-reveal">
            Read all case studies <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ===================== Testimonials ===================== */

const testimonials = [
  {
    color: '#2563eb',
    quote: "We run a bike and car accessories shop and were looking for a better way to manage our billing and inventory. A friend suggested this team, and they walked us through Zoho Books and Zoho Inventory in a very simple way. They are one of the best Zoho partners we've come across. No technical terms, just practical solutions. Really happy with the support we received.",
    name: 'Shijith V R', role: 'CEO - Kumari PitShop', initial: 'VR', rating: 5,
  },
  {
    color: '#dc2626',
    quote: "Thanks a ton Mr. Arul & ZoFlowX team!! ZoFlowX sets a benchmark as one of the best Zoho partners in Chennai. Their expertise, strategic approach, and customer-first mindset make them a trusted Zoho consultant in Chennai. They go beyond implementation—offering insights, optimization, and scalable solutions tailored to business growth. For anyone seeking top-tier Zoho consultants in Chennai or a dependable Zoho partner in Chennai, ZoFlowX is an excellent choice.",
    name: 'Sankara Subramanian A', role: 'Founder-TN Spaces', initial: 'SS', rating: 5,
  },
  {
    color: '#f59e0b',
    quote: "We partnered with ZoFlowX at Cflow (Cavintek) for our Zoho CRM implementation, and the experience has been outstanding. The team at ZoFlowX listens, understands your exact requirement, and comes back with a better solution than what you asked for. The entire ZoFlowX team is proactive, reachable in real time, and genuinely invested in making things work. We went live within a week. Post-implementation support has been just as strong. Pricing is fair and transparent. If you're looking for a Zoho implementation partner who treats your business like their own, ZoFlowX is the one.",
    name: 'Kishore PA', role: 'Cflow · Cavintek', initial: 'KP', rating: 5,
  },
]

function TestimonialModal({ t, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(11,18,32,0.55)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        animation: 'fadeInOverlay 0.25s ease',
      }}
    >
      <style>{`
        @keyframes fadeInOverlay { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUpModal { from { opacity: 0; transform: translateY(24px) scale(0.97) } to { opacity: 1; transform: translateY(0) scale(1) } }
      `}</style>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: 24,
          padding: '40px 36px 32px',
          maxWidth: 560,
          width: '100%',
          position: 'relative',
          boxShadow: `0 40px 100px ${t.color}30, 0 8px 32px rgba(0,0,0,0.18)`,
          border: `1.5px solid ${t.color}40`,
          animation: 'slideUpModal 0.3s cubic-bezier(.2,.7,.2,1)',
        }}
      >
        {/* Top accent bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: t.color, borderRadius: '24px 24px 0 0',
        }} />

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: 16, right: 16,
            width: 32, height: 32, borderRadius: '50%',
            border: '1px solid #e8e3dc',
            background: '#f8f7f5',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', fontSize: '1rem', color: '#64748b',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = t.color; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = t.color }}
          onMouseLeave={e => { e.currentTarget.style.background = '#f8f7f5'; e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = '#e8e3dc' }}
        >
          <i className="bi bi-x" />
        </button>

        {/* Big quote icon */}
        <i className="bi bi-quote" style={{
          position: 'absolute', top: 18, right: 56,
          fontSize: '3.5rem', color: t.color, opacity: 0.13, lineHeight: 1,
        }} />

        {/* Stars */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
          {[...Array(t.rating)].map((_, si) => (
            <i key={si} className="bi bi-star-fill" style={{ color: '#f59e0b', fontSize: '0.92rem' }} />
          ))}
        </div>

        {/* Full quote */}
        <p style={{
          fontSize: '0.97rem', color: '#0b1220', lineHeight: 1.78,
          fontFamily: 'Inter,sans-serif', fontStyle: 'italic',
          marginBottom: 28,
        }}>"{t.quote}"</p>

        {/* Author */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14,
          paddingTop: 20, borderTop: '1px solid #f0ece6',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: t.color, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Inter,sans-serif', fontWeight: 600,
            fontSize: '0.9rem', flexShrink: 0,
            boxShadow: `0 6px 16px ${t.color}40`,
          }}>{t.initial}</div>
          <div>
            <div style={{ fontFamily: 'Inter,sans-serif', fontWeight: 600, fontSize: '0.94rem', color: '#0b1220' }}>{t.name}</div>
            <div style={{ fontSize: '0.79rem', color: '#64748b', fontFamily: 'Inter,sans-serif', marginTop: 2 }}>{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Testimonials() {
  const ref = useRef(null)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="testimonials" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        .t-card-quote {
          display: -webkit-box;
          -webkit-line-clamp: 7;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .t-read-more {
          background: none;
          border: none;
          padding: 0;
          font-family: Inter, sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          margin-top: 8px;
          transition: gap 0.2s;
        }
        .t-read-more:hover { gap: 7px; }
        .t-card {
          background: #fff;
          border: 1px solid #e8e3dc;
          border-radius: 22px;
          padding: 30px 26px 24px;
          height: 100%;
          transition: all 0.4s cubic-bezier(.2,.7,.2,1);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
        }
      `}</style>

      <div aria-hidden style={{
        position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)',
        fontSize: '20rem', fontFamily: 'Inter,sans-serif',
        fontWeight: 900, color: 'rgba(11,18,32,0.025)', lineHeight: 1,
        pointerEvents: 'none', userSelect: 'none',
      }}>"</div>

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 800, margin: '0 auto 60px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label section-label-yellow">Testimonials</span>
          </div>
          <h2 style={{fontWeight:700}} className="section-title">
  What clients say after <span className="grad-blue-red">working with ZoFlowX</span>
</h2>
          <p className="section-sub mx-auto">
            We don't take on projects we can't win. The clients we do work with tend to stick around for years.
          </p>
        </div>

        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`col-md-6 col-lg-4 fade-up ${['zx-sl','zx-su','zx-sr'][i % 3]}`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div
                className="t-card"
                onClick={() => setActive(t)}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(-6px)'
                  el.style.boxShadow = `0 30px 70px ${t.color}24`
                  el.style.borderColor = t.color
                  el.querySelector('.t-bar').style.transform = 'scaleX(1)'
                  el.querySelector('.t-quote-icon').style.opacity = '1'
                  el.querySelector('.t-avatar').style.transform = 'scale(1.04)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.t-bar').style.transform = 'scaleX(0)'
                  el.querySelector('.t-quote-icon').style.opacity = '0.18'
                  el.querySelector('.t-avatar').style.transform = ''
                }}
              >
                <div className="t-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: t.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.45s ease-out',
                }} />

                <i className="bi bi-quote t-quote-icon" style={{
                  position: 'absolute', top: 14, right: 18, fontSize: '4rem',
                  color: t.color, opacity: 0.18, lineHeight: 1,
                  transition: 'opacity 0.4s',
                }} />

                {/* Stars */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 14, position: 'relative', zIndex: 1 }}>
                  {[...Array(t.rating)].map((_, si) => (
                    <i key={si} className="bi bi-star-fill" style={{ color: '#f59e0b', fontSize: '0.92rem' }} />
                  ))}
                </div>

                {/* Truncated quote */}
                <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
                  <p className="t-card-quote" style={{
                    fontSize: '0.95rem', color: '#0b1220', lineHeight: 1.72,
                    fontFamily: 'Inter,sans-serif', fontStyle: 'italic',
                    marginBottom: 0,
                  }}>"{t.quote}"</p>

                  {/* Fade-out gradient over text */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: 40,
                    background: 'linear-gradient(to bottom, transparent, #fff)',
                    pointerEvents: 'none',
                  }} />
                </div>

                {/* Read more */}
                <button
                  className="t-read-more"
                  style={{ color: t.color, marginTop: 12, position: 'relative', zIndex: 1 }}
                  onClick={e => { e.stopPropagation(); setActive(t) }}
                >
                  Read full review <i className="bi bi-arrow-right" style={{ fontSize: '0.78rem' }} />
                </button>

                {/* Author */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  paddingTop: 16, marginTop: 8, borderTop: '1px solid #f0ece6',
                }}>
                  <div className="t-avatar" style={{
                    width: 46, height: 46, borderRadius: '50%',
                    background: t.color, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Inter,sans-serif', fontWeight: 600,
                    fontSize: '0.88rem', flexShrink: 0,
                    boxShadow: `0 6px 16px ${t.color}40`,
                    transition: 'transform 0.4s cubic-bezier(.2,.7,.2,1)',
                  }}>{t.initial}</div>
                  <div>
                    <div style={{ fontFamily: 'Inter,sans-serif', fontWeight: 600, fontSize: '0.92rem', color: '#0b1220' }}>{t.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', fontFamily: 'Inter,sans-serif', marginTop: 1 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

       <div className="fade-up text-center" style={{ marginTop: 56 }}>
  <p style={{ color: '#475569', fontFamily: 'Inter,sans-serif', fontSize: '0.96rem', marginBottom: 18 }}>
    Want to be the next happy ZoFlowX client? Start with a free 60-minute call.
  </p>
  <a
    href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
    className="btn-primary-custom ahover"
    style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)' }}
  >
    Book my free walk-through <i className="bi bi-arrow-right" />
  </a>
</div>
      </div>

      {/* Modal */}
      {active && <TestimonialModal t={active} onClose={() => setActive(null)} />}
    </section>
  )
}

/* ===================== Resources ===================== */

// Section 7 — Insights: Practical reads from the ZoFlowX desk
const articles = [
  {
    color: '#2563eb', category: 'Zoho One', readTime: '7 min read',
    title: 'Are you using all of Zoho One, or paying for apps you never opened?',
    excerpt: "A simple audit to find which of your 40+ Zoho One apps are actually earning their keep, and how to switch the rest on.",
    icon: 'bi-grid-3x3-gap-fill',
  },
  {
    color: '#dc2626', category: 'Integration', readTime: '9 min read',
    title: 'Making CRM, Books and People finally talk to each other',
    excerpt: "The exact way we wire Zoho One apps so a closed deal creates an invoice and kicks off onboarding, with zero manual re-entry.",
    icon: 'bi-arrow-left-right',
  },
  {
    color: '#f59e0b', category: 'Zoho Creator', readTime: '6 min read',
    title: 'When a custom Zoho Creator app beats buying more software',
    excerpt: "Partner logins, field forms, approval flows, when building inside Zoho saves you a subscription, and when it quietly becomes a headache.",
    icon: 'bi-tools',
  },
]

function Resources() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="resources" ref={ref} style={{ background: '#fafaf7', position: 'relative' }}>
      <div className="container">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">Insights</div>
            <h2 className="section-title">
              Helpful guides for <span className="grad-blue-red">Zoho One</span>
            </h2>
            <p className="section-sub">
              Easy articles that show you what works, and how to use it in your business.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0 d-none d-lg-block">
            <a href="#" className="link-reveal">
              Read All Insights <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        <div className="row g-4">
          {articles.map((a, i) => (
            <div key={a.title} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <article style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
                padding: '0', height: '100%',
                transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', flexDirection: 'column', cursor: 'pointer',
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(-6px)'
                  el.style.boxShadow = `0 30px 70px ${a.color}22`
                  el.style.borderColor = a.color
                  el.querySelector('.rs-image').style.transform = 'scale(1.05)'
                  el.querySelector('.rs-icon').style.transform = 'rotate(-6deg) scale(1.08)'
                  el.querySelector('.rs-arrow').style.transform = 'translateX(6px)'
                  el.querySelector('.rs-title').style.color = a.color
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.rs-image').style.transform = ''
                  el.querySelector('.rs-icon').style.transform = ''
                  el.querySelector('.rs-arrow').style.transform = ''
                  el.querySelector('.rs-title').style.color = '#0b1220'
                }}
              >
                <div className="rs-image" style={{
                  height: 160,
                  background: `linear-gradient(135deg, ${a.color}1a 0%, ${a.color}33 100%)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative', overflow: 'hidden',
                  transition: 'transform 0.5s cubic-bezier(.2,.7,.2,1)',
                }}>
                  <div aria-hidden style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `radial-gradient(${a.color}40 1px, transparent 1px)`,
                    backgroundSize: '20px 20px', opacity: 0.4,
                  }} />
                  <div className="rs-icon" style={{
                    width: 72, height: 72, borderRadius: 18,
                    background: '#fff', color: a.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2rem', boxShadow: `0 12px 28px ${a.color}30`,
                    transition: 'transform 0.4s cubic-bezier(.2,.7,.2,1)',
                  }}>
                    <i className={`bi ${a.icon}`} />
                  </div>
                </div>

                <div style={{ padding: '24px 24px 26px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <span style={{
                      background: `${a.color}15`, color: a.color,
                      fontSize: '0.66rem', fontWeight: 600, letterSpacing: 1.5,
                      textTransform: 'uppercase', padding: '4px 10px', borderRadius: 50,
                      fontFamily: 'Inter,sans-serif',
                    }}>{a.category}</span>
                    <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif' }}>
                      <i className="bi bi-clock" style={{ marginRight: 4 }} />{a.readTime}
                    </span>
                  </div>

                  <h3 className="rs-title" style={{
                    fontSize: '1.05rem', fontWeight: 600, marginBottom: 10,
                    color: '#0b1220', fontFamily: 'inter Sans,sans-serif',
                    lineHeight: 1.35, letterSpacing: '-0.012em', transition: 'color 0.3s',
                  }}>{a.title}</h3>

                  <p style={{
                    fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65,
                    marginBottom: 16, fontFamily: 'Inter,sans-serif', flex: 1,
                  }}>{a.excerpt}</p>

                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontSize: '0.84rem', fontWeight: 700, color: a.color,
                    fontFamily: 'inter Sans,sans-serif',
                  }}>
                    Read article <i className="bi bi-arrow-right rs-arrow" style={{ transition: 'transform 0.28s var(--ease-out)' }} />
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="fade-up text-center d-lg-none" style={{ marginTop: 40 }}>
          <a href="#" className="link-reveal">
            Read All Insights <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ===================== Contact ===================== */

// Contact form — Zoho project enquiry
const channels = [
  { icon: 'bi-envelope-fill',   label: 'Email',    value: 'info@zoflowx.com',   href: 'mailto:info@zoflowx.com',    color: '#2563eb' },
  { icon: 'bi-telephone-fill',  label: 'Call us',  value: '+91 8190 009 222',   href: 'tel:+918190009222',          color: '#dc2626' },
  { icon: 'bi-whatsapp',        label: 'WhatsApp', value: 'Message us anytime', href: 'https://wa.me/918190009222', color: '#25d366' },
]

function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', industry: '', requirement: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`New Zoho project enquiry from ${form.name || 'website'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nIndustry: ${form.industry}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nRequirement:\n${form.requirement}`
    )
    window.location.href = `mailto:info@zoflowx.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={ref} style={{
      background: '#fff', position: 'relative', overflow: 'hidden',
    }}>
      <div aria-hidden style={{ position: 'absolute', top: '-10%', left: '-5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(37,99,235,0.08), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.08), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="text-center fade-up" style={{ maxWidth: 800, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Book a Meeting</span>
          </div>
          <h2 style={{fontWeight:700}} className="section-title">
            Let's see if ZoFlowX is the <span className="grad-blue-red">right Zoho partner for you</span>
          </h2>
          <p className="section-sub mx-auto">
            One call. Sixty minutes. Zero pressure. We'll listen to how your business runs today, point out the two or three biggest Zoho One wins available to you, and give you a written summary, yours to keep, even if you never work with us again.
          </p>
        </div>

        <div className="fade-up" style={{ maxWidth: 720, margin: '0 auto 28px' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              'Free 60-minute call with a senior Zoho architect',
              'Honest review of your current Zoho setup (or your case for buying it)',
              'Written summary of your biggest customization opportunities',
              'Fixed-price Phase 1 quote (only if you ask)',
              'No card, no slides, no obligation. Promise.',
            ].map((b, i) => (
              <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontFamily: 'Inter,sans-serif', fontSize: '0.95rem', color: '#475569', lineHeight: 1.6 }}>
                <i className="bi bi-check-circle-fill" style={{ color: ['#2563eb', '#dc2626', '#f59e0b'][i % 3], fontSize: '1.05rem', marginTop: 2, flexShrink: 0 }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick-contact strip */}
        <div className="fade-up" style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', maxWidth: 840, margin: '0 auto 22px' }}>
          {channels.map(ch => (
            <a
              key={ch.label}
              href={ch.href}
              target={ch.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 13,
                padding: '14px 20px', background: '#fafaf7', border: '1px solid #e8e3dc',
                borderRadius: 14, textDecoration: 'none', flex: '1 1 230px', minWidth: 220,
                transition: 'all 0.3s var(--ease-out)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.borderColor = ch.color
                e.currentTarget.style.boxShadow = `0 14px 30px ${ch.color}1f`
                e.currentTarget.style.background = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.borderColor = '#e8e3dc'
                e.currentTarget.style.boxShadow = ''
                e.currentTarget.style.background = '#fafaf7'
              }}
            >
              <div style={{
                width: 46, height: 46, borderRadius: 12,
                background: `${ch.color}15`, color: ch.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.25rem', flexShrink: 0,
              }}>
                <i className={`bi ${ch.icon}`} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif', textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: 700 }}>{ch.label}</div>
                <div style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '0.96rem', color: '#0b1220', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ch.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Single centered form */}
        <div className="fade-up" style={{ maxWidth: 840, margin: '0 auto' }}>
          <form onSubmit={handleSubmit} style={{
            background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
            padding: '34px 32px', position: 'relative', overflow: 'hidden',
            boxShadow: '0 18px 50px rgba(11,18,32,0.06)',
          }}>
            <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'var(--grad-tri)' }} />

            <h3 style={{
              fontFamily: 'inter Sans,sans-serif', fontWeight: 600,
              fontSize: '1.4rem', color: '#0b1220', marginBottom: 6, letterSpacing: '-0.014em',
            }}>Book your free 60-minute call</h3>
            <p style={{ fontFamily: 'Inter,sans-serif', color: '#64748b', fontSize: '0.92rem', marginBottom: 22, lineHeight: 1.65 }}>
              We respond in one business day with a clear next step.
            </p>

            <div className="row g-3">
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Your name <span style={{ color: '#dc2626' }}>*</span></label>
                <input required type="text" placeholder="Your full name" className="zfx-input" value={form.name} onChange={handleChange('name')} />
              </div>
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Company</label>
                <input type="text" placeholder="Company name" className="zfx-input" value={form.company} onChange={handleChange('company')} />
              </div>
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Email <span style={{ color: '#dc2626' }}>*</span></label>
                <input required type="email" placeholder="you@company.com" className="zfx-input" value={form.email} onChange={handleChange('email')} />
              </div>
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Phone / WhatsApp</label>
                <input type="tel" placeholder="+91 ..." className="zfx-input" value={form.phone} onChange={handleChange('phone')} />
              </div>
              <div className="col-12">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Your industry</label>
                <input type="text" placeholder="e.g., D2C E-commerce, Healthcare, Real Estate..." className="zfx-input" value={form.industry} onChange={handleChange('industry')} />
              </div>
              <div className="col-12">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>What Zoho stack do you need? <span style={{ color: '#dc2626' }}>*</span></label>
                <textarea required placeholder="Which Zoho apps you use today (if any), the workflows you want to fix, who the system is for, your timeline..." className="zfx-input" value={form.requirement} onChange={handleChange('requirement')} />
              </div>
              <div className="col-12">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
                  <p style={{ fontSize: '0.78rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif', marginBottom: 0 }}>
                    <i className="bi bi-shield-lock" style={{ marginRight: 6 }} />
                    Your details stay between us. No spam, no SDR follow-up.
                  </p>
                  <button type="submit" className="btn-gradient ahover" style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)' }}>
                    Send my brief <i className="bi bi-arrow-right" />
                  </button>
                </div>
              </div>
            </div>

            {submitted && (
              <div style={{
                marginTop: 18, padding: '14px 16px',
                background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12,
                color: '#065f46', fontSize: '0.9rem', fontFamily: 'Inter,sans-serif',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <i className="bi bi-check-circle-fill" style={{ fontSize: '1.1rem' }} />
                Your email client just opened with your brief. Hit send and we'll be in touch within a business day.
              </div>
            )}
          </form>

          {/* booking alternative */}
          <p className="fade-up text-center" style={{ marginTop: 20, fontFamily: 'Inter,sans-serif', fontSize: '0.92rem', color: '#64748b' }}>
            Prefer to talk it through?{' '}
            <a
              href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#dc2626', fontWeight: 700, textDecoration: 'none' }}
            >
              Book a free 30-min call <i className="bi bi-arrow-right" style={{ fontSize: '0.85rem' }} />
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

/* ===================== FAQ ===================== */

// Section 9: Questions we get every week (10 FAQs)
const faqs = [
  {
    q: `What does ZoFlowX actually mean by "Zoho One customization"?`,
    a: `Default Zoho One is a great place to start, but every business is unique. Our customization means changing the fields, screens, workflows and reports, and even building new mini-apps inside Zoho, so the software fits your business. Think of buying a suit: Zoho One is the off-the-rack fit, ZoFlowX is the tailor.`,
  },
  {
    q: `Why pick ZoFlowX over a bigger Zoho partner in India?`,
    a: `Bigger isn't always better. Many large partners assign your project to junior consultants and follow a playbook. ZoFlowX gives you one senior architect throughout, from the first call to a year after go-live. No rotating cast, and no other platforms, which means we go deeper and faster.`,
  },
  {
    q: `How much does Zoho One customization with ZoFlowX cost?`,
    a: `It depends on your needs, but every engagement starts with a free 60-minute call to scope the work and give you a fixed price for Phase 1. Most small projects start at the cost of one mid-level employee for a couple of months. Bigger custom builds (Creator apps, multi-product integrations) are quoted per phase. No hidden fees, no surprise hourly charges.`,
  },
  {
    q: `How long does a typical ZoFlowX project take?`,
    a: `Most clients see something live and useful within 4 weeks. Full multi-app rebuilds (CRM, Books, People and a custom Creator app, all connected) usually run 10 to 14 weeks in phases. We deliberately avoid big-bang launches, we want your team adopting bits in week 2, not waiting six months for a single go-live day.`,
  },
  {
    q: `We already have Zoho, but it's a mess. Can ZoFlowX fix it?`,
    a: `Almost certainly. Roughly 40% of new clients come to us with a half-finished or messy Zoho setup from a previous partner or DIY attempt. We run a free health-check call and decide what to keep, what to rebuild and what to throw away. Many broken Zoho One systems are actually 80% there, they just need a senior set of eyes.`,
  },
  {
    q: `Does ZoFlowX work only with big enterprise clients?`,
    a: `No. We work with businesses of all sizes, from 10-person service firms to 500-person factories. Our smallest active client is an 8-person studio. The common thread isn't size, it's leadership that wants their software to actually fit their business.`,
  },
  {
    q: `Do you support us after go-live?`,
    a: `Yes. Every project includes 60 days of post-launch support free. After that, most clients move to a small monthly retainer where we keep adding new automations, fixing edge cases and growing the system. You're never left alone with your Zoho One.`,
  },
  {
    q: `Is the first call really free?`,
    a: `Yes. A 60-minute call, no card, no slides, no obligation. You walk away with a clear picture of what your Zoho One could look like, even if you decide ZoFlowX isn't the right fit.`,
  },
]

function FAQ() {
  const [open, setOpen] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="faq" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '10%', right: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.07), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '10%', left: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(220,38,38,0.07), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 820, margin: '0 auto 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">FAQs</span>
          </div>
          <h2 style={{fontWeight:700}} className="section-title">
            The honest answers people ask <span className="grad-blue-red">before hiring ZoFlowX</span>
          </h2>
          <p className="section-sub mx-auto">
            Straight answers to the questions businesses ask us before starting a Zoho One project.
          </p>
          <div style={{ marginTop: 20 }}>
            <a href="#contact" className="link-reveal">
              Have another question? Ask us <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-lg-10">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {faqs.map((f, i) => {
                const isOpen = open === i
                const accent = ['#2563eb', '#dc2626', '#f59e0b'][i % 3]
                return (
                  <div key={f.q} className="fade-up" style={{ transitionDelay: `${(i % 6) * 0.04}s` }}>
                    <div style={{
                      background: '#fff',
                      border: `1px solid ${isOpen ? accent : '#e8e3dc'}`,
                      borderRadius: 16,
                      overflow: 'hidden',
                      transition: 'all 0.3s var(--ease-out)',
                      boxShadow: isOpen ? `0 18px 40px ${accent}1f` : '0 2px 8px rgba(11,18,32,0.04)',
                    }}>
                      <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                        width: '100%', padding: '20px 24px',
                        background: 'transparent', border: 'none', cursor: 'pointer',
                        textAlign: 'left', fontFamily: 'inter Sans,sans-serif',
                      }}
                        onMouseEnter={e => { if (!isOpen) e.currentTarget.parentElement.style.borderColor = `${accent}66` }}
                        onMouseLeave={e => { if (!isOpen) e.currentTarget.parentElement.style.borderColor = '#e8e3dc' }}
                      >
                        <h3 style={{
                          margin: 0, fontFamily: 'inter Sans,sans-serif',
                          fontSize: '1rem', fontWeight: 600, color: '#0b1220',
                          letterSpacing: '-0.012em', flex: 1, lineHeight: 1.4,
                        }}>{f.q}</h3>
                        <span style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: isOpen ? accent : '#f6f1ea',
                          color: isOpen ? '#fff' : '#475569',
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.9rem', flexShrink: 0,
                          transition: 'all 0.3s var(--ease-out)',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                        }}>
                          <i className="bi bi-chevron-down" />
                        </span>
                      </button>
                      <div style={{
                        maxHeight: isOpen ? 600 : 0,
                        overflow: 'hidden',
                        transition: 'max-height 0.4s var(--ease-out)',
                      }}>
                        <div style={{
                          padding: '0 24px 22px 24px',
                          fontFamily: 'Inter,sans-serif',
                          fontSize: '0.94rem', color: '#475569', lineHeight: 1.72,
                          borderTop: `1px solid ${accent}1a`,
                          paddingTop: 16,
                        }}>{f.a}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== Hero (Section 01) ===================== */
function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.05 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const stats = [
    { v: '100%', l: `Your Business First`, c: '#2563eb' },
    { v: '0%',   l: `No Unused Features`,  c: '#dc2626' },
    { v: '100%', l: `Made For You`,        c: '#f59e0b' },
  ]
  const reviewers = [
    { id: 'RK', color: '#2563eb' },
    { id: 'PM', color: '#10b981' },
    { id: 'SA', color: '#1d4ed8' },
  ]

  return (
    <section id="hero" ref={ref} style={{
      background: 'linear-gradient(135deg, #fdf6ef 0%, #fce9d8 50%, #fbe2cd 100%)',
      padding: '90px 0 80px', position: 'relative', overflow: 'hidden',
    }}>
      <div aria-hidden style={{ position: 'absolute', width: 540, height: 540, top: -200, left: -140, background: 'radial-gradient(circle at center, rgba(37,99,235,0.22), transparent 60%)', animation: 'blob-drift 14s ease-in-out infinite', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', width: 580, height: 580, bottom: -240, right: -180, background: 'radial-gradient(circle at center, rgba(245,158,11,0.18), transparent 60%)', animation: 'blob-drift 18s ease-in-out infinite reverse', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', width: 420, height: 420, top: '30%', right: '20%', background: 'radial-gradient(circle at center, rgba(220,38,38,0.12), transparent 60%)', animation: 'blob-drift 22s ease-in-out infinite', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.45 }} className="dot-grid" />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="text-center fade-up" style={{ maxWidth: 980, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div className="pill-tri">
              <span className="pill-dot" />
              <span>Zoho Authorized Partner · India</span>
              <span style={{ width: 1, height: 14, background: '#e8e3dc' }} />
              <span style={{ color: '#2563eb', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <i className="bi bi-patch-check-fill" /> Zoho One Specialists
              </span>
            </div>
          </div>

          <h1 style={{
            fontFamily: 'inter Sans,sans-serif',
            fontSize: 'clamp(2.1rem, 4.4vw, 4.05rem)',
            fontWeight: 700, color: '#0b1220',
            marginBottom: 22, letterSpacing: '-0.028em', lineHeight: 1.05,
          }}>
            We bend <span className="grad-blue-red">Zoho One</span> around your business
          </h1>

          <p style={{
            fontSize: '1.13rem', color: '#475569', maxWidth: 820,
            margin: '0 auto 28px', lineHeight: 1.75, fontFamily: 'Inter,sans-serif',
          }}>
            Most agencies push you into Zoho&apos;s default boxes. ZoFlowX does the opposite. We reshape Zoho One, every form, every workflow, every report, so it fits exactly how your team already works. No more workarounds. No more &quot;we&apos;ll just adjust to the software.&quot;
          </p>

          <div className="fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 14,
            background: '#fff', border: '1px solid #e8e3dc', borderRadius: 50,
            padding: '6px 18px 6px 6px',
            boxShadow: '0 6px 18px rgba(11,18,32,0.06)',
            marginBottom: 24,
          }}>
            <div className="avatar-stack" aria-hidden>
              {reviewers.map((r, i) => (
                <div key={r.id} className="av" style={{ background: r.color, zIndex: reviewers.length - i }}>{r.id}</div>
              ))}
            </div>
            <div className="rating-stars" aria-label="5 out of 5 stars">
              {[0,1,2,3,4].map(i => (<i key={i} className="bi bi-star-fill" style={{ animationDelay: `${i * 0.08}s` }} />))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 26 }}>
            <a href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation" target="_blank" rel="noreferrer" className="ahover" style={{
              padding: '0.94rem 2rem', fontSize: '0.95rem',
              background: '#dc2626', color: '#fff', borderRadius: 50,
              fontWeight: 700, fontFamily: 'Inter,sans-serif', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              boxShadow: '0 10px 26px rgba(220,38,38,0.32)',
            }}>
              Book your free Zoho One walk-through <i className="bi bi-arrow-right" />
            </a>
            <a href="#customize" className="btn-white-soft ahover" style={{ padding: '0.86rem 1.9rem', fontSize: '0.95rem' }}>
              See what we customize <i className="bi bi-arrow-down" />
            </a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
            <a href="tel:+918190009222" className="hero-action-chip"><i className="bi bi-telephone" /> Call</a>
            <a href="https://wa.me/918190009222" target="_blank" rel="noreferrer" className="hero-action-chip whatsapp"><i className="bi bi-whatsapp" /> WhatsApp</a>
            <a href="mailto:info@zoflowx.com" className="hero-action-chip"><i className="bi bi-envelope" /> Email</a>
            <a href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation" target="_blank" rel="noreferrer" className="hero-action-chip"><i className="bi bi-calendar-check" /> Schedule</a>
            <button type="button" onClick={() => { try { if (typeof window !== 'undefined' && window.$zoho && window.$zoho.salesiq) { window.$zoho.salesiq.floatwindow.visible('show'); return } } catch (e) {} if (typeof window !== 'undefined') window.open('https://wa.me/918190009222', '_blank') }} className="hero-action-chip" style={{ cursor: 'pointer' }}><i className="bi bi-chat-dots-fill" /> Live Chat</button>
          </div>

          <div className="fade-up" style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
            width: '90vw',
            marginLeft: 'calc(50% - 45vw)', marginRight: 'calc(50% - 45vw)',
            background: '#fff', border: '1px solid #e8e3dc', borderRadius: 18,
            padding: '30px 24px', boxShadow: '0 10px 30px rgba(11,18,32,0.05)',
          }}>
            {stats.map((s, i, arr) => (
              <div key={s.l} style={{ textAlign: 'center', padding: '0 8px', borderRight: i < arr.length - 1 ? '1px solid #f0ece6' : 'none' }}>
                <div style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: 'clamp(1.6rem,3vw,2.2rem)', color: s.c, lineHeight: 1, marginBottom: 6, letterSpacing: '-0.02em' }}>{s.v}</div>
                <div style={{ fontFamily: 'Inter,sans-serif', fontSize: '0.82rem', color: '#475569', fontWeight: 600 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== Problems (Section 02) ===================== */
function Problems() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.08 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const items = [
    { n: '01', icon: 'bi-wallet2', color: '#2563eb', title: `You're paying for 40+ apps. Using maybe 4`, desc: `The Zoho One bill assumes you are using the entire suite. If you're only on CRM, you're paying premium prices for one app. Everyone waits for it to be set up, but no one does it.` },
    { n: '02', icon: 'bi-diagram-3-fill', color: '#dc2626', title: `Sales, finance and support don't talk`, desc: `Your sales team closes a deal in CRM. Then someone manually makes the invoice in Books. Support has no idea who the customer is. Three apps, three times the work, on the same data.` },
    { n: '03', icon: 'bi-bar-chart-line-fill', color: '#f59e0b', title: `The reports your boss really wants don't exist`, desc: `"Just give me one number", pipeline, cash position, open complaints. Easy to ask, hard to build when every app has its own dashboard. Most teams give up and fall back to Excel.` },
    { n: '04', icon: 'bi-signpost-split-fill', color: '#2563eb', title: `Your team has workflows Zoho doesn't cover`, desc: `Every business has that one odd process, a partner approval, a site visit, a multi-step quote. It doesn't fit default Zoho, so your team builds workarounds in Google Sheets and the system slowly dies.` },
  ]

  return (
    <section ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: -100, right: -120, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(220,38,38,0.08), transparent 65%)', filter: 'blur(30px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: -100, left: -120, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08), transparent 65%)', filter: 'blur(30px)' }} />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">The Honest Truth</span>
          </div>
          <h2 style={{ fontWeight: 700 }} className="section-title">
            Zoho One is powerful. <span className="grad-blue-red">So why does it still feel messy?</span>
          </h2>
          <p className="section-sub mx-auto">
            You bought Zoho One because you thought it could run your entire business. But somewhere along the way your team is back to spreadsheets, WhatsApp groups, and three people editing the same customer record. Sound familiar?
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {items.map((it, i) => (
            <div key={it.n} className="col-md-6 col-lg-3 fade-up" style={{ transitionDelay: `${(i % 4) * 0.05}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 18,
                height: '100%', padding: '26px 24px', position: 'relative', overflow: 'hidden',
                transition: 'all 0.36s cubic-bezier(.2,.7,.2,1)',
              }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-5px)'; el.style.borderColor = it.color; el.style.boxShadow = `0 20px 44px ${it.color}1f`; el.querySelector('.pb-bar').style.transform = 'scaleX(1)'; el.querySelector('.pb-icon').style.background = it.color; el.querySelector('.pb-icon').style.color = '#fff' }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = ''; el.style.borderColor = '#e8e3dc'; el.style.boxShadow = ''; el.querySelector('.pb-bar').style.transform = 'scaleX(0)'; el.querySelector('.pb-icon').style.background = `${it.color}15`; el.querySelector('.pb-icon').style.color = it.color }}
              >
                <div className="pb-bar" aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: it.color, transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.4s ease-out' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div className="pb-icon" style={{ width: 52, height: 52, borderRadius: 13, background: `${it.color}15`, color: it.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', transition: 'all 0.36s cubic-bezier(.2,.7,.2,1)' }}>
                    <i className={`bi ${it.icon}`} />
                  </div>
                  <span style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '1.4rem', color: `${it.color}33`, lineHeight: 1 }}>{it.n}</span>
                </div>
                <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 600, fontSize: '1.05rem', color: '#0b1220', lineHeight: 1.3, marginBottom: 10, letterSpacing: '-0.012em' }}>{it.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65, fontFamily: 'Inter,sans-serif', marginBottom: 0 }}>{it.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{ marginTop: 50 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
            padding: '40px 44px',
            background: 'linear-gradient(135deg, #0a1730 0%, #102a52 55%, #163b6e 100%)',
            borderRadius: 28, maxWidth: 1080, margin: '0 auto', position: 'relative', overflow: 'hidden',
          }}>
            <div aria-hidden style={{ position: 'absolute', top: -80, right: -60, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(38,110,179,0.35), transparent 70%)', pointerEvents: 'none' }} />
            <div aria-hidden style={{ position: 'absolute', bottom: -100, left: -40, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(223,58,60,0.18), transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ maxWidth: 720, position: 'relative', zIndex: 1 }}>
              <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 600, fontSize: 'clamp(1.3rem, 2.6vw, 1.9rem)', color: '#ffffff', marginBottom: 0, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
                &quot;If even one of these sounds like your week, ZoFlowX can probably fix it within 30 days.&quot;
              </h3>
            </div>
            <a href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation" target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: '#DF3A3C', color: '#fff', border: 'none', borderRadius: 14, padding: '1rem 2rem',
              fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '0.95rem',
              textDecoration: 'none', position: 'relative', zIndex: 1,
              boxShadow: '0 10px 28px rgba(223,58,60,0.40)', whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = '#c92f31' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = '#DF3A3C' }}
            >
              Tell us where it hurts, free 30-min audit <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== WhatWeCustomize (Section 03) ===================== */
function WhatWeCustomize() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const items = [
    { n: '01', icon: 'bi-graph-up-arrow', color: '#2563eb', title: `A CRM that thinks like your sales team`, desc: `Custom fields, custom stages, custom rules. We build Zoho CRM to fit your selling process, your industry, your deal sizes, your follow-ups. Not generic out-of-the-box.`, cta: `See if this fits your sales process` },
    { n: '02', icon: 'bi-arrow-left-right', color: '#dc2626', title: `Books, CRM and People, finally talking`, desc: `The invoice shows up in Books the moment a deal closes in CRM. Onboarding starts when a person joins in People. We connect the apps you already pay for, and data flows automatically.`, cta: `Connect my apps the right way` },
    { n: '03', icon: 'bi-tools', color: '#f59e0b', title: `Custom apps inside Zoho (no separate software)`, desc: `Need a partner login, a service form, a field-team mobile app? We build it in Zoho Creator. Your team logs in to one place. No extra subscription, no extra password.`, cta: `Tell us about your custom workflow` },
    { n: '04', icon: 'bi-speedometer2', color: '#2563eb', title: `One dashboard for the whole company`, desc: `Pipeline, cash, support load, headcount, one screen, refreshed every morning. Built in Zoho Analytics, connected to all your apps. Your leadership meeting just got 30 minutes shorter.`, cta: `Show me the dashboard` },
    { n: '05', icon: 'bi-lightning-charge-fill', color: '#dc2626', title: `Workflows that run while you sleep`, desc: `Email reminders, approval chains, escalations, missed-payment alerts. We automate the repetitive manual checks so they happen without your team thinking about them.`, cta: `Automate my repetitive work` },
    { n: '06', icon: 'bi-phone', color: '#f59e0b', title: `Mobile apps for teams in the field`, desc: `Your service engineers, delivery team and sales reps aren't at desks. Simple mobile apps with photos, signatures, GPS and offline mode, built in Zoho Creator. They use it. You see everything.`, cta: `Set up my mobile app` },
  ]

  return (
    <section id="customize" ref={ref} style={{ background: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '5%', left: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.07), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '5%', right: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.07), transparent 65%)', filter: 'blur(40px)' }} />
      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label section-label-blue">What We Customize</span>
          </div>
          <h2 style={{ fontWeight: 700 }} className="section-title">
            Six ways ZoFlowX shapes <span className="grad-blue-red">Zoho One around your team</span>
          </h2>
          <p className="section-sub mx-auto">
            We only work with Zoho One. That focus gives us all the dials, all the workflow tricks, all the Creator patterns. These are the six things businesses ask us to customize most.
          </p>
        </div>

        <div className="row g-4">
          {items.map((s, i) => (
            <div key={s.n} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
              <div style={{ background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22, padding: '28px 26px', height: '100%', transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-7px)'; el.style.boxShadow = `0 30px 70px ${s.color}24`; el.style.borderColor = s.color; el.querySelector('.wc-bar').style.transform = 'scaleX(1)'; el.querySelector('.wc-icon').style.background = s.color; el.querySelector('.wc-icon').style.color = '#fff'; el.querySelector('.wc-icon').style.transform = 'rotate(-6deg) scale(1.08)'; el.querySelector('.wc-cta').style.gap = '12px'; el.querySelector('.wc-glow').style.opacity = '1' }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = ''; el.style.boxShadow = ''; el.style.borderColor = '#e8e3dc'; el.querySelector('.wc-bar').style.transform = 'scaleX(0)'; el.querySelector('.wc-icon').style.background = `${s.color}15`; el.querySelector('.wc-icon').style.color = s.color; el.querySelector('.wc-icon').style.transform = ''; el.querySelector('.wc-cta').style.gap = '8px'; el.querySelector('.wc-glow').style.opacity = '0' }}
              >
                <div className="wc-bar" aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: s.color, transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.45s ease-out' }} />
                <div className="wc-glow" aria-hidden style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${s.color}24, transparent 70%)`, opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, position: 'relative' }}>
                  <div className="wc-icon" style={{ width: 54, height: 54, borderRadius: 14, background: `${s.color}15`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)' }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <span style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '1.5rem', color: `${s.color}33`, lineHeight: 1 }}>{s.n}</span>
                </div>
                <h3 style={{ fontSize: '1.16rem', fontWeight: 600, marginBottom: 12, color: '#0b1220', fontFamily: 'inter Sans,sans-serif', lineHeight: 1.32, letterSpacing: '-0.012em', position: 'relative' }}>{s.title}</h3>
                <p style={{ fontSize: '0.92rem', color: '#64748b', lineHeight: 1.72, marginBottom: 18, fontFamily: 'Inter,sans-serif', flex: 1, position: 'relative' }}>{s.desc}</p>
                <a href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation" target="_blank" rel="noreferrer" className="wc-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', fontWeight: 700, color: s.color, textDecoration: 'none', fontFamily: 'inter Sans,sans-serif', transition: 'gap 0.28s var(--ease-out)', marginTop: 'auto', position: 'relative' }}>
                  {s.cta} <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===================== Process (Section 04) ===================== */
function Process() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const steps = [
    { num: '01', icon: 'bi-ear-fill',  title: `We listen`, desc: `A 60-minute call. We ask what you do in your business, not what software you use. Free, no slides, no commitment.` },
    { num: '02', icon: 'bi-map-fill',  title: `We map it out`, desc: `We put your business on paper and turn it into a clear plan, which Zoho apps you actually need, what to customize first, and what to skip.` },
    { num: '03', icon: 'bi-hammer',    title: `We build in phases`, desc: `Highest-impact thing first. Live in 3-4 weeks. You use it, you give feedback, we adjust. Then we move to the next piece.` },
    { num: '04', icon: 'bi-headset',   title: `We stay around`, desc: `We train your team in plain language, troubleshoot as your business changes, and add bits as you grow. ZoFlowX does not vanish after go-live.` },
  ]
  const COLORS = [
    { ring: '#3b82f6', node: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
    { ring: '#ef4444', node: 'linear-gradient(135deg, #dc2626, #ef4444)' },
    { ring: '#fbbf24', node: 'linear-gradient(135deg, #f59e0b, #d97706)' },
    { ring: '#3b82f6', node: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
  ]

  return (
    <section id="process" ref={ref} style={{ background: 'linear-gradient(135deg, #0b1220 0%, #1e3a8a 100%)', position: 'relative', overflow: 'hidden', color: '#fff' }}>
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 20%, rgba(99,179,237,0.22) 0%, transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(220,38,38,0.16) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(245,158,11,0.14) 0%, transparent 55%)', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.25 }} className="grid-pattern-light" />
      <div className="container position-relative">
        <div className="text-center mb-5 fade-up">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.8px', textTransform: 'uppercase', color: '#f59e0b', marginBottom: 14 }}>
              <span style={{ width: 28, height: 2, background: 'currentColor', borderRadius: 2 }} />
              How We Work
            </span>
          </div>
          <h2 style={{ fontFamily: 'inter Sans,sans-serif', fontSize: 'clamp(2rem, 4.3vw, 3.15rem)', fontWeight: 600, color: '#fff', marginBottom: 18, letterSpacing: '-0.024em', lineHeight: 1.08 }}>
            Four simple steps. <span style={{ background: 'linear-gradient(95deg, #93c5fd, #fca5a5, #fcd34d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>No big-bang launches</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.74)', fontSize: '1.04rem', maxWidth: 760, margin: '0 auto', fontFamily: 'Inter,sans-serif', lineHeight: 1.72 }}>
            We&apos;ve seen too many Zoho rollouts fail on day one. So we take the opposite approach, small phases, quick wins, your team learning as we go. You see results in week 2, not week 20.
          </p>
        </div>

        <div className="d-none d-lg-block fade-up" style={{ marginTop: 60 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, position: 'relative' }}>
            <div aria-hidden style={{ position: 'absolute', top: 36, left: '11%', right: '11%', height: 3, background: 'linear-gradient(90deg, rgba(147,197,253,0.50) 0%, rgba(252,165,165,0.55) 50%, rgba(252,211,77,0.6) 100%)', borderRadius: 3 }} />
            {steps.map((s, i) => {
              const c = COLORS[i]
              return (
                <div key={s.num} className="step-cell" style={{ textAlign: 'center', position: 'relative' }}>
                  <div className="step-node" style={{ width: 76, height: 76, margin: '0 auto 22px', borderRadius: '50%', background: c.node, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.65rem', boxShadow: `0 10px 28px ${c.ring}66, 0 0 0 6px #0b1220, 0 0 0 7px ${c.ring}66`, transition: 'transform 0.36s cubic-bezier(.2,.7,.2,1)', position: 'relative', zIndex: 2 }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <div style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '0.72rem', fontWeight: 600, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 6 }}>STEP {s.num}</div>
                  <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '1.12rem', fontWeight: 600, color: '#fff', marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, fontFamily: 'Inter,sans-serif', padding: '0 8px', marginBottom: 0 }}>{s.desc}</p>
                </div>
              )
            })}
          </div>
          <style>{`.step-cell:hover .step-node { transform: translateY(-6px) scale(1.07); }`}</style>
        </div>

        <div className="d-lg-none fade-up">
          {steps.map((s, i) => {
            const c = COLORS[i]
            return (
              <div key={s.num} style={{ display: 'flex', gap: 20, padding: '20px 0', position: 'relative' }}>
                {i < steps.length - 1 && (
                  <div aria-hidden style={{ position: 'absolute', left: 29, top: 72, width: 2, height: 'calc(100% - 42px)', background: `linear-gradient(180deg, ${c.ring}80, ${COLORS[i+1].ring}80)` }} />
                )}
                <div style={{ width: 60, height: 60, minWidth: 60, borderRadius: '50%', background: c.node, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.3rem', boxShadow: `0 8px 22px ${c.ring}66`, zIndex: 1 }}>
                  <i className={`bi ${s.icon}`} />
                </div>
                <div style={{ paddingTop: 6 }}>
                  <div style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 4 }}>STEP {s.num}</div>
                  <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '1.1rem', fontWeight: 600, color: '#fff', marginBottom: 6 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontFamily: 'Inter,sans-serif' }}>{s.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 60 }}>
          <p style={{ color: 'rgba(255,255,255,0.74)', fontFamily: 'Inter,sans-serif', fontSize: '0.95rem', marginBottom: 18 }}>Want to see step 01 in action? Try us free. 60 minutes, zero obligation, you walk away with notes either way.</p>
          <a href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation" target="_blank" rel="noreferrer" className="btn-accent ahover" style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)', color: 'white' }}>
            Book the free 60-min call <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ===================== Industries (Section 05) ===================== */
function Industries() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.05 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const PALETTE = ['#2563eb', '#dc2626', '#f59e0b']
  const industries = [
    { name: 'Manufacturing', icon: 'bi-gear-wide-connected' },
    { name: 'Real Estate', icon: 'bi-buildings' },
    { name: 'Healthcare', icon: 'bi-heart-pulse-fill' },
    { name: 'Distribution & FMCG', icon: 'bi-truck' },
    { name: 'Services & Consulting', icon: 'bi-person-workspace' },
    { name: 'Education', icon: 'bi-mortarboard-fill' },
    { name: 'Construction', icon: 'bi-bricks' },
    { name: 'Retail & E-commerce', icon: 'bi-bag-fill' },
  ]

  return (
    <section id="industries" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: -100, right: -120, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.10), transparent 65%)', filter: 'blur(30px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: -100, left: -120, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.10), transparent 65%)', filter: 'blur(30px)' }} />
      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label section-label-blue">Industries</span>
          </div>
          <h2 style={{ fontWeight: 700 }} className="section-title">
            Built for the way <span className="grad-blue-red">your industry actually runs</span>
          </h2>
          <p className="section-sub mx-auto">
            A real estate firm has completely different workflows from a hospital. A factory needs different reports than a marketing agency. These are the industries where ZoFlowX has gone the extra mile for businesses in India with Zoho One.
          </p>
        </div>
        <div className="row g-3 g-md-4">
          {industries.map((ind, i) => {
            const color = PALETTE[i % 3]
            return (
              <div key={ind.name} className="col-6 col-md-4 col-lg-3 fade-up" style={{ transitionDelay: `${(i % 4) * 0.05}s` }}>
                <div style={{ background: '#fff', border: '1px solid #e8e3dc', borderRadius: 18, height: '100%', padding: '28px 22px', textAlign: 'center', position: 'relative', overflow: 'hidden', transition: 'all 0.36s cubic-bezier(.2,.7,.2,1)', cursor: 'default' }}
                  onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-5px)'; el.style.borderColor = color; el.style.boxShadow = `0 20px 44px ${color}1f`; const ic = el.querySelector('.in-icon'); ic.style.background = color; ic.style.color = '#fff'; ic.style.transform = 'rotate(-5deg) scale(1.08)'; el.querySelector('.in-name').style.color = color }}
                  onMouseLeave={e => { const el = e.currentTarget; el.style.transform = ''; el.style.borderColor = '#e8e3dc'; el.style.boxShadow = ''; const ic = el.querySelector('.in-icon'); ic.style.background = `${color}15`; ic.style.color = color; ic.style.transform = ''; el.querySelector('.in-name').style.color = '#0b1220' }}
                >
                  <div className="in-icon" style={{ width: 60, height: 60, borderRadius: 16, background: `${color}15`, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', margin: '0 auto 16px', transition: 'all 0.36s cubic-bezier(.2,.7,.2,1)' }}>
                    <i className={`bi ${ind.icon}`} />
                  </div>
                  <h3 className="in-name" style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 600, fontSize: '1rem', color: '#0b1220', margin: 0, lineHeight: 1.35, letterSpacing: '-0.012em', transition: 'color 0.3s' }}>{ind.name}</h3>
                </div>
              </div>
            )
          })}
        </div>
        <div className="fade-up text-center" style={{ marginTop: 44 }}>
          <a href="https://wa.me/918190009222" target="_blank" rel="noreferrer" className="link-reveal">
            Don&apos;t see your industry? Talk to us anyway <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ===================== Promise (Section 08) ===================== */
function Promise() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const items = [
    { n: '01', icon: 'bi-bullseye', color: '#2563eb', title: `We only do Zoho One. That's it`, desc: `No Salesforce. No SAP. No side projects. Our team lives in Zoho One every day. That depth is why we deliver faster than generalists, and why clients trust us as their Zoho implementation partner.` },
    { n: '02', icon: 'bi-hand-thumbs-up-fill', color: '#dc2626', title: `We say no when Zoho isn't right`, desc: `If a different tool fits you better, we tell you on the first call. We'd rather lose the project than build something that doesn't work. That honesty is rare, and clients keep coming back for it.` },
    { n: '03', icon: 'bi-chat-square-text-fill', color: '#f59e0b', title: `Plain English. Always`, desc: `No jargon, no acronyms, no "API webhooks integrated via OAuth." If your front-desk person can't follow the explanation, we haven't done our job. We test every doc with a non-tech reader.` },
    { n: '04', icon: 'bi-lightning-charge-fill', color: '#2563eb', title: `Phased delivery, value in week 2`, desc: `Big-bang Zoho rollouts don't work, we've watched them destroy team morale. So we ship the most valuable thing first, get it adopted, then build the next bit. You see returns within a month, not a year.` },
    { n: '05', icon: 'bi-globe2', color: '#dc2626', title: `India-based team, serving businesses globally`, desc: `Your dedicated Zoho developer works in your timezone and is there when you need them. Pricing is fair, clear and shared up front. No surprise invoices, no last-minute scope changes.` },
    { n: '06', icon: 'bi-people-fill', color: '#f59e0b', title: `We stay after go-live`, desc: `Most agencies hand you a system and disappear. We offer monthly support retainers because Zoho One should keep growing with your business, new automations, new reports, new ideas. We're a partner, not a project.` },
  ]

  return (
    <section id="why-us" ref={ref} style={{ background: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '-10%', left: '-5%', width: 480, height: 480, background: 'radial-gradient(circle, rgba(37,99,235,0.08), transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.07), transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label section-label-yellow">The Promise</span>
          </div>
          <h2 style={{ fontWeight: 700 }} className="section-title">
            Why businesses pick ZoFlowX as their <span className="grad-blue-red">Zoho partner in India</span>
          </h2>
        </div>
        <div className="row g-4">
          {items.map((s, i) => (
            <div key={s.n} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
              <div style={{ background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22, padding: '28px 26px', height: '100%', transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)', position: 'relative', overflow: 'hidden' }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-6px)'; el.style.boxShadow = `0 30px 70px ${s.color}22`; el.style.borderColor = s.color; el.querySelector('.pm-bar').style.transform = 'scaleX(1)'; el.querySelector('.pm-icon').style.background = s.color; el.querySelector('.pm-icon').style.color = '#fff' }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = ''; el.style.boxShadow = ''; el.style.borderColor = '#e8e3dc'; el.querySelector('.pm-bar').style.transform = 'scaleX(0)'; el.querySelector('.pm-icon').style.background = `${s.color}15`; el.querySelector('.pm-icon').style.color = s.color }}
              >
                <div className="pm-bar" aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: s.color, transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.45s ease-out' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div className="pm-icon" style={{ width: 52, height: 52, borderRadius: 13, background: `${s.color}15`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)' }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <span style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '1.5rem', color: `${s.color}33`, lineHeight: 1 }}>{s.n}</span>
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 600, marginBottom: 10, color: '#0b1220', fontFamily: 'inter Sans,sans-serif', lineHeight: 1.32, letterSpacing: '-0.012em' }}>{s.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.7, marginBottom: 0, fontFamily: 'Inter,sans-serif' }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="fade-up text-center" style={{ marginTop: 50 }}>
          <a href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation" target="_blank" rel="noreferrer" className="btn-primary-custom ahover" style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)' }}>
            See if ZoFlowX is the right partner for you <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ===================== RelatedPages ===================== */
function RelatedPages() {
  const pages = [
    { label: 'Hire Zoho Developer', href: '#', icon: 'bi-person-badge' },
    { label: 'Zoho Customization Services', href: '#', icon: 'bi-sliders' },
    { label: 'Zoho Managed Services', href: '#', icon: 'bi-gear' },
  ]
  return (
    <section style={{ background: '#fff', position: 'relative', borderTop: '1px solid #f0ece6' }}>
      <div className="container">
        <h2 className="section-title" style={{ fontWeight: 700, textAlign: 'center', marginBottom: 28 }}>
          Related <span className="grad-blue-red">Pages</span>
        </h2>
        <div className="row g-3 justify-content-center">
          {pages.map((p, i) => {
            const color = ['#2563eb', '#dc2626', '#f59e0b'][i % 3]
            return (
              <div key={p.label} className="col-md-4">
                <a href={p.href} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px', background: '#fafaf7', border: '1px solid #e8e3dc', borderRadius: 16, textDecoration: 'none', transition: 'all 0.3s var(--ease-out)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = `0 14px 30px ${color}1f`; e.currentTarget.style.background = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = '#e8e3dc'; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.background = '#fafaf7' }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}15`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                    <i className={`bi ${p.icon}`} />
                  </div>
                  <span style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '0.98rem', color: '#0b1220' }}>{p.label}</span>
                  <i className="bi bi-arrow-right" style={{ marginLeft: 'auto', color }} />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ===================== Page (default export) ===================== */
const PAGE_META = {
  title: 'Zoho One Customization Services | ZoFlowX',
  description: "India's trusted Zoho partner. ZoFlowX customizes Zoho One, CRM, Books, Creator apps and dashboards, to fit your business. Book a free 60-min call today.",
  canonical: 'https://zoflowx.com/zoho-one-customization-services',
  ogTitle: 'Zoho One Customization Services | ZoFlowX',
  ogDescription: 'We reshape Zoho One around how your team actually works. Book a free 60-minute walk-through.',
  ogUrl: 'https://zoflowx.com/zoho-one-customization-services',
}

function useDocumentMeta(meta) {
  useEffect(() => {
    document.title = meta.title
    const set = (sel, attr, key, val) => {
      let el = document.head.querySelector(sel)
      if (!el) { el = document.createElement(sel.split('[')[0]); el.setAttribute(attr, key); document.head.appendChild(el) }
      el.setAttribute(sel.startsWith('link') ? 'href' : 'content', val)
    }
    set('meta[name="description"]', 'name', 'description', meta.description)
    set('link[rel="canonical"]', 'rel', 'canonical', meta.canonical)
    set('meta[property="og:title"]', 'property', 'og:title', meta.ogTitle)
    set('meta[property="og:description"]', 'property', 'og:description', meta.ogDescription)
    set('meta[property="og:url"]', 'property', 'og:url', meta.ogUrl)
    set('meta[property="og:type"]', 'property', 'og:type', 'website')
  }, [meta])
}

export default function ZohoOneCustomizationPage() {
  useDocumentMeta(PAGE_META)
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBrands />
        <Problems />
        <WhatWeCustomize />
        <Process />
        <Industries />
        <CaseStudies />
        <Testimonials />
        <Promise />
        <Resources />
        <Contact />
        <FAQ />
        <RelatedPages />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}