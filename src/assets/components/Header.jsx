import { useState } from 'react'
import { Sparkles } from 'lucide-react'

const quotes = [
  "Code is like humor. When you have to explain it, it's bad.",
  "First, solve the problem. Then, write the code.",
  "It's not a bug — it's an undocumented feature.",
  "The best code is no code at all.",
  "Every expert was once a beginner.",
]

export default function Header({ message, isDark }) {
  const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)])

  const textColor  = isDark ? '#E2E8F0' : '#1E293B'
  const mutedColor = isDark ? '#94A3B8' : '#64748B'
  const quoteBg    = isDark ? 'rgba(37,99,235,0.15)' : 'rgba(37,99,235,0.07)'

  return (
    <section style={{
      background: isDark
        ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)'
        : 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #F8FAFC 100%)',
      padding: '6rem 1.5rem 5rem', textAlign: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
  
      <div style={{ position:'absolute', top:'-60px', right:'-60px', width:'250px', height:'250px', borderRadius:'50%', background:'rgba(37,99,235,0.06)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-80px', left:'-40px', width:'200px', height:'200px', borderRadius:'50%', background:'rgba(249,115,22,0.05)', pointerEvents:'none' }} />

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

    
        <p className="animate-fade-in" style={{
          color: '#2563EB', fontWeight: 700, fontSize: '1rem',
          letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem',
        }}>
          {message}
        </p>

        
        <h1 className="animate-fade-in-up delay-100" style={{
          fontFamily: 'Caveat, cursive',
          fontSize: 'clamp(3rem, 8vw, 5.5rem)',
          fontWeight: 700, color: textColor, marginBottom: '0.5rem', lineHeight: 1.1,
        }}>
          Farahnaz Farzami
        </h1>

        
        <h2 className="animate-fade-in-up delay-200" style={{
          fontFamily: 'Caveat, cursive',
          fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
          fontWeight: 500, color: '#2563EB', marginBottom: '2rem',
        }}>
          Aspiring Frontend Developer
        </h2>

        
        {quote && (
          <div className="animate-fade-in-up delay-300" style={{
            display: 'inline-flex', alignItems: 'flex-start', gap: '0.6rem',
            backgroundColor: quoteBg, border: '1px solid rgba(37,99,235,0.2)',
            borderRadius: '12px', padding: '0.85rem 1.25rem',
            maxWidth: '600px', textAlign: 'left',
          }}>
            <Sparkles size={18} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ fontSize: '0.95rem', color: mutedColor, fontStyle: 'italic', lineHeight: 1.5 }}>
              "{quote}"
            </p>
          </div>
        )}

        
        <div className="animate-fade-in-up delay-400" style={{
          display: 'flex', gap: '1rem', justifyContent: 'center',
          flexWrap: 'wrap', marginTop: '2.5rem',
        }}>
          <a href="#projects" style={{ backgroundColor:'#2563EB', color:'#fff', padding:'0.75rem 2rem', borderRadius:'10px', fontWeight:700, fontSize:'0.95rem', cursor:'pointer', transition:'all 0.2s', display:'inline-block' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor='#1D4ED8'; e.currentTarget.style.transform='translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor='#2563EB'; e.currentTarget.style.transform='translateY(0)' }}
          >
            View My Projects
          </a>
          <a href="#contact" style={{ backgroundColor:'transparent', color:'#2563EB', padding:'0.75rem 2rem', borderRadius:'10px', fontWeight:700, fontSize:'0.95rem', border:'2px solid #2563EB', cursor:'pointer', transition:'all 0.2s', display:'inline-block' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor='#2563EB'; e.currentTarget.style.color='#fff'; e.currentTarget.style.transform='translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor='transparent'; e.currentTarget.style.color='#2563EB'; e.currentTarget.style.transform='translateY(0)' }}
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}