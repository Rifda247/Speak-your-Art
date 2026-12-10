import { useInView } from '../hooks/useReveal.js'

/** Wraps children in an element that gently reveals when scrolled into view. */
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, isIn] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${isIn ? 'is-in' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
