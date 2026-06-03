import TechBadge from './TechBadge'

export default function ProjectCard({ project, isDark }) {
  return (
    <div
      style={{
        padding: 20,
        background: isDark ? '#1E293B' : '#fff',
        margin: 10,
        borderRadius: 10
      }}
    >
      <img
        src={project.image}
        alt={project.name}
        width="100%"
        style={{
          borderRadius: 10,
          marginBottom: 10
        }}
      />

      <h3>{project.name}</h3>
      <p>{project.description}</p>

      <div
        style={{
          display: 'flex',
          gap: 5,
          marginTop: 10
        }}
      >
        {project.tech.map(t => (
          <TechBadge key={t} tech={t} />
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          gap: 10,
          marginTop: 15
        }}
      >
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          style={{
            padding: '8px 12px',
            background: '#2563EB',
            color: '#fff',
            borderRadius: '8px'
          }}
        >
          GitHub
        </a>

        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          style={{
            padding: '8px 12px',
            background: '#10B981',
            color: '#fff',
            borderRadius: '8px'
          }}
        >
          Live Demo
        </a>
      </div>
    </div>
  )
}