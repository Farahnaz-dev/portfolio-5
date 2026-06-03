import { useState } from 'react'
import { ChevronDown, ChevronUp, Music, BookOpen, Code, Heart } from 'lucide-react'

const hobbies = [
  { label: 'Coding',            icon: Code,     color: '#2563EB' },
  { label: 'Singing',           icon: Music,    color: '#F97316' },
  { label: 'Reading Novels',    icon: BookOpen, color: '#10B981' },
  { label: 'Learning New Tech', icon: Heart,    color: '#EC4899' },
]

const goals = [
  'Build meaningful, accessible web applications',
  'Contribute to open-source projects',
  'Land my first frontend developer role',
]


export default function About({ isDark }) {
  
  const [showMore, setShowMore] = useState(false)

  const sectionBg   = isDark ? '#1E293B' : '#FFFFFF'
  const textColor   = isDark ? '#E2E8F0' : '#1E293B'
  const mutedColor  = isDark ? '#94A3B8' : '#64748B'
  const borderColor = isDark ? '#334155' : '#E2E8F0'
  const cardBg      = isDark ? 'rgba(37,99,235,0.1)' : 'rgba(37,99,235,0.04)'

  return (
    <section style={{ backgroundColor: sectionBg, padding: '5rem 1.5rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        <h2 className="animate-fade-in-up" style={{ fontFamily:'Caveat, cursive', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, color:textColor, marginBottom:'0.5rem' }}>
          About Me
        </h2>
        <div style={{ width:'60px', height:'4px', backgroundColor:'#F97316', borderRadius:'2px', marginBottom:'2rem' }} />

        <p className="animate-fade-in-up delay-100" style={{ color:mutedColor, fontSize:'1.05rem', lineHeight:1.8, marginBottom:'1.5rem' }}>
          Hi! I am Farahnaz, a passionate frontend developer. I love
          creating beautiful, functional web experiences. My journey in coding
          started with curiosity.
        </p>

        
        <div className="animate-fade-in-up delay-200">
          <h3 style={{ fontFamily:'Caveat, cursive', fontSize:'1.6rem', fontWeight:700, color:textColor, marginBottom:'1rem' }}>
            My Hobbies
          </h3>
          <ul style={{ listStyle:'none', display:'flex', flexWrap:'wrap', gap:'0.75rem', marginBottom:'2rem' }}>
            {hobbies.map(hobby => {
              const Icon = hobby.icon
              return (
                <li
                  key={hobby.label}
                  style={{
                    display:'flex', alignItems:'center', gap:'0.5rem',
                    backgroundColor:cardBg, border:'1px solid ' + borderColor,
                    borderRadius:'12px', padding:'0.6rem 1rem',
                    fontWeight:600, fontSize:'0.95rem', color:textColor,
                    transition:'transform 0.2s', cursor:'default',
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <Icon size={16} color={hobby.color} />
                  {hobby.label}
                </li>
              )
            })}
          </ul>
        </div>

        
        <div className="animate-fade-in-up delay-300">
          <button
            onClick={() => setShowMore(prev => !prev)}
            style={{
              display:'flex', alignItems:'center', gap:'0.5rem',
              background:'none', border:'2px solid #2563EB', borderRadius:'10px',
              padding:'0.6rem 1.25rem', color:'#2563EB',
              fontWeight:700, fontSize:'0.9rem', cursor:'pointer',
              transition:'all 0.2s', marginBottom:'1.5rem',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor='#2563EB'; e.currentTarget.style.color='#fff' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor='transparent'; e.currentTarget.style.color='#2563EB' }}
          >
            {showMore ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {showMore ? 'Show Less' : 'Show More'}
          </button>

        
          {showMore && (
            <div className="animate-fade-in">
              <h3 style={{ fontFamily:'Caveat, cursive', fontSize:'1.6rem', fontWeight:700, color:textColor, marginBottom:'1rem' }}>
                My Goals
              </h3>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {goals.map((goal, index) => (
                  <li key={index} style={{ display:'flex', alignItems:'flex-start', gap:'0.75rem', fontSize:'1rem', color:mutedColor, lineHeight:1.6 }}>
                    <span style={{ width:'8px', height:'8px', borderRadius:'50%', backgroundColor:'#2563EB', flexShrink:0, marginTop:'8px' }} />
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}