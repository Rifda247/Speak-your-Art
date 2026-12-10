import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
import { IMAGES } from '../config.js'

const PILLARS = [
  {
    title: 'Our Mission',
    text: 'To promote spoken-word poetry as a meaningful form of artistic expression, and to create opportunities for individuals to explore their creativity and share their stories.',
  },
  {
    title: 'Our Vision',
    text: 'A growing culture of artistic expression, where emerging voices are nurtured, originality is celebrated and people from different backgrounds connect through words.',
  },
  {
    title: 'What We Believe',
    text: 'Words can challenge perspectives, inspire conversations, preserve experiences and connect people. Every voice deserves the chance to be heard.',
  },
]

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__grid">
        <Reveal as="figure" className="about__media">
          <div className="about__arch">
            <Photo
              src={IMAGES.about}
              alt="Close portrait of a poet mid-performance, lit from the side"
              width="1000"
              height="1300"
              position="50% 25%"
            />
          </div>
        </Reveal>

        <div className="about__body">
          <h2 id="about-title" className="section-title">
            ABOUT SPEAK YOUR ART.
          </h2>
          <p className="section-sub">Giving Voices a Place to Be Heard.</p>

          <Reveal as="div" className="about__copy">
            <p className="about__lede">
              Speak Your Art is a creative initiative dedicated to promoting spoken-word poetry as
              a meaningful form of artistic expression.
            </p>
            <p>
              We exist to create opportunities for individuals to explore their creativity, share
              their stories and communicate ideas through spoken-word poetry.
            </p>
            <p>
              We recognise the power of words to challenge perspectives, inspire conversations,
              preserve experiences and connect people from different backgrounds.
            </p>
            <p>
              Through our poetry competition and future creative engagements, we aim to nurture
              emerging voices, celebrate originality and contribute to a growing culture of
              artistic expression.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="about__pillars">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} as="article" className="pillar" delay={i * 90}>
            <h3 className="pillar__title">{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
