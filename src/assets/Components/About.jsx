import { useScrollReveal } from '../../hooks/useScrollReveal'

const stats = [
  { number: '2+', label: 'Projects Built' },
  { number: '6+', label: 'Technologies' },
  { number: '∞', label: 'Passion for Code' },
]

const About = () => {
  const [ref, isVisible] = useScrollReveal(0.1)

  return (
    <section id="about" className={`about ${isVisible ? 'section--visible' : ''}`} ref={ref}>
      <div className="about__container">
        <h2 className="about__title section-title scroll-reveal scroll-reveal--up">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="about__content">
          <div className="about__card glass-card scroll-reveal scroll-reveal--left" style={{ animationDelay: '0.2s' }}>
            <p>
              I am a Full Stack Web Developer with a strong passion for creating
              responsive and high-performance web applications. I enjoy working on
              both frontend and backend development, transforming ideas into
              practical digital solutions.
            </p>
            <p>
              I continuously improve my skills by learning new technologies and
              building personal projects. I work with{' '}
              <span className="highlight-text">React</span>,{' '}
              <span className="highlight-text">Next.js</span>,{' '}
              <span className="highlight-text">Node.js</span>,{' '}
              <span className="highlight-text">FastAPI</span>, and{' '}
              <span className="highlight-text">MongoDB</span> to create efficient
              and scalable solutions through clean, maintainable code.
            </p>
          </div>
          <div className="about__stats">
            {stats.map((stat, i) => (
              <div key={i} className="about__stat glass-card scroll-reveal scroll-reveal--flip" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
                <span className="about__stat-number gradient-text">{stat.number}</span>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
