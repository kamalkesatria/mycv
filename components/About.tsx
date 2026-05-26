export default function About() {
  return (
    <section id="about" style={{
      background: '#F5F0E8',
      padding: '100px 8%',
      position: 'relative',
    }}>
      {/* Decorative large text */}
      <div style={{
        position: 'absolute', top: 40, right: '6%',
        fontFamily: 'Playfair Display, serif',
        fontSize: 'clamp(80px, 12vw, 140px)',
        fontWeight: 900,
        color: 'rgba(13,13,13,0.04)',
        userSelect: 'none', pointerEvents: 'none',
        lineHeight: 1,
      }}>
        About
      </div>

      <div className="about-grid" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'center' }}>
        {/* Left */}
        <div>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11, color: '#C9A84C',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: 12,
          }}>
            01 / About Me
          </p>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700, color: '#0D0D0D',
            lineHeight: 1.15, marginBottom: 0,
          }}>
            Engineer with an
          </h2>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700, fontStyle: 'italic',
            color: '#C9A84C', lineHeight: 1.15, marginBottom: 24,
          }}>
            Avionic past.
          </h2>
          <div className="section-line" />

          {/* Services */}
          {[
            {
              icon: '⬡',
              title: 'Full-Stack Development',
              desc: 'Building scalable web applications from frontend to backend with modern frameworks.',
            },
            {
              icon: '◈',
              title: 'Mobile Development',
              desc: 'Native Android and cross-platform Flutter apps with great user experiences.',
            },
            {
              icon: '◻',
              title: 'DevOps & Cloud',
              desc: 'CI/CD pipelines, AWS infrastructure, and deployment automation.',
            },
          ].map(item => (
            <div
              key={item.title}
              style={{
                display: 'flex', gap: 16, marginBottom: 24,
                padding: '20px', borderLeft: '2px solid #C9A84C',
                background: 'rgba(201,168,76,0.04)',
              }}
            >
              <span style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 22, color: '#C9A84C', lineHeight: 1, flexShrink: 0,
              }}>
                {item.icon}
              </span>
              <div>
                <h4 style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 600, fontSize: 14, color: '#0D0D0D',
                  marginBottom: 4, letterSpacing: '0.02em',
                }}>
                  {item.title}
                </h4>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13, color: '#4A5568', lineHeight: 1.6,
                }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right */}
        <div>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 15, lineHeight: 1.85,
            color: '#2D3748', marginBottom: 24,
          }}>
            I'm a Senior Software Engineer with <strong style={{ color: '#0D0D0D' }}>7+ years of experience</strong> crafting full-stack web applications, mobile apps, backend APIs, and cloud-deployed systems. My foundation in Avionics engineering gives me a unique precision-first mindset that carries into every line of code I write.
          </p>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 15, lineHeight: 1.85,
            color: '#2D3748', marginBottom: 40,
          }}>
            Across my roles, I've architected scalable systems using Node.js, Laravel, Flutter, and AWS. I'm deeply invested in AI-assisted development — using Claude and Codex to accelerate delivery, debug faster, and ship better software.
          </p>

          {/* Certifications & Languages */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <a
              href="https://cp.certmetrics.com/amazon/en/public/verify/credential/fdac39df51c54b8e8fb8613a75cb7c81"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '20px 22px',
                border: '1px solid rgba(13,13,13,0.1)',
                background: '#fff',
                textDecoration: 'none',
                display: 'block',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.borderColor = '#C9A84C'
                el.style.boxShadow = '0 4px 20px rgba(201,168,76,0.15)'
                el.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.borderColor = 'rgba(13,13,13,0.1)'
                el.style.boxShadow = 'none'
                el.style.transform = 'translateY(0)'
              }}
            >
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 10, color: '#C9A84C',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                marginBottom: 12,
              }}>
                Certification
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 20 }}>☁</span>
                <span style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13, fontWeight: 600, color: '#0D0D0D',
                }}>
                  AWS Cloud Practitioner
                </span>
              </div>
              <div style={{
                marginTop: 10,
                display: 'flex', alignItems: 'center', gap: 4,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 9, color: '#C9A84C',
                letterSpacing: '0.08em',
              }}>
                <span>Verify credential</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10"/>
                </svg>
              </div>
            </a>
            <div style={{
              padding: '20px 22px',
              border: '1px solid rgba(13,13,13,0.1)',
              background: '#fff',
            }}>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 10, color: '#C9A84C',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                marginBottom: 12,
              }}>
                Languages
              </div>
              {[
                { lang: 'Malay', level: 'Native' },
                { lang: 'English', level: 'Professional' },
                { lang: 'Arabic', level: 'Basic' },
              ].map(l => (
                <div key={l.lang} style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12, color: '#4A5568',
                  marginBottom: 4,
                }}>
                  <span>{l.lang}</span>
                  <span style={{ color: '#C9A84C', fontWeight: 500 }}>{l.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
