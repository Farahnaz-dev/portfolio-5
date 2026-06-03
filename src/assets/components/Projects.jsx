import ProjectCard from './ProjectCard'

const projects = [
  {
    name: 'Invoice App',
    description: 'Freelancer invoice system.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTukxajWwpUNsouEbgS7uRq8aojVQG9T3vzpQ&s',
    tech: ['React', 'JavaScript'],
    github: 'https://github.com/Farahnaz-dev/Freelance-invoice-app',
    demo: 'https://farahnaz-dev.github.io/Freelance-invoice-app/'
  },
  {
    name: 'School Portal',
    description: 'School management system for students and teachers.',
    image: 'https://pbs.twimg.com/profile_images/1492073453939302420/Eq4gTpQ7_400x400.jpg',
    tech: ['HTML', 'CSS'],
    github: 'https://github.com/Farahnaz-dev/school-protal--3-',
    demo: 'https://farahnaz-dev.github.io/school-protal--3-/'
  }
]

export default function Projects({ isDark }) {
  return (
    <section
      id="projects"
      style={{
        padding: '5rem 1.5rem'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        <h2
          style={{
            marginBottom: '30px',
            textAlign: 'center'
          }}
        >
          My Projects
        </h2>

        <div
          className="projects-grid"
        >
          {projects.map(project => (
            <ProjectCard
              key={project.name}
              project={project}
              isDark={isDark}
            />
          ))}
        </div>
      </div>
    </section>
  )
}