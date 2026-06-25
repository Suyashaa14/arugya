import './App.css'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Flower2,
  Headphones,
  Leaf,
  Mountain,
  Orbit,
  Rocket,
  ShieldCheck,
  Smartphone,
  Star,
  SunMedium,
  Users,
  Zap,
} from 'lucide-react'

type Feature = {
  title: string
  description: string
  icon: ReactNode
}

type Testimonial = {
  quote: string
  author: string
  role: string
}

const brands = [
  {
    name: ['TRANQUIL', 'WELLNESS'],
    icon: <Flower2 size={18} strokeWidth={1.7} />,
  },
  {
    name: ['SERENE', 'RETREAT'],
    icon: <LotusMark />,
  },
  {
    name: ['HIMALAYAN', 'WELLNESS'],
    icon: <Mountain size={18} strokeWidth={1.7} />,
  },
  {
    name: ['THE WELLNESS', 'STUDIO'],
    icon: <SunMedium size={18} strokeWidth={1.7} />,
  },
  {
    name: ['AYURVEDA', 'HAVEN'],
    icon: <Leaf size={18} strokeWidth={1.7} />,
  },
  {
    name: ['BLISS', 'WELLNESS'],
    icon: <Orbit size={18} strokeWidth={1.7} />,
  },
]

const features: Feature[] = [
  {
    title: 'Bookings',
    description: 'Smart scheduling that fills your calendar.',
    icon: (
      <FeatureArt tone="purple" badge="$" badgeTone="gold">
        <CalendarDays className="landing-feature-glyph landing-feature-glyph--purple" />
      </FeatureArt>
    ),
  },
  {
    title: 'Clients',
    description: 'Keep every client relationship personal.',
    icon: (
      <FeatureArt tone="coral" badge="❤" badgeTone="coral">
        <Users className="landing-feature-glyph landing-feature-glyph--coral" />
      </FeatureArt>
    ),
  },
  {
    title: 'Billing',
    description: 'Fast billing, secure payments, clear reports.',
    icon: (
      <FeatureArt tone="green" badge="$" badgeTone="gold">
        <ClipboardList className="landing-feature-glyph landing-feature-glyph--green" />
      </FeatureArt>
    ),
  },
  {
    title: 'Staff',
    description: 'Empower your team. Track what matters.',
    icon: (
      <FeatureArt tone="blue" badge="★" badgeTone="gold">
        <Users className="landing-feature-glyph landing-feature-glyph--blue" />
      </FeatureArt>
    ),
  },
]

const testimonials: Testimonial[] = [
  {
    quote:
      'Arugya has simplified our day-to-day so much. Bookings are up, no-shows are down, and our team is happier.',
    author: 'Anita Shrestha',
    role: 'Founder, Tranquil Wellness',
  },
  {
    quote:
      'The system is so intuitive. We save up to 2 hours every day with the reports and billing.',
    author: 'Bikram Thapa',
    role: 'Owner, Himalayan Wellness',
  },
  {
    quote:
      "Reports and insights help us make better decisions. It's like having a co-pilot for our business.",
    author: 'Sabina Karki',
    role: 'Director, Serene Retreat',
  },
]

const navItems = [
  { label: 'Product', dropdown: true },
  { label: 'Pricing', dropdown: false },
  { label: 'Resources', dropdown: true },
  { label: 'About', dropdown: false },
]

