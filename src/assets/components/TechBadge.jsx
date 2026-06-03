export default function TechBadge({ tech }) {
  return (
    <span style={{
      padding: '4px 10px',
      background: '#2563EB',
      color: '#fff',
      borderRadius: 20,
      fontSize: 12
    }}>
      {tech}
    </span>
  )
}