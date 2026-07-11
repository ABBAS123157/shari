import { useScrollReveal } from '../../hooks/useScrollReveal'
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaBootstrap, FaFigma } from 'react-icons/fa'
import { SiJavascript, SiExpress, SiMongodb, SiFastapi, SiTailwindcss } from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'

const skillCategories = [
  {
    title: 'Frontend', icon: '🎨',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 /> }, { name: 'CSS3', icon: <FaCss3Alt /> },
      { name: 'JavaScript', icon: <SiJavascript /> }, { name: 'React', icon: <FaReact /> },
      { name: 'Bootstrap', icon: <FaBootstrap /> }, { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
    ],
  },
  {
    title: 'Backend', icon: '⚙️',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs /> }, { name: 'Express.js', icon: <SiExpress /> },
      { name: 'FastAPI', icon: <SiFastapi /> }, { name: 'REST API', icon: <TbApi /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
    ],
  },
  {
    title: 'Tools', icon: '🛠️',
    skills: [
      { name: 'Git', icon: <FaGitAlt /> }, { name: 'GitHub', icon: <FaGithub /> },
      { name: 'VS Code', icon: <VscCode /> }, { name: 'Figma', icon: <FaFigma /> },
    ],
  },
]

const Skills = () => {
  const [ref, isVisible] = useScrollReveal(0.1)

  return (
    <section id="skills" className={`skills ${isVisible ? 'section--visible' : ''}`} ref={ref}>
      <div className="skills__container">
        <h2 className="skills__title section-title scroll-reveal scroll-reveal--up">
          My <span className="gradient-text">Skills</span>
        </h2>
        <div className="skills__grid">
          {skillCategories.map((category, i) => (
            <div key={i} className="skills__category glass-card scroll-reveal scroll-reveal--flip" style={{ animationDelay: `${0.2 + i * 0.2}s` }}>
              <div className="skills__category-header">
                <span className="skills__category-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              <div className="skills__badges">
                {category.skills.map((skill, j) => (
                  <div key={j} className="skills__badge scroll-reveal scroll-reveal--pop" style={{ animationDelay: `${0.5 + i * 0.2 + j * 0.06}s` }}>
                    <span className="skills__badge-icon">{skill.icon}</span>
                    <span className="skills__badge-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
