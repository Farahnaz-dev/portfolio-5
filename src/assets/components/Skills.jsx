import { useEffect, useState } from 'react'
const skillsData = [
  { name: 'HTML',       pct: 80, color: '#E34F26', fact: 'The skeleton of every webpage on the internet!' },
  { name: 'CSS',        pct: 90, color: '#1572B6', fact: 'Making the web beautiful, one style at a time 🎨' },
  { name: 'JavaScript', pct: 70, color: '#F7DF1E', fact: 'The language that brings websites to life!' },
  { name: 'React',      pct: 40, color: '#61DAFB', fact: 'Building interactive UIs with components and state!' },
]


export default function Skills({ isDark, theme }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 200)
    return () => clearTimeout(timer)  
  }, [])

  const primary   = theme === 'pink' ? '#E91E8C' : '#2563EB'
  const sectionBg = isDark ? '#0F172A' : theme === 'pink' ? '#FFF0F7' : '#F8FAFC'
  const textColor = isDark ? '#E2E8F0' : theme === 'pink' ? '#1A0A0E' : '#1E293B'
  const trackBg   = isDark ? '#1E293B' : theme === 'pink' ? '#FCE4EC' : '#E2E8F0'

  return (
    <section style={{ backgroundColor: sectionBg, padding: '5rem 1.5rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 className="animate-fade-in-up" style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, color: textColor, marginBottom: '0.5rem' }}>
          My Skills
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: primary, borderRadius: '2px', marginBottom: '2.5rem' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {skillsData.map((skill, i) => (
          
            <div
              key={skill.name}
              className="skill-row animate-fade-in-up"
              style={{ animationDelay: i * 0.15 + 's' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 700, color: textColor, fontSize: '1rem' }}>{skill.name}</span>
                <span style={{ fontWeight: 700, color: skill.color, fontSize: '1rem' }}>{skill.pct}%</span>
              </div>

            
              <div style={{ height: '10px', backgroundColor: trackBg, borderRadius: '99px', overflow: 'hidden' }}>
                <div
                  className="progress-fill"
                  style={{
                    '--bar-width': skill.pct + '%',
                    height: '100%',
                    borderRadius: '99px',
                    background: 'linear-gradient(90deg, ' + skill.color + '99, ' + skill.color + ')',
                    width: animate ? skill.pct + '%' : '0%',
                    animationDelay: i * 0.18 + 's',
                  }}
                />
              </div>

              
              <div className="skill-fact">
                <p style={{ fontSize: '0.82rem', color: primary, fontStyle: 'italic', paddingTop: '0.4rem' }}>
                  💡 {skill.fact}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p style={{ color: isDark ? '#475569' : '#CBD5E1', fontSize: '0.8rem', marginTop: '2rem', textAlign: 'center', fontStyle: 'italic' }}>
          Hover over any skill to see a fun fact!
        </p>
      </div>
    </section>
  )
}