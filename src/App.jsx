import Navbar from './assets/Components/Navbar'
import Hero from './assets/Components/Hero'
import About from './assets/Components/About'
import Skills from './assets/Components/Skills'
import Projects from './assets/Components/Projects'
import Contact from './assets/Components/Contact'
import Footer from './assets/Components/Footer'

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
