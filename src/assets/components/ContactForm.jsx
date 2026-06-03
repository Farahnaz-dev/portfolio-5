import { useState, useEffect } from 'react'

const STORAGE_KEY = 'portfolio-contact-form'

export default function ContactForm({ isDark }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [emailError, setEmailError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      setForm(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
  }, [form])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (
        form.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ) {
        setEmailError('Please enter a valid email.')
      } else {
        setEmailError('')
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [form.email])

  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = e => {
    e.preventDefault()

    const newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required'
    }

    if (emailError) {
      newErrors.email = emailError
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    setSuccess(true)

    localStorage.removeItem(STORAGE_KEY)

    setForm({
      name: '',
      email: '',
      message: ''
    })

    setTimeout(() => {
      setSuccess(false)
    }, 3000)
  }

  return (
    <section
      id="contact"
      style={{
        padding: '5rem 1.5rem'
      }}
    >
      <div
        style={{
          maxWidth: '700px',
          margin: '0 auto'
        }}
      >
        <h2
          style={{
            marginBottom: '20px'
          }}
        >
          Contact Me
        </h2>

        {localStorage.getItem(STORAGE_KEY) &&
          (form.name || form.email || form.message) && (
            <p
              style={{
                color: '#F97316',
                marginBottom: '15px'
              }}
            >
              You have unsent message data saved!
            </p>
          )}

        {success && (
          <div
            style={{
              background: '#22C55E',
              color: 'white',
              padding: '12px',
              borderRadius: '10px',
              marginBottom: '20px'
            }}
          >
             Message sent successfully!
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px'
          }}
        >
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            style={{
              padding: '14px',
              borderRadius: '10px',
              border: '1px solid #CBD5E1'
            }}
          />

          {errors.name && (
            <small style={{ color: 'red' }}>
              {errors.name}
            </small>
          )}

          <input
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            style={{
              padding: '14px',
              borderRadius: '10px',
              border: '1px solid #CBD5E1'
            }}
          />

          {(errors.email || emailError) && (
            <small style={{ color: 'red' }}>
              {errors.email || emailError}
            </small>
          )}

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            style={{
              padding: '14px',
              borderRadius: '10px',
              border: '1px solid #CBD5E1',
              resize: 'none'
            }}
          />

          {errors.message && (
            <small style={{ color: 'red' }}>
              {errors.message}
            </small>
          )}

          <button
            type="submit"
            style={{
              background: '#2563EB',
              color: 'white',
              border: 'none',
              padding: '14px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Send Message
          </button>
        </form>

        <div
          style={{
            marginTop: '40px',
            padding: '20px',
            borderRadius: '12px',
            background: isDark ? '#1E293B' : '#F8FAFC'
          }}
        >
          <h3> Live Preview</h3>

          <p>
            <strong>Name:</strong> {form.name || 'Your name'}
          </p>

          <p>
            <strong>Email:</strong> {form.email || 'your@email.com'}
          </p>

          <p>
            <strong>Message:</strong> {form.message || 'Your message will appear here...'}
          </p>
        </div>
      </div>
    </section>
  )
}