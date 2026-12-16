
import { useMemo, useState } from 'react'
import './App.css'

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    qualification: 'MD, DM Cardiology',
    experience: '12 years experience',
    rating: '4.9',
    fee: '₹800',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500',
    available: 'Today'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Neurology',
    qualification: 'MD, Neurology',
    experience: '10 years experience',
    rating: '4.8',
    fee: '₹700',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500',
    available: 'Today'
  },
  {
    id: 3,
    name: 'Dr. Emily Williams',
    specialty: 'Dermatology',
    qualification: 'MD, Dermatology',
    experience: '8 years experience',
    rating: '4.9',
    fee: '₹600',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500',
    available: 'Tomorrow'
  }
]

const specialties = [
  { name: 'Cardiology', icon: '❤️', description: 'Heart specialists' },
  { name: 'Neurology', icon: '🧠', description: 'Brain specialists' },
  { name: 'Dermatology', icon: '✨', description: 'Skin specialists' },
  { name: 'Pediatrics', icon: '🧸', description: 'Child specialists' },
  { name: 'Orthopedics', icon: '🦴', description: 'Bone specialists' },
  { name: 'General Physician', icon: '🩺', description: 'General healthcare' }
]

function App() {
  const [search, setSearch] = useState('')
  const [activeSpecialty, setActiveSpecialty] = useState('All')
  const [bookingDoctor, setBookingDoctor] = useState(null)
  const [bookingDone, setBookingDone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase())

      const matchesSpecialty =
        activeSpecialty === 'All' ||
        doctor.specialty === activeSpecialty

      return matchesSearch && matchesSpecialty
    })
  }, [search, activeSpecialty])

  function openBooking(doctor) {
    setBookingDoctor(doctor)
    setBookingDone(false)
  }

  function handleBooking(event) {
    event.preventDefault()
    setBookingDone(true)
  }

  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">✚</span>
          <span>Medi<span>Care</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#specialties" onClick={() => setMenuOpen(false)}>Specialties</a>
          <a href="#doctors" onClick={() => setMenuOpen(false)}>Find Doctors</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it Works</a>
        </nav>

        <div className="nav-actions">
          <a href="#doctors" className="login-link">Sign in</a>
          <a href="#doctors" className="primary-button">Book Appointment</a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              YOUR HEALTH, OUR PRIORITY
            </div>

            <h1>
              Better health starts with
              <span> better care.</span>
            </h1>

            <p className="hero-description">
              Connect with trusted doctors, book appointments easily,
              and manage your healthcare journey — all in one place.
            </p>

            <div className="hero-buttons">
              <a href="#doctors" className="primary-button large-button">
                Find a Doctor <span>→</span>
              </a>
              <a href="#how-it-works" className="secondary-button">
                How it works
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-avatars">
                <span>👩🏻</span>
                <span>👨🏻</span>
                <span>👩🏽</span>
              </div>
              <div>
                <strong>Trusted healthcare</strong>
                <p>Care designed around you</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
                alt="Doctor consulting a patient"
              />
              <div className="image-overlay">
                <span className="overlay-icon">✚</span>
                <div>
                  <strong>Healthcare made simple</strong>
                  <p>Professional care, whenever you need it.</p>
                </div>
              </div>
            </div>

            <div className="floating-card appointment-float">
              <span className="float-icon">📅</span>
              <div>
                <strong>Easy Appointments</strong>
                <p>Book in a few clicks</p>
              </div>
            </div>

            <div className="floating-card care-float">
              <span className="float-icon green">✓</span>
              <div>
                <strong>Patient First</strong>
                <p>Your care matters</p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-section">
          <div className="stat">
            <strong>50+</strong>
            <span>Expert Doctors</span>
          </div>
          <div className="stat">
            <strong>15+</strong>
            <span>Specialties</span>
          </div>
          <div className="stat">
            <strong>24/7</strong>
            <span>Online Access</span>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <span>Patient Focused</span>
          </div>
        </section>

        {/* Specialties */}
        <section className="section specialties-section" id="specialties">
          <div className="section-heading">
            <div>
              <span className="section-label">OUR SERVICES</span>
              <h2>Find care by specialty</h2>
              <p>Choose the right medical specialist for your needs.</p>
            </div>
            <a href="#doctors" className="text-link">Explore doctors →</a>
          </div>

          <div className="specialty-grid">
            {specialties.map((specialty) => (
              <button
                className={
                  activeSpecialty === specialty.name
                    ? 'specialty-card selected'
                    : 'specialty-card'
                }
                key={specialty.name}
                onClick={() => {
                  setActiveSpecialty(
                    activeSpecialty === specialty.name
                      ? 'All'
                      : specialty.name
                  )
                  document.getElementById('doctors')?.scrollIntoView({
                    behavior: 'smooth'
                  })
                }}
              >
                <span className="specialty-icon">{specialty.icon}</span>
                <strong>{specialty.name}</strong>
                <span>{specialty.description}</span>
                <span className="specialty-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        {/* Doctors */}
        <section className="section doctors-section" id="doctors">
          <div className="section-heading">
            <div>
              <span className="section-label">MEET OUR EXPERTS</span>
              <h2>Our top doctors</h2>
              <p>Discover experienced professionals ready to care for you.</p>
            </div>
            <span className="doctor-count">
              {filteredDoctors.length} doctors shown
            </span>
          </div>

          <div className="doctor-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button onClick={() => {
              setSearch('')
              setActiveSpecialty('All')
            }}>
              Clear filters
            </button>
          </div>

          <div className="filter-row">
            {['All', 'Cardiology', 'Neurology', 'Dermatology'].map((item) => (
              <button
                key={item}
                onClick={() => setActiveSpecialty(item)}
                className={activeSpecialty === item ? 'filter-chip active' : 'filter-chip'}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="doctor-grid">
            {filteredDoctors.map((doctor) => (
              <article className="doctor-card" key={doctor.id}>
                <div className="doctor-image">
                  <img src={doctor.image} alt={doctor.name} />
                  <span className="availability">{doctor.available}</span>
                </div>

                <div className="doctor-info">
                  <div className="doctor-rating">★ {doctor.rating}</div>
                  <h3>{doctor.name}</h3>
                  <p className="doctor-specialty">{doctor.specialty}</p>
                  <p className="doctor-qualification">{doctor.qualification}</p>
                  <div className="doctor-details">
                    <span>◷ {doctor.experience}</span>
                    <strong>{doctor.fee}</strong>
                  </div>
                  <button
                    className="book-doctor-button"
                    onClick={() => openBooking(doctor)}
                  >
                    Book Appointment <span>→</span>
                  </button>
                </div>
              </article>
            ))}

            {filteredDoctors.length === 0 && (
              <div className="no-results">
                <span>🔍</span>
                <h3>No doctors found</h3>
                <p>Try another name or specialty.</p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setSearch('')
                    setActiveSpecialty('All')
                  }}
                >
                  Show all doctors
                </button>
              </div>
            )}
          </div>
        </section>

        {/* How it works */}
        <section className="section how-section" id="how-it-works">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-label">SIMPLE AND CONVENIENT</span>
              <h2>Your care in three simple steps</h2>
              <p>Getting the medical support you need has never been easier.</p>
            </div>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon">🔎</div>
              <h3>Find your doctor</h3>
              <p>Search doctors by name, specialty and availability.</p>
            </div>
            <div className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon">📅</div>
              <h3>Book an appointment</h3>
              <p>Choose a convenient date and time for your visit.</p>
            </div>
            <div className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon">💚</div>
              <h3>Receive patient care</h3>
              <p>Stay connected with your care journey and follow-ups.</p>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="cta-section">
          <div>
            <span className="section-label">START YOUR HEALTH JOURNEY</span>
            <h2>Your health deserves attention.</h2>
            <p>Take the first step towards convenient, accessible healthcare.</p>
          </div>
          <a href="#doctors" className="cta-button">Find your doctor →</a>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <a href="#home" className="brand">
            <span className="brand-icon">✚</span>
            <span>Medi<span>Care</span></span>
          </a>
          <p>Smarter healthcare. Better connections. Healthier lives.</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 MediCare. All rights reserved.</span>
          <span>Designed for better patient care.</span>
        </div>
      </footer>

      {/* Appointment booking modal */}
      {bookingDoctor && (
        <div
          className="modal-backdrop"
          onClick={() => setBookingDoctor(null)}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setBookingDoctor(null)}
              aria-label="Close booking form"
            >
              ×
            </button>

            {bookingDone ? (
              <div className="booking-success">
                <div className="success-icon">✓</div>
                <h2>Appointment request received!</h2>
                <p>
                  Your demo booking request with {bookingDoctor.name} has
                  been recorded on this screen.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setBookingDoctor(null)}
                >
                  Done
                </button>
                <small>This is a demonstration. No real appointment has been made.</small>
              </div>
            ) : (
              <>
                <span className="section-label">BOOK YOUR VISIT</span>
                <h2 id="booking-title">Schedule an appointment</h2>
                <p className="modal-subtitle">
                  Booking with <strong>{bookingDoctor.name}</strong>
                </p>

                <form className="booking-form" onSubmit={handleBooking}>
                  <label>
                    Patient name
                    <input type="text" placeholder="Enter your full name" required />
                  </label>

                  <label>
                    Email address
                    <input type="email" placeholder="Enter your email" required />
                  </label>

                  <label>
                    Appointment date
                    <input type="date" min={new Date().toISOString().split('T')[0]} required />
                  </label>

                  <label>
                    Preferred time
                    <select required defaultValue="">
                      <option value="" disabled>Select a time</option>
                      <option>09:00 AM</option>
                      <option>10:00 AM</option>
                      <option>11:00 AM</option>
                      <option>02:00 PM</option>
                      <option>03:00 PM</option>
                      <option>04:00 PM</option>
                    </select>
                  </label>

                  <button type="submit" className="primary-button submit-booking">
                    Confirm Demo Booking
                  </button>
                </form>
                <small className="demo-note">
                  Demo only — no real patient data is stored or sent.
                </small>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App

