import { useEffect, useState } from 'react'

import Navbar from './assets/components/Navbar'
import Header from './assets/components/Header'
import Profile from './assets/components/Profile'
import About from './assets/components/About'
import Projects from './assets/components/Projects'
import Skills from './assets/components/Skills'
import FeedbackWall from './assets/components/FeedbackWall'
import ProjectUpdates from './assets/components/ProjectUpdates'
import ContactForm from './assets/components/ContactForm'
import Footer from './assets/components/Footer'
import ScrollProgress from './assets/components/ScrollProgress'

const WELCOME_MESSAGE = "Welcome to my developer portfolio!"

export default function App() {

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  const toggleTheme = () => setIsDark(prev => !prev)

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <div style={{
      background: isDark ? '#0F172A' : '#F8FAFC',
      color: isDark ? '#E2E8F0' : '#1E293B',
      minHeight: '100vh'
    }}>

      <ScrollProgress />

      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <Header message={WELCOME_MESSAGE} isDark={isDark} />

      <Profile
        name="Farahnaz Farzami"
        title="Frontend Developer"
        bio="I build clean modern web apps."
        photo="https://github.com/Farahnaz-dev.png"
        isDark={isDark}
      />

      <About isDark={isDark} />
      <Skills isDark={isDark} />
      <Projects isDark={isDark} />
      <FeedbackWall isDark={isDark} />
      <ProjectUpdates isDark={isDark} />
      <ContactForm isDark={isDark} />
      <Footer isDark={isDark} />

    </div>
  )
}
