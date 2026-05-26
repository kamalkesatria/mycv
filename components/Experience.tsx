import Link from 'next/link'

const experiences = [
  {
    company: 'Robotico Digital Sdn Bhd · Xchanging Malaysia Sdn Bhd',
    subsidiary: 'DXC Technology',
    role: 'Senior Software Engineer',
    period: 'Jan 2021 – Present',
    current: true,
    bullets: [
      'Developed Android smartwatch applications using Java and Android SDK',
      'Develop Ionic web and mobile applications using Angular and TypeScript',
      'Built and maintained RESTful APIs using Node.js and MySQL stored procedures',
      'Managed CI/CD pipelines with Jenkins and AWS infrastructure',
      'Earned AWS Certified Cloud Practitioner certification',
    ],
    tags: ['Java', 'Node.js', 'Angular', 'AWS', 'Jenkins', 'MySQL'],
    projects: [
      { slug: 'backend-services', name: 'Backend Services', desc: 'Multi-Platform API' },
      { slug: '5dcc', name: '5DCC', desc: 'Airport Ops Platform' },
      { slug: 'istaff', name: 'iStaff', desc: 'Mobile Workforce App' },
      { slug: 'iwatch', name: 'iWatch', desc: 'Smartwatch Companion' },
    ],
  },
  {
    company: 'Independent · Side Project · eVulx International Sdn Bhd',
    subsidiary: null,
    role: 'Full-Stack Game Developer',
    period: 'Jun 2025 – Dec 2025',
    current: false,
    sideProject: true,
    bullets: [
      'Designed and built Stratagem — a browser-based multiplayer strategic war simulation game',
      'Developed turn-based mechanics, multi-phase mission flows, and real-time player interactions',
      'Implemented responsive tactical UI with role-based gameplay (Strategist, Ambassador)',
      'Deployed and managed cloud infrastructure on AWS',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'AWS', 'Real-time'],
    projects: [
      { slug: 'stratagem', name: 'Stratagem', desc: 'Strategic War Simulation' },
    ],
  },
  {
    company: 'Delhub Digital Sdn Bhd',
    role: 'Software Engineer',
    period: 'Mar 2020 – Dec 2020',
    current: false,
    bullets: [
      'Developed websites using Botble CMS based on Laravel',
      'Built mobile applications using Flutter and Dart',
      'Managed staging environments and Google Cloud integrations',
    ],
    tags: ['Laravel', 'Flutter', 'Dart', 'Google Cloud', 'PHP'],
    projects: [
      { slug: 'bujishu', name: 'Bujishu', desc: 'Furniture E-Commerce App' },
    ],
  },
  {
    company: 'GD Express Sdn Bhd',
    role: 'Programmer',
    period: 'Jan 2019 – Feb 2020',
    current: false,
    bullets: [
      'Developed native Android applications using Java and MVVM architecture',
      'Integrated Google services, barcode/QR code scanning, maps, and push notifications',
      'Troubleshot applications and APIs using Postman and Swagger',
    ],
    tags: ['Java', 'Android', 'MVVM', 'Postman', 'Swagger'],
    projects: [
      { slug: 'linehaul', name: 'Linehaul', desc: 'GDEX Logistics App' },
      { slug: 'kita', name: 'KITA', desc: 'GDEX Courier App' },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" style={{
      background: '#1A1A2E',
      padding: '100px 8%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `radial-gradient(ellipse at 90% 10%, rgba(201,168,76,0.06) 0%, transparent 50%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <div style={{ marginBottom: 64 }}>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11, color: '#C9A84C',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: 12,
          }}>
            02 / Work Experience
          </p>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700, color: '#F5F0E8',
            lineHeight: 1.1,
          }}>
            Where I've
            <span style={{ fontStyle: 'italic', color: '#C9A84C' }}> Worked</span>
          </h2>
          <div className="section-line" style={{ marginTop: 16 }} />
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 5, top: 10, bottom: 0,
            width: 1,
            background: 'linear-gradient(to bottom, #C9A84C, rgba(201,168,76,0.1))',
          }} />

          {experiences.map((exp, idx) => (
            <div
              key={exp.company}
              style={{
                display: 'flex', gap: 40,
                marginBottom: idx < experiences.length - 1 ? 60 : 0,
                position: 'relative',
              }}
            >
              {/* Dot */}
              <div style={{ flexShrink: 0, paddingTop: 4, zIndex: 1 }}>
                <div className="timeline-dot" style={{
                  background: (exp as any).sideProject ? '#22D3A8' : '#C9A84C',
                  boxShadow: (exp as any).sideProject
                    ? '0 0 0 2px #22D3A8, 0 0 12px rgba(34,211,168,0.4)'
                    : exp.current
                      ? '0 0 0 4px rgba(201,168,76,0.2), 0 0 16px rgba(201,168,76,0.3)'
                      : '0 0 0 2px #C9A84C',
                }} />
              </div>

              {/* Content card */}
              <div style={{
                flex: 1,
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${
                  (exp as any).sideProject
                    ? 'rgba(34,211,168,0.3)'
                    : exp.current
                      ? 'rgba(201,168,76,0.3)'
                      : 'rgba(255,255,255,0.06)'
                }`,
                padding: '28px 32px',
                transition: 'border-color 0.2s ease',
              }}>
                {/* Header */}
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', flexWrap: 'wrap', gap: 12,
                  marginBottom: 8,
                }}>
                  <div>
                    <h3 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: 20, fontWeight: 600, color: '#F5F0E8',
                      marginBottom: 2,
                    }}>
                      {exp.role}
                    </h3>
                    <p style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 13, color: '#C9A84C',
                      fontWeight: 500,
                    }}>
                      {exp.company}
                      {exp.subsidiary && (
                        <span style={{ color: 'rgba(245,240,232,0.4)', fontWeight: 400 }}>
                          {' '}· {exp.subsidiary}
                        </span>
                      )}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {(exp as any).sideProject && (
                      <span style={{
                        padding: '3px 10px',
                        background: 'rgba(34,211,168,0.1)',
                        border: '1px solid rgba(34,211,168,0.35)',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 9, color: '#22D3A8',
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                      }}>
                        Side Project
                      </span>
                    )}
                    {exp.current && (
                      <span style={{
                        padding: '3px 10px',
                        background: 'rgba(76,175,80,0.1)',
                        border: '1px solid rgba(76,175,80,0.3)',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 9, color: '#4CAF50',
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                      }}>
                        Current
                      </span>
                    )}
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 11, color: 'rgba(245,240,232,0.35)',
                    }}>
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div style={{
                  height: 1,
                  background: 'rgba(255,255,255,0.06)',
                  margin: '16px 0',
                }} />

                {/* Bullets */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0' }}>
                  {exp.bullets.map(b => (
                    <li key={b} style={{
                      display: 'flex', gap: 10, alignItems: 'flex-start',
                      marginBottom: 8,
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 13, color: 'rgba(245,240,232,0.65)',
                      lineHeight: 1.6,
                    }}>
                      <span style={{
                        color: '#C9A84C', flexShrink: 0, marginTop: 2, fontSize: 10,
                      }}>▸</span>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {exp.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '3px 10px',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 10, letterSpacing: '0.05em',
                      background: 'rgba(201,168,76,0.08)',
                      border: '1px solid rgba(201,168,76,0.2)',
                      color: 'rgba(201,168,76,0.8)',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project chips (only if available) */}
                {exp.projects && exp.projects.length > 0 && (
                  <>
                    <div style={{
                      marginTop: 20, marginBottom: 12,
                      display: 'flex', alignItems: 'center', gap: 10,
                    }}>
                      <span style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 10, color: 'rgba(245,240,232,0.4)',
                        letterSpacing: '0.15em', textTransform: 'uppercase',
                      }}>
                        Projects
                      </span>
                      <div style={{
                        flex: 1, height: 1,
                        background: 'linear-gradient(to right, rgba(201,168,76,0.2), transparent)',
                      }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
                      {exp.projects.map(p => (
                        <Link key={p.slug} href={`/projects/${p.slug}`} legacyBehavior>
                          <a style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                            padding: '14px 16px',
                            background: 'rgba(201,168,76,0.05)',
                            border: '1px solid rgba(201,168,76,0.2)',
                            textDecoration: 'none',
                            transition: 'all 0.2s ease',
                            cursor: 'pointer',
                          }}
                          onMouseEnter={e => {
                            const el = e.currentTarget as HTMLAnchorElement
                            el.style.background = 'rgba(201,168,76,0.12)'
                            el.style.borderColor = '#C9A84C'
                            el.style.transform = 'translateY(-2px)'
                          }}
                          onMouseLeave={e => {
                            const el = e.currentTarget as HTMLAnchorElement
                            el.style.background = 'rgba(201,168,76,0.05)'
                            el.style.borderColor = 'rgba(201,168,76,0.2)'
                            el.style.transform = 'translateY(0)'
                          }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{
                                fontFamily: 'Playfair Display, serif',
                                fontSize: 16, fontWeight: 600,
                                color: '#F5F0E8',
                              }}>
                                {p.name}
                              </span>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2">
                                <path d="M7 17L17 7M17 7H7M17 7v10"/>
                              </svg>
                            </div>
                            <span style={{
                              fontFamily: 'DM Sans, sans-serif',
                              fontSize: 11, color: 'rgba(245,240,232,0.5)',
                            }}>
                              {p.desc}
                            </span>
                          </a>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
