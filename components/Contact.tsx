import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:rajamuhdkamal@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.location.href = mailtoLink
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" style={{
      background: '#1A1A2E',
      padding: '100px 8%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 60%),
          linear-gradient(rgba(201,168,76,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.02) 1px, transparent 1px)
        `,
        backgroundSize: 'auto, 60px 60px, 60px 60px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11, color: '#C9A84C',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: 12,
          }}>
            05 / Get In Touch
          </p>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700, color: '#F5F0E8',
            lineHeight: 1.1, marginBottom: 16,
          }}>
            Let's <span style={{ fontStyle: 'italic', color: '#C9A84C' }}>Work Together</span>
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 15, color: 'rgba(245,240,232,0.5)',
            maxWidth: 480, margin: '0 auto',
            lineHeight: 1.7,
          }}>
            I'm open to new opportunities, collaborations, and interesting projects. Feel free to reach out.
          </p>
          <div className="section-line" style={{ margin: '20px auto 0' }} />
        </div>

        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }}>
          {/* Left: contact info */}
          <div>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 22, fontWeight: 600, color: '#F5F0E8',
              marginBottom: 28,
            }}>
              Contact Details
            </h3>

            {[
              {
                label: 'Email',
                value: 'rajamuhdkamal@gmail.com',
                href: 'mailto:rajamuhdkamal@gmail.com',
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                ),
              },
              {
                label: 'WhatsApp',
                value: '+60 19-572 6569',
                href: 'https://wa.me/60195726569?text=Hi%20Raja%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
                external: true,
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                ),
              },
              {
                label: 'Location',
                value: 'Beranang, Selangor, Malaysia',
                href: null,
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                ),
              },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', gap: 16, alignItems: 'flex-start',
                marginBottom: 28,
              }}>
                <div style={{
                  width: 44, height: 44,
                  border: '1px solid rgba(201,168,76,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#C9A84C', flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 10, color: 'rgba(245,240,232,0.35)',
                    letterSpacing: '0.12em', textTransform: 'uppercase',
                    marginBottom: 4,
                  }}>
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={(item as any).external ? '_blank' : undefined}
                      rel={(item as any).external ? 'noopener noreferrer' : undefined}
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: 14, color: '#F5F0E8',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A84C' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F5F0E8' }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 14, color: '#F5F0E8',
                    }}>
                      {item.value}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 10, color: 'rgba(245,240,232,0.4)',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  marginBottom: 8,
                }}>
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="form-input"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 10, color: 'rgba(245,240,232,0.4)',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  marginBottom: 8,
                }}>
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="form-input"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 10, color: 'rgba(245,240,232,0.4)',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Subject
              </label>
              <input
                type="text"
                placeholder="Project Collaboration"
                className="form-input"
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 10, color: 'rgba(245,240,232,0.4)',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Message
              </label>
              <textarea
                placeholder="Tell me about your project..."
                className="form-input"
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
                style={{ resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{ alignSelf: 'flex-start', marginTop: 8 }}
            >
              {sent ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Opening Email Client...
                </>
              ) : (
                <>
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

    </section>
  )
}
