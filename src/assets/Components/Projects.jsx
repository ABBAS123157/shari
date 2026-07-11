import { useState } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'Amazon Clone',
    description: 'A fully responsive Amazon-like e-commerce application built with React. Features product listings, shopping cart functionality, and a modern UI that mirrors the real Amazon shopping experience across all devices.',
    tech: ['React', 'CSS', 'JavaScript', 'Responsive Design'],
    github: '#', live: '#',
  },
  {
    title: 'Twitter Clone',
    description: 'A responsive Twitter clone application providing a social media experience with tweet creation, user interactions, and a clean, modern interface built with a full MERN stack architecture.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    github: '#', live: '#',
  },
]

const Projects = () => {
  const [ref, isVisible] = useScrollReveal(0.1)
  const [tilt, setTilt] = useState({})

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const rotateX = (e.clientY - rect.top - rect.height / 2) / 10
    const rotateY = (rect.width / 2 - (e.clientX - rect.left)) / 10
    setTilt(prev => ({ ...prev, [index]: { rotateX, rotateY } }))
  }

  const handleMouseLeave = (index) => {
    setTilt(prev => ({ ...prev, [index]: { rotateX: 0, rotateY: 0 } }))
  }

  return (
    <section id="projects" className={`projects ${isVisible ? 'section--visible' : ''}`} ref={ref}>
      <div className="projects__container">
        <h2 className="projects__title section-title scroll-reveal scroll-reveal--up">
          My <span className="gradient-text">Projects</span>
        </h2>
        <p className="projects__subtitle scroll-reveal scroll-reveal--up" style={{ animationDelay: '0.15s' }}>
          Full-stack responsive applications built with modern technologies
        </p>
        <div className="projects__grid">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`projects__card glass-card scroll-reveal ${i % 2 === 0 ? 'scroll-reveal--left' : 'scroll-reveal--right'}`}
              style={{
                animationDelay: `${0.3 + i * 0.2}s`,
                transform: tilt[i] ? `perspective(1000px) rotateX(${tilt[i].rotateX}deg) rotateY(${tilt[i].rotateY}deg)` : undefined,
              }}
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
            >
              <div className="projects__card-header">
                <h3 className="gradient-text">{project.title}</h3>
              </div>
              <p className="projects__card-description">{project.description}</p>
              <div className="projects__card-tech">
                {project.tech.map((t, j) => (
                  <span key={j} className="projects__tech-tag">{t}</span>
                ))}
              </div>
              <div className="projects__card-links">
                <a href={project.github} className="projects__link projects__link--github" id={`project-github-${i}`}>
                  <FaGithub /> GitHub
                </a>
                <a href={project.live} className="projects__link projects__link--live" id={`project-live-${i}`}>
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
