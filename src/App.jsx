import { useState } from 'react'
import { ArrowUpRight, Award, Crown, X } from 'lucide-react'
import './App.css'

const NAV_LINKS = ['Projects', 'Studio', 'Offerings', 'Inquire']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <section className="hero">
      <video
        className="hero-video"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero-overlay" />

      <nav className="navbar">
        <div className="brand font-podium">VANGUARD</div>

        <div className="nav-links font-inter">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="nav-link">
              {link.toUpperCase()}
            </a>
          ))}
        </div>

        <a href="#" className="nav-cta font-inter">
          GET IN TOUCH
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="hamburger"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <div />
          <div />
          <div />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <div className="brand font-podium">VANGUARD</div>
          <button
            type="button"
            className="close-btn"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={28} color="#fff" />
          </button>
        </div>

        <div className="mobile-menu-links">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href="#"
              className="mobile-link font-podium"
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}

          <a
            href="#"
            className="mobile-cta font-inter"
            style={{
              transitionDelay: `${NAV_LINKS.length * 80 + 100}ms`,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
            }}
            onClick={() => setMenuOpen(false)}
          >
            GET IN TOUCH
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="hero-content">
        <div className="tagline font-inter">
          <Crown size={16} />
          <span>World-Class Digital Collective</span>
        </div>

        <h1 className="heading font-podium">
          <span>Design.</span>
          <span>Disrupt.</span>
          <span>Conquer.</span>
        </h1>

        <p className="subtext font-inter">
          We build fierce brand identities
          <br />
          that don't just turn heads — <strong>they lead.</strong>
        </p>

        <div className="cta-row">
          <button type="button" className="cta-btn font-inter">
            SEE OUR WORK
            <ArrowUpRight size={18} className="cta-arrow" />
          </button>

          <div className="cta-badge font-inter">
            <Award size={28} />
            <div className="cta-badge-text">
              <span>Top-Rated</span>
              <span>Brand Studio</span>
            </div>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat">
            <span className="stat-value font-inter">250+</span>
            <span className="stat-label font-inter">Brands Transformed</span>
          </div>
          <div className="stat">
            <span className="stat-value font-inter">95%</span>
            <span className="stat-label font-inter">Client Retention</span>
          </div>
          <div className="stat">
            <span className="stat-value font-inter">10+</span>
            <span className="stat-label font-inter">Years in the Game</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
