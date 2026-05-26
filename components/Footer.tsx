export default function Footer() {
  return (
    <footer style={{
      background: '#0D0D0D',
      padding: '40px 8%',
      borderTop: '1px solid rgba(201,168,76,0.1)',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 20,
      }}>
        {/* Logo / name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 32, height: 32, border: '1px solid #C9A84C',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Playfair Display, serif', fontSize: 13, fontWeight: 700,
            color: '#C9A84C',
          }}>
            RK
          </div>
          <span style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: 13,
            color: 'rgba(245,240,232,0.4)',
          }}>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Raja Muhammad Kamal
          </span>
        </div>

        {/* Social icons */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {[
            {
              href: 'mailto:rajamuhdkamal@gmail.com',
              label: 'Email',
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              ),
            },
            {
              href: 'https://wa.me/60195726569?text=Hi%20Raja%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
              label: 'WhatsApp',
              external: true,
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              ),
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
                width: 36, height: 36,
                border: '1px solid rgba(201,168,76,0.15)',
                color: 'rgba(245,240,232,0.4)',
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
                el.style.borderColor = 'rgba(201,168,76,0.15)'
                el.style.color = 'rgba(245,240,232,0.4)'
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Back to top */}
        <a
          href="#hero"
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 10, color: 'rgba(245,240,232,0.35)',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'color 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A84C' }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,240,232,0.35)' }}
        >
          Back to top
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
        </a>
      </div>
    </footer>
  )
}
