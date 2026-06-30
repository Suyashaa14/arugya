import './App.css'
import {
  AtSign,
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  Headphones,
  Play,
  Rocket,
  Smartphone,
  Star,
  UserRound,
  UserRoundCheck,
  Zap,
} from 'lucide-react'

const features = [
  {
    title: 'Bookings',
    description: 'Smart scheduling that fills your calendar.',
    image: '/feature-bookings.png',
  },
  {
    title: 'Clients',
    description: 'Keep every client relationship personal.',
    image: '/feature-clients.png',
  },
  {
    title: 'Billing',
    description: 'Fast billing, secure payments, clear reports.',
    image: '/feature-billing.png',
  },
  {
    title: 'Staff',
    description: 'Empower your team. Track what matters.',
    image: '/feature-staff.png',
  },
]

const testimonials = [
  {
    quote:
      'Arugya has simplified our day-to-day so much. Bookings are up, no-shows are down, and our team is happier.',
    author: 'Anita Shrestha',
    role: 'Founder, Tranquil Wellness',
    avatar: '/avatar-anita.png',
  },
  {
    quote:
      'The system is so intuitive. We save up to 2 hours every day with the reports and billing.',
    author: 'Bikram Thapa',
    role: 'Owner, Himalayan Wellness',
    avatar: '/avatar-bikram.png',
  },
  {
    quote:
      "Reports and insights help us make better decisions. It's like having a co-pilot for our business.",
    author: 'Sabina Karki',
    role: 'Director, Serene Retreat',
    avatar: '/avatar-sabina.png',
  },
]

