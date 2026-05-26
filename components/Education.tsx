export default function Education() {
  return (
    <section id="education" style={{
      background: '#0D0D0D',
      padding: '100px 8%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `radial-gradient(ellipse at 10% 80%, rgba(201,168,76,0.05) 0%, transparent 50%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <p style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11, color: '#C9A84C',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              marginBottom: 12,
            }}>
              04 / Education
            </p>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700, color: '#F5F0E8',
              lineHeight: 1.1,
            }}>
              Academic <span style={{ fontStyle: 'italic', color: '#C9A84C' }}>Journey</span>
            </h2>
            <div className="section-line" style={{ marginTop: 16 }} />
          </div>
        </div>

        {/* Education cards */}
        <div className="education-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 60 }}>
          {[
            {
              degree: 'Bachelor of Aircraft Engineering Technologist (Hons), Avionics',
              school: 'Universiti Kuala Lumpur',
              sub: 'Malaysian Institute of Aviation Technology (UniKL MIAT)',
              cgpa: '3.47',
              highlight: true,
            },
            {
              degree: 'Foundation Studies',
              school: 'Kolej MARA Kuala Nerang',
              sub: null,
              cgpa: '3.90',
              highlight: false,
            },
            {
              degree: 'SPM (Sijil Pelajaran Malaysia)',
              school: 'Sekolah Berasrama Penuh Integrasi Rawang',
              sub: null,
              cgpa: '10A',
              highlight: false,
            },
          ].map(edu => (
            <div
              key={edu.school}
              style={{
                padding: '36px 32px',
                border: `1px solid ${edu.highlight ? 'rgba(201,168,76,0.3)' : 'rgba(255,255,255,0.06)'}`,
                background: edu.highlight ? 'rgba(201,168,76,0.04)' : 'rgba(255,255,255,0.02)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2,
                background: edu.highlight
                  ? 'linear-gradient(90deg, #C9A84C, rgba(201,168,76,0.2))'
                  : 'rgba(255,255,255,0.04)',
              }} />

              {/* CGPA badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'baseline', gap: 4,
                marginBottom: 20,
              }}>
                <span style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 36, fontWeight: 700, color: '#C9A84C',
                }}>
                  {edu.cgpa}
                </span>
                <span style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11, color: 'rgba(201,168,76,0.6)',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                }}>
                  CGPA
                </span>
              </div>

              <h3 style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 15, fontWeight: 600, color: '#F5F0E8',
                lineHeight: 1.4, marginBottom: 8,
              }}>
                {edu.degree}
              </h3>
              <p style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13, color: '#C9A84C',
                fontWeight: 500, marginBottom: 4,
              }}>
                {edu.school}
              </p>
              {edu.sub && (
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12, color: 'rgba(245,240,232,0.4)',
                }}>
                  {edu.sub}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Certification banner */}
        <a
          href="https://cp.certmetrics.com/amazon/en/public/verify/credential/fdac39df51c54b8e8fb8613a75cb7c81"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '32px 40px',
            background: 'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(201,168,76,0.04) 100%)',
            border: '1px solid rgba(201,168,76,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 24,
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.borderColor = '#C9A84C'
            el.style.background = 'linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.08) 100%)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.borderColor = 'rgba(201,168,76,0.25)'
            el.style.background = 'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(201,168,76,0.04) 100%)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{
              width: 56, height: 56,
              border: '2px solid #C9A84C',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24,
            }}>
              ☁
            </div>
            <div>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 10, color: '#C9A84C',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                marginBottom: 4,
              }}>
                Professional Certification
              </div>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 20, fontWeight: 600, color: '#F5F0E8',
              }}>
                AWS Certified Cloud Practitioner
              </div>
              <div style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13, color: 'rgba(245,240,232,0.5)',
              }}>
                Amazon Web Services
              </div>
            </div>
          </div>
          <div style={{
            padding: '10px 24px',
            border: '1px solid rgba(201,168,76,0.4)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11, color: '#C9A84C',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Verified ✓
          </div>
        </a>
      </div>

    </section>
  )
}
