import Photo from './Photo.jsx'
import { IMAGES } from '../config.js'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__band" aria-hidden="true" />

      <figure className="hero__media">
        <Photo
          src={IMAGES.hero}
          alt="A spoken-word performer at a microphone under stage lighting"
          width="1200"
          height="1500"
          priority
          position="50% 30%"
        />
      </figure>

      <p className="hero__brand">Speak Your Art</p>

      <h1 id="hero-title" className="hero__title">
        <span className="visually-hidden">Speak Your Art. </span>
        <span className="hero__line" aria-hidden="true">
          <span>UNMUTE</span>
        </span>
        <span className="hero__line hero__line--italic" aria-hidden="true">
          <span>
            YOURSELF<i className="hero__dot">.</i>
          </span>
        </span>
        <span className="visually-hidden">Unmute yourself.</span>
      </h1>

      <div className="hero__copy">
        <p className="hero__lede">
          Some stories deserve to be heard. Some emotions deserve to be expressed. And some voices
          deserve a platform.
        </p>
        <p className="hero__text">
          Speak Your Art is a spoken-word poetry initiative created to celebrate creativity,
          encourage self-expression and provide a platform for individuals to communicate their
          thoughts, experiences and perspectives through the power of words.
        </p>
        <div className="hero__actions">
          <a className="btn btn--ember" href="#competition">
            Explore the Competition
          </a>
          <a className="btn btn--ink" href="#contact">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
