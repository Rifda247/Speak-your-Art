import logo from '../assets/logo.png'
import { NAV_LINKS } from './Navbar.jsx'
import { INSTAGRAM_URL, TIKTOK_URL } from '../config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <a href="#home" aria-label="Speak Your Art, back to top">
            <img src={logo} alt="Speak Your Art" width="900" height="422" loading="lazy" />
          </a>
          <p className="footer__tag">Unmute Yourself.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__social">
          <p className="footer__heading">Follow</p>
          <ul>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer__legal">
        &copy; {new Date().getFullYear()} Speak Your Art. All rights reserved.
      </p>
    </footer>
  )
}
