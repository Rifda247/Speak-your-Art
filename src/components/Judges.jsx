import Reveal from './Reveal.jsx'
import { INSTAGRAM_URL, TIKTOK_URL } from '../config.js'

function Silhouette() {
  return (
    <svg className="silhouette" viewBox="0 0 200 260" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sil-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EBDD" stopOpacity="0.42" />
          <stop offset="1" stopColor="#D96A32" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="92" r="40" fill="url(#sil-fill)" />
      <path d="M18 260c0-62 38-98 82-98s82 36 82 98z" fill="url(#sil-fill)" />
    </svg>
  )
}

const SEATS = ['First seat', 'Second seat', 'Third seat']

export default function Judges() {
  return (
    <section id="judges" className="judges" aria-labelledby="judges-title">
      <div className="judges__spot" aria-hidden="true" />

      <div className="judges__head">
        <h2 id="judges-title" className="section-title">
          MEET THE JUDGES.
        </h2>
        <p className="section-sub">The Voices Behind the Verdict.</p>
        <Reveal as="div" className="judges__copy">
          <p className="judges__lede">Great art deserves thoughtful evaluation.</p>
          <p>
            For our inaugural edition, we are bringing together individuals with a passion for
            creativity, storytelling, literature and artistic expression.
          </p>
          <p>
            Our judges will play an important role in recognising originality, appreciating
            diverse perspectives and celebrating the creative voices participating in Speak Your
            Art.
          </p>
        </Reveal>
      </div>

      <ul className="judges__row">
        {SEATS.map((seat, i) => (
          <Reveal as="li" key={seat} className="judge" delay={i * 120}>
            <div className="judge__frame" role="img" aria-label={`${seat}: judge to be unveiled`}>
              <Silhouette />
            </div>
            <p className="judge__tag">TO BE UNVEILED</p>
          </Reveal>
        ))}
      </ul>

      <Reveal as="div" className="judges__teaser">
        <p className="judges__teaser-line">The panel is not here yet. Watch this space.</p>
        <p className="judges__teaser-links">
          Follow us on{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>{' '}
          and{' '}
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>{' '}
          for the reveal.
        </p>
      </Reveal>
    </section>
  )
}