function App() {
  return (
    <div className="landing-shell">
      <section className="landing-hero">
        <div className="landing-hero-glow landing-hero-glow--top" />
        <div className="landing-hero-glow landing-hero-glow--bottom" />
        <div className="landing-container">
          <header className="landing-header">
            <div className="landing-brand">
              <img className="landing-brand-logo" src="/logo-white.png" alt="Arugya logo" />
              <div className="landing-brand-copy">
                <div className="landing-brand-name">arugya</div>
                <div className="landing-brand-tag">Modern Wellness</div>
              </div>
            </div>

            <nav className="landing-nav" aria-label="Primary">
              {navItems.map((item) => (
                <a key={item.label} className="landing-nav-link" href="#0">
                  {item.label}
                  {item.dropdown ? <ChevronDown size={14} /> : null}
                </a>
              ))}
            </nav>

            <div className="landing-header-actions">
              <a className="landing-login" href="#0">
                Log In
              </a>
              <a className="landing-button landing-button--primary" href="#0">
                Get Free Setup
              </a>
            </div>
          </header>

          <div className="landing-hero-grid">
            <div className="landing-hero-copy">
              <h1>
                Wellness,
                <span> beautifully run.</span>
              </h1>
              <p className="landing-hero-lead">
                Bookings, clients, billing, and staff - in one calm system for modern
                wellness businesses.
              </p>
              <p className="landing-hero-subcopy">Designed to make every day simpler.</p>

              <div className="landing-rating">
                <div className="landing-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <span>Rated 4.9/5 by wellness business owners</span>
              </div>

              <div className="landing-cta-row">
                <a className="landing-button landing-button--primary landing-button--large" href="#0">
                  Get Free Setup
                </a>
                <a className="landing-button landing-button--ghost landing-button--large" href="#0">
                  Book a Demo
                </a>
              </div>

              <div className="landing-proof-row">
                <div className="landing-proof-item">
                  <Headphones size={18} />
                  <span>Free setup support</span>
                </div>
                <div className="landing-proof-item">
                  <Smartphone size={18} />
                  <span>Free tablet with 1-year plan</span>
                </div>
                <div className="landing-proof-item">
                  <ShieldCheck size={18} />
                  <span>Made for wellness owners</span>
                </div>
              </div>
            </div>

            <div className="landing-hero-visual" aria-hidden="true">
              <img className="landing-hero-image" src="/heroimage.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <main className="landing-main">
        <section className="landing-trust">
          <div className="landing-container">
            <p className="landing-section-kicker">Trusted by modern wellness businesses</p>
            <div className="landing-brand-row">
              {brands.map((brand) => (
                <div key={brand.name.join('-')} className="landing-brand-chip">
                  {brand.icon}
                  <span>
                    <strong>{brand.name[0]}</strong>
                    <small>{brand.name[1]}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-features">
          <div className="landing-container">
            <h2>Everything you need. Nothing you don&apos;t.</h2>
            <div className="landing-feature-grid">
              {features.map((feature) => (
                <article key={feature.title} className="landing-feature-card">
                  <div className="landing-feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#0">
                    Learn more
                    <ChevronRight size={16} />
                  </a>
                </article>
              ))}
            </div>

            <div className="landing-pass-banner">
              <div className="landing-pass-card">
                <div className="landing-pass-card-chip" />
                <div className="landing-pass-card-brand">arugya pass</div>
                <div className="landing-pass-card-number">1234 5678 9012 3456</div>
              </div>
              <div className="landing-pass-copy">
                <h3>Partner with Arugya Pass</h3>
                <p>Bring in members. Accept Arugya Pass.</p>
              </div>
              <a className="landing-button landing-button--primary" href="#0">
                Become a Pass Partner
              </a>
            </div>
          </div>
        </section>

        <section className="landing-operations">
          <div className="landing-container landing-operations-grid">
            <div className="landing-operations-board" aria-hidden="true">
              <div className="landing-board-header">
                <div className="landing-board-brand">arugya</div>
                <strong>Appointments</strong>
                <button type="button">+ New Appointment</button>
              </div>
              <div className="landing-board-table">
                <div className="landing-board-row landing-board-row--head">
                  <span>Time</span>
                  <span>Client</span>
                  <span>Service</span>
                  <span>Staff</span>
                </div>
                {[
                  ['10:00 AM', 'Anusha Shrestha', 'Deep Tissue Massage', 'Alex'],
                  ['11:30 AM', 'Rohan Karki', 'Aromatherapy', 'Sita'],
                  ['01:00 PM', 'Bina Tamang', 'Yoga Therapy', 'Maya'],
                  ['03:00 PM', 'Sita Gurung', 'Facial Therapy', 'Laxmi'],
                  ['04:30 PM', 'Bipin Shakya', 'Body Scrub', 'Kiran'],
                ].map(([time, client, service, staff]) => (
                  <div key={time} className="landing-board-row">
                    <span>{time}</span>
                    <strong>{client}</strong>
                    <span>{service}</span>
                    <span>{staff}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="landing-operations-copy">
              <h2>
                Made to calm
                <br />
                the front desk.
              </h2>
              <div className="landing-benefits">
                <div className="landing-benefit">
                  <div className="landing-benefit-icon landing-benefit-icon--purple">
                    <Bell size={20} />
                  </div>
                  <div>
                    <h3>Fewer no-shows</h3>
                    <p>Automated reminders and confirmations.</p>
                  </div>
                </div>
                <div className="landing-benefit">
                  <div className="landing-benefit-icon landing-benefit-icon--coral">
                    <ClipboardList size={20} />
                  </div>
                  <div>
                    <h3>Cleaner client records</h3>
                    <p>Complete history. Personal touch.</p>
                  </div>
                </div>
                <div className="landing-benefit">
                  <div className="landing-benefit-icon landing-benefit-icon--green">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h3>Faster daily operations</h3>
                    <p>Less admin. More time for clients.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-testimonials">
          <div className="landing-container">
            <h2>Loved by wellness business owners</h2>
            <div className="landing-testimonial-grid">
              {testimonials.map((testimonial) => (
                <article key={testimonial.author} className="landing-testimonial-card">
                  <div className="landing-quote-mark">“</div>
                  <p>{testimonial.quote}</p>
                  <div className="landing-testimonial-author">
                    <div className="landing-avatar" aria-hidden="true">
                      {testimonial.author
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <div>
                      <strong>{testimonial.author}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="landing-dots" aria-hidden="true">
              <span className="is-active" />
              <span />
              <span />
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container">
          <section className="landing-footer-cta">
            <div className="landing-footer-cta-copy">
              <div className="landing-footer-rocket">
                <Rocket size={28} />
              </div>
              <h2>
                The wellness market is moving.
                <span> Your business should too.</span>
              </h2>
            </div>
            <div className="landing-footer-cta-actions">
              <a className="landing-button landing-button--primary" href="#0">
                Get Free Setup
              </a>
              <a className="landing-button landing-button--ghost-dark" href="#0">
                Book a Demo
              </a>
            </div>
          </section>

          <div className="landing-footer-grid">
            <div className="landing-footer-brand">
              <div className="landing-brand">
                <img className="landing-brand-logo" src="/logo-white.png" alt="Arugya logo" />
              </div>
              <p>(c) 2025 Arugya. All rights reserved.</p>
            </div>

            <div className="landing-footer-links">
              <h3>Product</h3>
              <a href="#0">Overview</a>
              <a href="#0">Features</a>
              <a href="#0">Integrations</a>
              <a href="#0">What&apos;s New</a>
            </div>

            <div className="landing-footer-links">
              <h3>Resources</h3>
              <a href="#0">Help Center</a>
              <a href="#0">Guides</a>
              <a href="#0">Webinars</a>
              <a href="#0">Blog</a>
            </div>

            <div className="landing-footer-links">
              <h3>Company</h3>
              <a href="#0">About Us</a>
              <a href="#0">Careers</a>
              <a href="#0">Partner Program</a>
              <a href="#0">Contact Us</a>
            </div>

            <div className="landing-footer-newsletter">
              <h3>Stay in the loop</h3>
              <p>Get product updates and wellness insights straight to your inbox.</p>
              <form className="landing-newsletter-form">
                <input type="email" placeholder="Enter your email" aria-label="Email address" />
                <button type="submit" aria-label="Submit">
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function LotusMark() {
  return (
    <span className="landing-lotus-mark" aria-hidden="true">
      <span className="landing-lotus-petal landing-lotus-petal--left" />
      <span className="landing-lotus-petal landing-lotus-petal--center" />
      <span className="landing-lotus-petal landing-lotus-petal--right" />
      <span className="landing-lotus-base" />
    </span>
  )
}

function FeatureArt({
  children,
  tone,
  badge,
  badgeTone,
}: {
  children: ReactNode
  tone: 'purple' | 'coral' | 'green' | 'blue'
  badge: string
  badgeTone: 'gold' | 'coral'
}) {
  return (
    <span className={`landing-feature-art landing-feature-art--${tone}`} aria-hidden="true">
      <span className="landing-feature-art-main">{children}</span>
      <span className={`landing-feature-art-badge landing-feature-art-badge--${badgeTone}`}>
        {badge}
      </span>
    </span>
  )
}

export default App
