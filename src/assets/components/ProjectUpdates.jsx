import { useEffect, useState } from 'react'
import { Zap } from 'lucide-react'

const UPDATES = [
  'Deployed new version 🚀',
  'Fixed mobile bug 📱',
  'Added dark mode 🌙',
  'Working on new feature ⚡',
  'Improved UI ✨'
]

export default function ProjectUpdates({ isDark }) {
  const [index, setIndex] = useState(0)

  const bg = isDark ? '#0F172A' : '#F8FAFC'
  const card = isDark ? '#1E293B' : '#fff'

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(prev => (prev + 1) % UPDATES.length)
    }, 3000)

    return () => clearInterval(id)
  }, [])

  return (
    <section style={{ padding: 40, background: bg }}>
      <h2 style={{ display: 'flex', gap: 8 }}>
        <Zap /> Live Updates
      </h2>

      <div style={{
        marginTop: 20,
        padding: 20,
        background: card,
        borderRadius: 12,
        fontSize: 18
      }}>
        {UPDATES[index]}
      </div>

      <p style={{ fontSize: 12, opacity: 0.6 }}>
        auto-updating every 3s
      </p>
    </section>
  )
}