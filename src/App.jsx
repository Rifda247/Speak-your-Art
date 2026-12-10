import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Competition from './components/Competition.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Judges from './components/Judges.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Competition />
        <HowItWorks />
        <Judges />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
