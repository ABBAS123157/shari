import { useScrollReveal } from '../../hooks/useScrollReveal'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

const Contact = () => {
  const [ref, isVisible] = useScrollReveal(0.1)

  return (
    <section id="contact" className={`contact ${isVisible ? 'section--visible' : ''}`} ref={ref}>
      <div className="contact__container">
        <h2 className="contact__title section-title scroll-reveal scroll-reveal--up">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="contact__subtitle scroll-reveal scroll-reveal--up" style={{ animationDelay: '0.15s' }}>
          Have a project in mind? Let's build something amazing together.
        </p>
        <div className="contact__content">
          <div className="contact__form-wrapper glass-card scroll-reveal scroll-reveal--up" style={{ animationDelay: '0.3s' }}>
            <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
              <div className="contact__field">
                <input type="text" placeholder="Your Name" required id="contact-name" />
                <div className="contact__field-glow" />
              </div>
              <div className="contact__field">
                <input type="email" placeholder="Your Email" required id="contact-email" />
                <div className="contact__field-glow" />
              </div>
              <div className="contact__field">
                <textarea placeholder="Your Message" rows="5" required id="contact-message" />
                <div className="contact__field-glow" />
              </div>
              <button type="submit" className="contact__submit" id="contact-submit">
                Send Message
                <span className="contact__submit-glow" />
              </button>
            </form>
          </div>
          <div className="contact__socials">
            {[
              { href: 'https://ABBAS13157//github.com', icon: <FaGithub className="contact__social-icon" />, label: 'GitHub', id: 'social-github' },
              { href: 'https://linkedin.com', icon: <FaLinkedin className="contact__social-icon" />, label: 'LinkedIn', id: 'social-linkedin' },
              { href: 'mailto:contact@example.com', icon: <MdEmail className="contact__social-icon" />, label: 'Email', id: 'social-email' },
            ].map((link, i) => (
              <a key={i} href={link.href} target={link.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="contact__social-link glass-card scroll-reveal scroll-reveal--right" style={{ animationDelay: `${0.4 + i * 0.15}s` }} id={link.id}>
                {link.icon}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
