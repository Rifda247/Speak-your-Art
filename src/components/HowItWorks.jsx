import { useEffect, useRef } from 'react'
import { useInView } from '../hooks/useReveal.js'

const STEPS = [
  {
    title: 'Get Informed',
    text: 'Explore the competition details and familiarise yourself with the requirements.',
  },
  {
    title: 'Prepare Your Submission',
    text: 'Develop your original spoken-word poetry piece according to the official guidelines.',
  },
  {
    title: 'Submit Your Entry',
    text: 'Complete the submission process using the official submission instructions.',
  },
  {
    title: 'Evaluation and Selection',
    text: 'Entries will be reviewed and evaluated based on the established judging criteria.',
  },
  {
    title: 'The Big Reveal',
    text: 'Successful participants and subsequent competition activities will be announced through official communication channels.',
  },
]

function Step({ n, title, text }) {
  const [ref, isIn] = useInView({ threshold: 0.4, rootMargin: '0px 0px -15% 0px' })
  return (
    <li ref={ref} className={`step ${isIn ? 'is-in' : ''}`}>
      <span className="step__node" aria-hidden="true" />
      <span className="step__num" aria-hidden="true">
        {String(n).padStart(2, '0')}
      </span>
      <div className="step__body">
        <h3 className="step__title">
          <span className="visually-hidden">Step {n}: </span>
          {title}
        </h3>
        <p>{text}</p>
      </div>
    </li>
  )
}

export default function HowItWorks() {
  const listRef = useRef(null)

  // The ember line fills as the reader moves down the timeline.
  useEffect(() => {
    const list = listRef.current
    if (!list) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const update = () => {
      raf = 0
      const rect = list.getBoundingClientRect()
      const vh = window.innerHeight
      const total = rect.height
      const progress = Math.min(1, Math.max(0, (vh * 0.62 - rect.top) / total))
      list.style.setProperty('--progress', reduce ? '1' : progress.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="how-it-works" className="how" aria-labelledby="how-title">
      <div className="how__grid">
        <div className="how__head">
          <h2 id="how-title" className="section-title">
            HOW IT WORKS.
          </h2>
          <p className="section-sub">Your Journey Starts With Your Words.</p>
        </div>

        <ol className="timeline" ref={listRef}>
          {STEPS.map((s, i) => (
            <Step key={s.title} n={i + 1} {...s} />
          ))}
        </ol>
      </div>
    </section>
  )
}