function App() {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />

        <div className="page-container">
          <header className="topbar">
            <a className="brand-link" href="#top" aria-label="Arugya home">
              <img src="/logo-light.png" alt="Arugya Modern Wellness" />
            </a>

            <nav className="desktop-nav" aria-label="Primary navigation">
              <a href="#features">
                Product <ChevronDown size={12} strokeWidth={2} />
              </a>
              <a href="#pricing">Pricing</a>
              <a href="#resources">
                Resources <ChevronDown size={12} strokeWidth={2} />
              </a>
              <a href="#about">About</a>
            </nav>

            <div className="topbar-actions">
              <a className="login-link" href="#login">
                Log In
              </a>
              <a className="button button-primary button-header" href="#setup">
                Get Free Setup
              </a>
            </div>
          </header>

          <div className="hero-layout" id="top">
            <div className="hero-content">
              <h1>
                Wellness,
                <span> beautifully run.</span>
              </h1>

              <p className="hero-lead">
                Bookings, clients, billing, and staff — in one calm system for modern wellness
                businesses.
              </p>
              <p className="hero-note">Designed to make every day simpler.</p>

              <div className="rating-row">
                <div className="stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={17} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <span>Rated 4.9/5 by wellness business owners</span>
              </div>

              <div className="hero-buttons">
                <a className="button button-primary button-large" href="#setup">
                  Get Free Setup
                </a>
                <a className="button button-outline-light button-large" href="#demo">
                  Book a Demo
                </a>
              </div>

              <div className="hero-proof">
                <div>
                  <Headphones size={19} strokeWidth={1.8} />
                  <span>Free setup support</span>
                </div>
                <div>
                  <Smartphone size={19} strokeWidth={1.8} />
                  <span>Free tablet with<br />1-year plan</span>
                </div>
                <div>
                  <UserRound size={19} strokeWidth={1.8} />
                  <span>Made for<br />wellness owners</span>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <img src="/heroimage.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="trust-section">
          <div className="page-container trust-inner">
            <p>Trusted by modern wellness businesses</p>
            <img src="/trusted-brands.png" alt="Trusted wellness business logos" />
          </div>
        </section>

        <section className="feature-section" id="features">
          <div className="page-container">
            <h2 className="section-title">Everything you need. Nothing you don’t.</h2>

            <div className="feature-grid">
              {features.map((feature) => (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-image-wrap">
                    <img src={feature.image} alt="" />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#learn">
                    Learn more <ChevronRight size={15} strokeWidth={2.2} />
                  </a>
                </article>
              ))}
            </div>

            <div className="pass-banner">
              <div className="pass-card" aria-hidden="true">
                <span className="pass-logo">arugya<br /><strong>pass</strong></span>
                <span className="pass-chip" />
                <small>1234 5678 9012 3456</small>
              </div>

              <div className="pass-copy">
                <h3>Partner with Arugya Pass</h3>
                <p>Bring in members. Accept Arugya Pass.</p>
              </div>

              <a className="button button-primary pass-button" href="#partner">
                Become a Pass Partner <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="operations-section">
          <div className="page-container operations-layout">
            <div className="operations-image">
              <img src="/operations-board.png" alt="Arugya appointments dashboard" />
            </div>

            <div className="operations-copy">
              <h2>Made to calm<br />the front desk.</h2>

              <div className="benefit-list">
                <div className="benefit-item">
                  <span className="benefit-icon benefit-purple">
                    <Bell size={19} fill="currentColor" strokeWidth={1.4} />
                  </span>
                  <div>
                    <h3>Fewer no-shows</h3>
                    <p>Automated reminders and confirmations.</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <span className="benefit-icon benefit-coral">
                    <UserRoundCheck size={19} fill="currentColor" strokeWidth={1.4} />
                  </span>
                  <div>
                    <h3>Cleaner client records</h3>
                    <p>Complete history. Personal touch.</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <span className="benefit-icon benefit-green">
                    <Zap size={19} fill="currentColor" strokeWidth={1.4} />
                  </span>
                  <div>
                    <h3>Faster daily operations</h3>
                    <p>Less admin. More time for clients.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonial-section">
          <div className="page-container">
            <h2 className="testimonial-heading">Loved by wellness business owners</h2>

            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <article className="testimonial-card" key={testimonial.author}>
                  <span className="quote-mark">“</span>
                  <p>{testimonial.quote}</p>

                  <div className="testimonial-person">
                    <img src={testimonial.avatar} alt="" />
                    <div>
                      <strong>{testimonial.author}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="slider-dots" aria-hidden="true">
              <span className="active" />
              <span />
              <span />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-container">
          <section className="footer-cta">
              <div className="footer-cta-copy">
              <span className="rocket-icon"><Rocket size={22} strokeWidth={2.25} /></span>
              <h2>The wellness market is moving.<br />Your business should too.</h2>
            </div>

            <div className="footer-cta-actions">
              <a className="button button-primary" href="#setup">Get Free Setup</a>
              <a className="button button-outline-light" href="#demo">Book a Demo</a>
            </div>
          </section>

          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/logo-dark.png" alt="Arugya Modern Wellness" />
              <p>© 2025 Arugya. All rights reserved.</p>
            </div>

            <div className="footer-column">
              <h3>Product</h3>
              <a href="#overview">Overview</a>
              <a href="#features">Features</a>
              <a href="#integrations">Integrations</a>
              <a href="#new">What’s New</a>
            </div>

            <div className="footer-column">
              <h3>Resources</h3>
              <a href="#help">Help Center</a>
              <a href="#guides">Guides</a>
              <a href="#webinars">Webinars</a>
              <a href="#blog">Blog</a>
            </div>

            <div className="footer-column">
              <h3>Company</h3>
              <a href="#about">About Us</a>
              <a href="#careers">Careers</a>
              <a href="#partner">Partner Program</a>
              <a href="#contact">Contact Us</a>
            </div>

            <div className="footer-newsletter">
              <h3>Stay in the loop</h3>
              <p>Get product updates and wellness insights straight to your inbox.</p>
              <form onSubmit={(event) => event.preventDefault()}>
                <input type="email" aria-label="Email address" placeholder="Enter your email" />
                <button type="submit" aria-label="Join newsletter">
                  <ArrowRight size={16} />
                </button>
              </form>

              <div className="socials">
                <a href="#instagram" aria-label="Instagram"><AtSign size={14} /></a>
                <a href="#facebook" aria-label="Facebook"><Zap size={14} /></a>
                <a href="#linkedin" aria-label="LinkedIn"><BriefcaseBusiness size={14} /></a>
                <a href="#youtube" aria-label="YouTube"><Play size={14} /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
