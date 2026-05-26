const skillGroups = [
  {
    category: 'AI-Assisted Dev',
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
    border: 'rgba(124,58,237,0.25)',
    skills: ['Claude', 'Codex', 'Vibe Coding'],
  },
  {
    category: 'Languages',
    color: '#2563EB',
    bg: 'rgba(37,99,235,0.08)',
    border: 'rgba(37,99,235,0.25)',
    skills: ['Java', 'JavaScript', 'PHP', 'SQL', 'C#', 'C++', 'Dart', 'XML'],
  },
  {
    category: 'Frameworks',
    color: '#059669',
    bg: 'rgba(5,150,105,0.08)',
    border: 'rgba(5,150,105,0.25)',
    skills: ['Node.js', 'Next.js', 'Laravel', 'AngularJS', 'Flutter', 'Android MVVM', 'Ionic'],
  },
  {
    category: 'Databases',
    color: '#D97706',
    bg: 'rgba(217,119,6,0.08)',
    border: 'rgba(217,119,6,0.25)',
    skills: ['MySQL', 'MSSQL', 'PostgreSQL', 'SQLite', 'Stored Procedures'],
  },
  {
    category: 'DevOps & Cloud',
    color: '#DC2626',
    bg: 'rgba(220,38,38,0.08)',
    border: 'rgba(220,38,38,0.25)',
    skills: ['AWS EC2', 'AWS RDS', 'AWS S3', 'CloudWatch', 'Jenkins', 'PM2', 'Linux'],
  },
  {
    category: 'Tools',
    color: '#0891B2',
    bg: 'rgba(8,145,178,0.08)',
    border: 'rgba(8,145,178,0.25)',
    skills: ['GitHub', 'Docker', 'Postman', 'Swagger', 'VS Code', 'HeidiSQL'],
  },
  {
    category: 'GIS',
    color: '#65A30D',
    bg: 'rgba(101,163,13,0.08)',
    border: 'rgba(101,163,13,0.25)',
    skills: ['QGIS', 'MapInfo', 'ArcGIS'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{
      background: '#F5F0E8',
      padding: '100px 8%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 40, right: '4%',
        fontFamily: 'Playfair Display, serif',
        fontSize: 'clamp(80px, 12vw, 140px)',
        fontWeight: 900,
        color: 'rgba(13,13,13,0.04)',
        userSelect: 'none', pointerEvents: 'none',
        lineHeight: 1,
      }}>
        Skills
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <div style={{ marginBottom: 64, textAlign: 'center' }}>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 11, color: '#C9A84C',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: 12,
          }}>
            03 / Technical Skills
          </p>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700, color: '#0D0D0D',
            lineHeight: 1.1,
          }}>
            Tools I <span style={{ fontStyle: 'italic', color: '#C9A84C' }}>Master</span>
          </h2>
          <div className="section-line" style={{ margin: '16px auto 0' }} />
        </div>

        {/* Skill groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {skillGroups.map(group => (
            <div key={group.category} className="skill-row" style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
              {/* Category label */}
              <div style={{
                flexShrink: 0, width: 160,
                paddingTop: 6,
              }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 11, fontWeight: 500,
                  color: group.color,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>
                  {group.category}
                </div>
                <div style={{
                  height: 2, width: 32,
                  background: group.color,
                  opacity: 0.3,
                  marginTop: 6,
                }} />
              </div>

              {/* Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, flex: 1 }}>
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    className="skill-pill"
                    style={{
                      color: group.color,
                      background: group.bg,
                      borderColor: group.border,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(13,13,13,0.1), transparent)',
          margin: '60px 0',
        }} />

        {/* Proficiency bars */}
        <div className="proficiency-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px 60px' }}>
          {[
            { label: 'Full-Stack Web Dev', pct: 90 },
            { label: 'Mobile (Android/Flutter)', pct: 85 },
            { label: 'Backend API Development', pct: 88 },
            { label: 'DevOps & AWS Cloud', pct: 78 },
            { label: 'Database Optimization', pct: 82 },
            { label: 'AI-Assisted Development', pct: 92 },
          ].map(item => (
            <div key={item.label}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                marginBottom: 8,
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13, color: '#0D0D0D', fontWeight: 500,
              }}>
                <span>{item.label}</span>
                <span style={{ color: '#C9A84C', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>
                  {item.pct}%
                </span>
              </div>
              <div style={{
                height: 3, background: 'rgba(13,13,13,0.08)',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', top: 0, left: 0,
                  height: '100%', width: `${item.pct}%`,
                  background: 'linear-gradient(90deg, #C9A84C, #E8C96B)',
                  transformOrigin: 'left',
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
