import { useState, useEffect, useRef } from 'react'
import profileImg from '../img.jpeg'

const roles = [
  'Full Stack Developer',
  'React Specialist',
  'Backend Engineer',
  'UI/UX Enthusiast',
]

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // Trigger entrance animation after mount
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2200)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.substring(0, displayText.length - 1))
        }, 40)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  // Generate randomized particles
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 25 + 12,
    delay: Math.random() * 15,
    drift: Math.random() * 80 - 40,
  }))

  const scrollToSection = (e, selector) => {
    e.preventDefault()
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero__particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="hero__particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--drift': `${p.drift}px`,
            }}
          />
        ))}
      </div>

      <div className="hero__bg-glow" />

      <div className={`hero__content ${loaded ? 'hero--loaded' : ''}`}>
        <div className="hero__text">
          <p className="hero__greeting anim-fade-up" style={{ animationDelay: '0.2s' }}>Hello, I'm</p>
          <h1 className="hero__name anim-fade-up-3d" style={{ animationDelay: '0.5s' }}>Abbas Sharif</h1>
          <div className="hero__role anim-fade-up" style={{ animationDelay: '0.8s' }}>
            <span className="hero__role-static">I'm a </span>
            <span className="hero__role-dynamic">{displayText}</span>
            <span className="hero__cursor">|</span>
          </div>
          <p className="hero__description anim-fade-up" style={{ animationDelay: '1s' }}>
            Passionate about building modern, responsive, and high-performance web
            applications with React, Next.js, Node.js, FastAPI, and MongoDB. I
            transform ideas into elegant digital experiences through clean,
            maintainable code.
          </p>
          <div className="hero__buttons anim-fade-up" style={{ animationDelay: '1.2s' }}>
            <a href="#projects" className="hero__cta hero__cta--primary" onClick={(e) => scrollToSection(e, '#projects')} id="cta-projects">
              View My Work
              <span className="hero__cta-glow" />
            </a>
            <a href="#contact" className="hero__cta hero__cta--secondary" onClick={(e) => scrollToSection(e, '#contact')} id="cta-contact">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero__image-wrapper anim-scale-in" style={{ animationDelay: '0.6s' }}>
          <div className="hero__image-orbital" />
          <div className="hero__image-orbital hero__image-orbital--reverse" />
          <div className="hero__image-glow" />
          <img src={profileImg} alt="Abbas Sharif — Full Stack Developer" className="hero__image" />
        </div>
      </div>

      <div className={`hero__scroll-indicator anim-fade-up ${loaded ? '' : ''}`} style={{ animationDelay: '1.5s' }}>
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <p>Scroll Down</p>
      </div>
    </section>
  )
}

export default Hero
