export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0D0D0D 0%, #1A1A2E 50%, #0D0D0D 100%)',
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.06) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.04) 0%, transparent 50%)
        `,
        pointerEvents: 'none',
      }} />

      {/* Grid lines */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      {/* Left: Text content */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '120px 5% 80px 8%',
        position: 'relative',
        zIndex: 2,
      }}>
        {/* Status badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          marginBottom: 32,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.2s forwards',
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#4CAF50',
            boxShadow: '0 0 8px rgba(76,175,80,0.6)',
            animation: 'pulse-gold 2s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11, color: 'rgba(245,240,232,0.5)',
            letterSpacing: '0.15em', textTransform: 'uppercase',
          }}>
            Available for opportunities
          </span>
        </div>

        {/* Greeting */}
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 15, fontWeight: 300,
          color: '#C9A84C', letterSpacing: '0.1em',
          textTransform: 'uppercase', marginBottom: 12,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.3s forwards',
        }}>
          Hi, I am
        </p>

        {/* Name */}
        <h1 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 700,
          color: '#F5F0E8',
          lineHeight: 1.1,
          marginBottom: 8,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.4s forwards',
        }}>
          Raja Muhammad
        </h1>
        <h1 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 900,
          fontStyle: 'italic',
          color: '#C9A84C',
          lineHeight: 1.1,
          marginBottom: 24,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.45s forwards',
        }}>
          Kamal
        </h1>

        {/* Title */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.5s forwards',
        }}>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 13, color: 'rgba(245,240,232,0.5)',
            letterSpacing: '0.05em',
          }}>
            {'<'}
          </span>
          <span style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 15, fontWeight: 500,
            color: 'rgba(245,240,232,0.75)',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            Senior Software Engineer
          </span>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 13, color: 'rgba(245,240,232,0.5)',
            letterSpacing: '0.05em',
          }}>
            {'/>'}
          </span>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: 32, marginBottom: 48,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.55s forwards',
        }}>
          {[
            { num: '7+', label: 'Years Exp.' },
            { num: '4', label: 'Companies' },
            { num: '1', label: 'AWS Cert.' },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 28, fontWeight: 700, color: '#C9A84C',
              }}>
                {stat.num}
              </div>
              <div style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 11, color: 'rgba(245,240,232,0.4)',
                letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', gap: 16, flexWrap: 'wrap',
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.65s forwards',
        }}>
          <a href="#experience" className="btn-gold" style={{ textDecoration: 'none' }}>
            View Experience
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </a>
          <a href="#contact" className="btn-outline" style={{ textDecoration: 'none' }}>
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div style={{
          display: 'flex', gap: 20, marginTop: 48,
          opacity: 0,
          animation: 'fadeUp 0.6s ease 0.75s forwards',
        }}>
          {[
            {
              href: 'mailto:rajamuhdkamal@gmail.com',
              label: 'Email',
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              ),
            },
            {
              href: 'https://wa.me/60195726569?text=Hi%20Raja%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
              label: 'WhatsApp',
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              ),
              external: true,
            },
          ].map(s => (
            <a
              key={s.label}
              href={s.href}
              title={s.label}
              target={(s as any).external ? '_blank' : undefined}
              rel={(s as any).external ? 'noopener noreferrer' : undefined}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 40, height: 40,
                border: '1px solid rgba(201,168,76,0.25)',
                color: 'rgba(245,240,232,0.5)',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.borderColor = '#C9A84C'
                el.style.color = '#C9A84C'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.borderColor = 'rgba(201,168,76,0.25)'
                el.style.color = 'rgba(245,240,232,0.5)'
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Right: Photo panel */}
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Full-height photo — fills the whole right panel */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/raja-photo.jpeg"
          alt="Raja Muhammad Kamal"
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 12%',
            display: 'block',
            opacity: 0,
            animation: 'fadeIn 1s ease 0.5s forwards',
            filter: 'brightness(0.75) contrast(1.05)',
            zIndex: 1,
          }}
        />

        {/* Dark gradient overlay — left edge fades into the hero bg */}
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0,
          width: '35%',
          background: 'linear-gradient(to right, #0D0D0D, transparent)',
          zIndex: 2, pointerEvents: 'none',
        }} />
        {/* Bottom gradient */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '30%',
          background: 'linear-gradient(to top, rgba(13,13,13,0.8), transparent)',
          zIndex: 2, pointerEvents: 'none',
        }} />

        {/* Gold corner accent — top right */}
        <div style={{
          position: 'absolute', top: 80, right: 28,
          zIndex: 4, pointerEvents: 'none',
          opacity: 0,
          animation: 'fadeIn 0.8s ease 0.8s forwards',
        }}>
          <div style={{ width: 32, height: 2, background: '#C9A84C', marginLeft: 'auto' }} />
          <div style={{ width: 2, height: 32, background: '#C9A84C', marginLeft: 'auto' }} />
        </div>
        {/* Gold corner accent — bottom left */}
        <div style={{
          position: 'absolute', bottom: 28, left: 28,
          zIndex: 4, pointerEvents: 'none',
          opacity: 0,
          animation: 'fadeIn 0.8s ease 0.9s forwards',
        }}>
          <div style={{ width: 2, height: 32, background: '#C9A84C' }} />
          <div style={{ width: 32, height: 2, background: '#C9A84C' }} />
        </div>

        {/* Info badge — bottom right */}
        <div style={{
          position: 'absolute',
          bottom: 36, right: 28,
          zIndex: 5,
          padding: '16px 20px',
          background: 'rgba(13,13,13,0.82)',
          border: '1px solid rgba(201,168,76,0.35)',
          backdropFilter: 'blur(14px)',
          opacity: 0,
          animation: 'fadeUp 0.8s ease 1s forwards',
          minWidth: 175,
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Location', value: 'Selangor, MY' },
              { label: 'Stack', value: 'Node · Laravel · Flutter' },
              { label: 'Cloud', value: 'AWS Certified ✓' },
            ].map(item => (
              <div key={item.label}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 8, color: '#C9A84C',
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  marginBottom: 2,
                }}>
                  {item.label}
                </div>
                <div style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12, color: 'rgba(245,240,232,0.8)',
                  fontWeight: 500,
                }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 28, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          zIndex: 5,
          opacity: 0,
          animation: 'fadeIn 1s ease 1.3s forwards',
        }}>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 9, color: 'rgba(245,240,232,0.3)',
            letterSpacing: '0.15em', textTransform: 'uppercase',
          }}>
            Scroll
          </span>
          <div style={{
            width: 1, height: 40,
            background: 'linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)',
          }} />
        </div>
      </div>

    </section>
  )
}
