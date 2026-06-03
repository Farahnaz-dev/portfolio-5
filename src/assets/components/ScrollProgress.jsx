import { useState, useEffect } from 'react'

export default function ScrollProgress({ theme }) {
  const [progress, setProgress] = useState(0)

  const primary = theme === 'pink' ? '#E91E8C' : '#2563EB'
  const cta     = theme === 'pink' ? '#9333EA' : '#F97316'

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)  // cleanup
  }, [])

  return (
    <div
      className="scroll-bar"
      style={{
        width: progress + '%',
        background: 'linear-gradient(90deg, ' + primary + ', ' + cta + ')',
      }}
    />
  )
}