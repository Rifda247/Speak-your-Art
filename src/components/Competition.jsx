import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
import { IMAGES, SUBMISSION_URL } from '../config.js'

const LOOKING_FOR = [
  'Originality',
  'Depth',
  'Creativity',
  'The courage to communicate ideas that matter',
]

const OVERVIEW = [
  ['Edition', 'Inaugural'],
  ['Status', 'Currently being prepared'],
  ['Dates and deadlines', 'To be announced'],
  ['Theme', 'To be announced'],
  ['Prizes', 'To be announced'],
  ['Eligibility', 'To be announced'],
]

export default function Competition() {
  const hasLink = Boolean(SUBMISSION_URL)

  return (
    <section id="competition" className="competition" aria-labelledby="competition-title">
      <div className="competition__head">
        <div>
          <h2 id="competition-title" className="section-title">
            THE COMPETITION.
          </h2>
          <p className="section-sub">One Platform. Different Voices. Limitless Stories.</p>
        </div>
        <Reveal as="div" className="competition__intro">
          <p>
            The Speak Your Art Spoken Word Poetry Competition is an opportunity for creative minds
            to express themselves through the art of spoken-word poetry.
          </p>
          <p>
            For our inaugural edition, we are bringing together individuals with different
            experiences, perspectives and creative expressions to share their voices through
            poetry.
          </p>
          <p>
            We welcome originality, depth, creativity and the courage to communicate ideas that
            matter.
          </p>
        </Reveal>
      </div>

      <div className="competition__stage">
        <Reveal as="figure" className="competition__media">
          <div className="competition__oval">
            <Photo
              src={IMAGES.competition}
              alt="Stage with a lone microphone stand waiting under a spotlight"
              width="1400"
              height="1000"
              position="60% 40%"
            />
          </div>
        </Reveal>

        <div className="competition__first">
          <h3 className="block-title">The First Edition</h3>
          <p className="competition__statement">
            Every movement has a first night. This is ours, and we are still setting the stage.
          </p>
          <p className="competition__note">
            Full details will be announced on our social media pages.
          </p>
        </div>
      </div>

      <div className="competition__details">
        <Reveal as="div" className="looking">
          <h3 className="block-title">What We Are Looking For</h3>
          <ul className="looking__list">
            {LOOKING_FOR.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="div" className="overview" delay={90}>
          <h3 className="block-title">Competition Overview</h3>
          <dl className="overview__list">
            {OVERVIEW.map(([term, value]) => (
              <div key={term} className="overview__row">
                <dt>{term}</dt>
                <dd className={value === 'To be announced' ? 'is-tba' : ''}>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal as="div" className="submission" delay={180}>
          <h3 className="block-title">Submission Information</h3>
          <p>
            Participants will receive the official submission format through our designated
            submission channel. Further details will be announced on our social media pages.
          </p>
          <a
            className="btn btn--ember"
            href={hasLink ? SUBMISSION_URL : '#contact'}
            {...(hasLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {hasLink ? 'Go to the Submission Page' : 'Ask About Submissions'}
          </a>
          {!hasLink && (
            <p className="submission__hint">The official submission links will be on our social media pages.</p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
