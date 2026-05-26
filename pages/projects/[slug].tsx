import Head from 'next/head'
import Link from 'next/link'
import { GetStaticPaths, GetStaticProps } from 'next'
import { useState } from 'react'
import { projects, getProject, Project } from '../../lib/projects'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

type Props = { project: Project; other: Project[] }

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map(p => ({ params: { slug: p.slug } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = params?.slug as string
  const project = getProject(slug)
  if (!project) return { notFound: true }
  const other = projects.filter(p => p.slug !== slug)
  return { props: { project, other } }
}

export default function ProjectPage({ project, other }: Props) {
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <>
      <Head>
        <title>{project.shortName} — Raja Muhammad Kamal</title>
        <meta name="description" content={project.tagline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="noise">
        <Navbar />

        {/* HERO */}
        <section style={{
          paddingTop: 140,
          paddingBottom: 60,
          paddingLeft: '8%',
          paddingRight: '8%',
          background: 'linear-gradient(180deg, #0D0D0D 0%, #1A1A2E 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Accent glow */}
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: '50%', height: '100%',
            background: `radial-gradient(ellipse at 80% 30%, ${project.accentColor}15 0%, transparent 60%)`,
            pointerEvents: 'none',
          }} />

          <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
            {/* Breadcrumb / Back nav */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 16,
              marginBottom: 40, flexWrap: 'wrap',
            }}>
              <Link href="/" legacyBehavior>
                <a style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '10px 18px',
                  border: '1px solid rgba(201,168,76,0.3)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11, color: '#C9A84C',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'rgba(201,168,76,0.1)'
                    el.style.borderColor = '#C9A84C'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'transparent'
                    el.style.borderColor = 'rgba(201,168,76,0.3)'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                  Home
                </a>
              </Link>

              <Link href="/#experience" legacyBehavior>
                <a style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11, color: 'rgba(245,240,232,0.5)',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A84C' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,240,232,0.5)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                  Back to Experience
                </a>
              </Link>
            </div>

            {/* Category */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <span style={{
                width: 10, height: 10, borderRadius: '50%',
                background: project.accentColor,
                boxShadow: `0 0 12px ${project.accentColor}80`,
              }} />
              <span style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11, color: project.accentColor,
                letterSpacing: '0.2em', textTransform: 'uppercase',
              }}>
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h1 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
              fontWeight: 700,
              color: '#F5F0E8',
              lineHeight: 1.05,
              marginBottom: 16,
            }}>
              {project.shortName}
              <span style={{
                color: project.accentColor,
                fontStyle: 'italic',
                fontWeight: 600,
                fontSize: '0.5em',
                display: 'block', marginTop: 8,
              }}>
                {project.tagline}
              </span>
            </h1>

            {/* Meta info */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: 28,
              marginTop: 32,
              paddingTop: 28,
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}>
              {[
                { label: 'Client', value: project.client },
                { label: 'Location', value: project.location },
                { label: 'Period', value: project.period },
              ].map(item => (
                <div key={item.label}>
                  <div style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 9, color: 'rgba(245,240,232,0.35)',
                    letterSpacing: '0.15em', textTransform: 'uppercase',
                    marginBottom: 4,
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: 14, color: '#F5F0E8', fontWeight: 500,
                  }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OVERVIEW + SCREENSHOTS */}
        <section style={{
          background: '#F5F0E8',
          padding: '80px 8%',
        }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', marginBottom: 80 }} className="project-overview">
              <div>
                <p style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11, color: project.accentColor,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  marginBottom: 12,
                }}>
                  Overview
                </p>
                <h2 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 700, color: '#0D0D0D',
                  lineHeight: 1.15,
                }}>
                  About the Project
                </h2>
                <div style={{
                  width: 48, height: 3,
                  background: project.accentColor,
                  marginTop: 12,
                }} />
              </div>
              <div>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 16, lineHeight: 1.85,
                  color: '#2D3748',
                  marginBottom: 20,
                }}>
                  {project.summary}
                </p>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 15, lineHeight: 1.85,
                  color: '#4A5568',
                }}>
                  {project.description}
                </p>
              </div>
            </div>

            {/* Screenshots gallery */}
            <div style={{ marginBottom: 60 }}>
              <p style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11, color: project.accentColor,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                marginBottom: 12,
              }}>
                Screenshots
              </p>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 700, color: '#0D0D0D',
                marginBottom: 32,
              }}>
                Inside the <span style={{ fontStyle: 'italic', color: project.accentColor }}>Platform</span>
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: project.screenshots[0]?.orientation === 'portrait' ? 'repeat(auto-fit, minmax(260px, 1fr))' : '1fr',
                gap: 24,
              }}>
                {project.screenshots.map((shot, idx) => (
                  <figure key={idx} style={{ margin: 0 }}>
                    <div
                      onClick={() => setLightbox(shot.src)}
                      style={{
                        cursor: 'zoom-in',
                        background: '#fff',
                        border: '1px solid rgba(13,13,13,0.1)',
                        padding: shot.orientation === 'portrait' ? 16 : 8,
                        display: 'flex', justifyContent: 'center',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLDivElement
                        el.style.borderColor = project.accentColor
                        el.style.boxShadow = `0 12px 40px ${project.accentColor}25`
                        el.style.transform = 'translateY(-4px)'
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLDivElement
                        el.style.borderColor = 'rgba(13,13,13,0.1)'
                        el.style.boxShadow = 'none'
                        el.style.transform = 'translateY(0)'
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={shot.src}
                        alt={shot.caption}
                        style={{
                          maxWidth: '100%',
                          maxHeight: shot.orientation === 'portrait' ? 560 : 'none',
                          width: shot.orientation === 'portrait' ? 'auto' : '100%',
                          height: 'auto',
                          display: 'block',
                        }}
                      />
                    </div>
                    <figcaption style={{
                      marginTop: 12,
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 13, color: '#4A5568',
                      lineHeight: 1.5,
                      textAlign: 'center',
                    }}>
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Two-column: Responsibilities + Features */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: project.features ? '1fr 1fr' : '1fr',
              gap: 40,
              marginBottom: 60,
            }} className="project-detail-grid">
              {/* Responsibilities */}
              <div>
                <p style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11, color: project.accentColor,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  marginBottom: 12,
                }}>
                  My Role
                </p>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                  fontWeight: 700, color: '#0D0D0D',
                  marginBottom: 24,
                }}>
                  Key Responsibilities
                </h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {project.responsibilities.map((r, i) => (
                    <li key={i} style={{
                      display: 'flex', gap: 14, marginBottom: 16,
                      paddingBottom: 16,
                      borderBottom: i < project.responsibilities.length - 1 ? '1px solid rgba(13,13,13,0.06)' : 'none',
                    }}>
                      <span style={{
                        flexShrink: 0,
                        width: 28, height: 28,
                        background: `${project.accentColor}15`,
                        border: `1px solid ${project.accentColor}40`,
                        color: project.accentColor,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 11, fontWeight: 600,
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: 14, lineHeight: 1.6,
                        color: '#2D3748',
                      }}>
                        {r}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              {project.features && (
                <div>
                  <p style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11, color: project.accentColor,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    marginBottom: 12,
                  }}>
                    Features
                  </p>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                    fontWeight: 700, color: '#0D0D0D',
                    marginBottom: 24,
                  }}>
                    Key Features
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {project.features.map((f, i) => (
                      <div key={i} style={{
                        padding: '14px 18px',
                        background: '#fff',
                        borderLeft: `3px solid ${project.accentColor}`,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: 14, color: '#0D0D0D',
                        fontWeight: 500,
                      }}>
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tech Stack */}
            <div>
              <p style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11, color: project.accentColor,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                marginBottom: 12,
              }}>
                Tech Stack
              </p>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                fontWeight: 700, color: '#0D0D0D',
                marginBottom: 24,
              }}>
                Technologies Used
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {project.techStack.map(t => (
                  <span key={t} style={{
                    padding: '8px 18px',
                    background: '#fff',
                    border: `1px solid ${project.accentColor}40`,
                    color: '#0D0D0D',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 12, fontWeight: 500,
                    letterSpacing: '0.03em',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* OTHER PROJECTS */}
        <section style={{
          background: '#0D0D0D',
          padding: '80px 8%',
        }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ marginBottom: 40 }}>
              <p style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11, color: '#C9A84C',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                marginBottom: 12,
              }}>
                Continue Exploring
              </p>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                fontWeight: 700, color: '#F5F0E8',
              }}>
                Other <span style={{ fontStyle: 'italic', color: '#C9A84C' }}>Projects</span>
              </h3>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(auto-fit, minmax(260px, 1fr))`,
              gap: 20,
            }}>
              {other.map(p => (
                <Link key={p.slug} href={`/projects/${p.slug}`} legacyBehavior>
                  <a style={{
                    padding: '28px 26px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = `${p.accentColor}10`
                    el.style.borderColor = p.accentColor
                    el.style.transform = 'translateY(-4px)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = 'rgba(255,255,255,0.03)'
                    el.style.borderColor = 'rgba(255,255,255,0.08)'
                    el.style.transform = 'translateY(0)'
                  }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <span style={{
                        width: 8, height: 8, borderRadius: '50%',
                        background: p.accentColor,
                      }} />
                      <span style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 9, color: p.accentColor,
                        letterSpacing: '0.15em', textTransform: 'uppercase',
                      }}>
                        {p.category}
                      </span>
                    </div>
                    <h4 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: 22, fontWeight: 600,
                      color: '#F5F0E8', marginBottom: 8,
                    }}>
                      {p.shortName}
                    </h4>
                    <p style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 13, color: 'rgba(245,240,232,0.55)',
                      lineHeight: 1.55, marginBottom: 18,
                    }}>
                      {p.tagline}
                    </p>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 10, color: p.accentColor,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                    }}>
                      View Project
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H7M17 7v10"/>
                      </svg>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999,
            padding: 40,
            cursor: 'zoom-out',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute', top: 24, right: 24,
              background: 'none', border: '1px solid rgba(255,255,255,0.3)',
              color: '#F5F0E8',
              width: 44, height: 44,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22,
            }}
          >
            ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightbox}
            alt="Screenshot enlarged"
            style={{
              maxWidth: '90vw', maxHeight: '90vh',
              objectFit: 'contain',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
        </div>
      )}

    </>
  )
}
