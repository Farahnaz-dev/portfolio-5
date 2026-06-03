import { useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'

export default function Navbar({ isDark, toggleTheme }) {
  const [open, setOpen] = useState(false)

  const bg = isDark ? '#0F172A' : '#fff'
  const text = isDark ? '#E2E8F0' : '#1E293B'
  const border = isDark ? '#1E293B' : '#E5E7EB'

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: bg,
      borderBottom: '1px solid ' + border,
      padding: '12px 20px'
    }}>

    
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>

        <div style={{ fontWeight: 800, fontSize: 18 }}>
          Farahnaz
        </div>

      
        <div className="desktop" style={{ display: 'flex', gap: 20 }}>
          {links.map(l => (
            <a
              key={l.name}
              href={l.href}
              style={{ color: text, textDecoration: 'none' }}
            >
              {l.name}
            </a>
          ))}
        </div>

        
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: '1px solid ' + border,
              padding: '6px 10px',
              borderRadius: 8,
              color: text,
              cursor: 'pointer'
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            style={{
              background: 'none',
              border: 'none',
              color: text,
              cursor: 'pointer'
            }}
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>
      </div>

    
      {open && (
        <div style={{
          marginTop: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>
          {links.map(l => (
            <a
              key={l.name}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ color: text, textDecoration: 'none' }}
            >
              {l.name}
            </a>
          ))}
        </div>
      )}

      
      <style>{`
        @media (max-width: 768px) {
          .desktop {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  )
}