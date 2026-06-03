export default function Footer({ isDark }) {
  return (
    <footer
      style={{
        padding: 40,
        textAlign: 'center',
        background: isDark ? '#0F172A' : '#1E293B',
        color: '#fff'
      }}
    >
      <h2>Let's Connect</h2>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 20,
          marginTop: 20
        }}
      >
        <a
          href="https://github.com/Farahnaz-dev"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'white', fontSize: 28 }}
        >
          <i className="fab fa-github"></i>
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'white', fontSize: 28 }}
        >
          <i className="fab fa-linkedin"></i>
        </a>

        <a
          href="mailto:your@email.com"
          style={{ color: 'white', fontSize: 28 }}
        >
          <i className="fas fa-envelope"></i>
        </a>
      </div>

      <p style={{ marginTop: 20 }}>
        © {new Date().getFullYear()} Farahnaz
      </p>
    </footer>
  )
}
