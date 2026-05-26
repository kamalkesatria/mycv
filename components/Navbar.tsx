import { useState, useEffect } from 'react'

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Education', href: '/#education' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    const onResize = () => setIsMobile(window.innerWidth < 768)

    onResize()
    window.addEventListener('scroll', onScroll)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Close menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [menuOpen])

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          padding: isMobile ? '0 1.25rem' : '0 2.5rem',
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'background 0.4s ease, box-shadow 0.4s ease',
          background: scrolled || menuOpen ? 'rgba(13,13,13,0.97)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(16px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgba(201,168,76,0.15)' : 'none',
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', zIndex: 1 }}
          onClick={() => setMenuOpen(false)}
        >
          <div style={{
            width: 36, height: 36,
            border: '1px solid #C9A84C',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Playfair Display, serif',
            fontSize: 15, fontWeight: 700, color: '#C9A84C',
            flexShrink: 0,
          }}>
            RK
          </div>
          {!isMobile && (
            <span style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: 12,
              fontWeight: 500, color: 'rgba(245,240,232,0.55)',
              letterSpacing: '0.08em', textTransform: 'uppercase',
            }}>
              Portfolio
            </span>
          )}
        </a>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            {links.map(link => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-gold"
              style={{ padding: '9px 22px', fontSize: 12, textDecoration: 'none' }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={e => { e.stopPropagation(); setMenuOpen(o => !o) }}
            aria-label="Toggle menu"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: 8, zIndex: 1,
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', gap: 5,
            }}
          >
            <span style={{
              display: 'block', width: 26, height: 2,
              background: '#F5F0E8',
              borderRadius: 2,
              transformOrigin: 'center',
              transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
              transition: 'transform 0.25s ease',
            }} />
            <span style={{
              display: 'block', width: 26, height: 2,
              background: '#F5F0E8',
              borderRadius: 2,
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.2s ease',
            }} />
            <span style={{
              display: 'block', width: 26, height: 2,
              background: '#F5F0E8',
              borderRadius: 2,
              transformOrigin: 'center',
              transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
              transition: 'transform 0.25s ease',
            }} />
          </button>
        )}
      </nav>

      {/* Mobile full-screen menu */}
      {isMobile && (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position: 'fixed',
            top: 68, left: 0, right: 0, bottom: 0,
            zIndex: 99,
            background: 'rgba(13,13,13,0.98)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 0,
            transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
            borderTop: '1px solid rgba(201,168,76,0.15)',
          }}
        >
          {/* Nav links */}
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                padding: '20px 0',
                fontFamily: 'Playfair Display, serif',
                fontSize: 28,
                fontWeight: 600,
                color: '#F5F0E8',
                textDecoration: 'none',
                letterSpacing: '0.02em',
                borderBottom: i < links.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A84C' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F5F0E8' }}
            >
              {link.label}
            </a>
          ))}

          {/* CTA */}
          <div style={{ marginTop: 40 }}>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-gold"
              style={{ textDecoration: 'none', fontSize: 13, padding: '14px 48px' }}
            >
              Hire Me
            </a>
          </div>

          {/* Contact info at bottom */}
          <div style={{
            position: 'absolute', bottom: 40,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <a href="mailto:rajamuhdkamal@gmail.com" style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11, color: 'rgba(245,240,232,0.35)',
              textDecoration: 'none', letterSpacing: '0.05em',
            }}>
              rajamuhdkamal@gmail.com
            </a>
            <a
              href="https://wa.me/60195726569?text=Hi%20Raja%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11, color: 'rgba(245,240,232,0.35)',
                textDecoration: 'none', letterSpacing: '0.05em',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              +60 19-572 6569
            </a>
          </div>
        </div>
      )}
    </>
  )
}
