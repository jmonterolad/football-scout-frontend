import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard       from './pages/Dashboard'
import Players         from './pages/Players'
import PlayerDetail    from './pages/PlayerDetail'
import Recommendations from './pages/Recommendations'
import Compare         from './pages/Compare'
import LeagueOverview  from './pages/LeagueOverview'

function WelcomePopup({ onClose }: { onClose: () => void }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
    }}>
      <div style={{
        background: '#0d1829', border: '1px solid #1a2e4a',
        borderRadius: 16, padding: '32px 36px',
        maxWidth: 480, width: '100%',
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
      }}>
        {/* Icon */}
        <div style={{ fontSize: 40, marginBottom: 16, textAlign: 'center' }}>⚽</div>

        {/* Title */}
        <h2 style={{
          fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '1.6rem',
          textAlign: 'center', marginBottom: 8, color: '#e2eaf5',
        }}>
          Welcome to Football Scout Analytics
        </h2>

        {/* Subtitle */}
        <p style={{
          color: '#5a7a9a', fontSize: '0.875rem',
          textAlign: 'center', marginBottom: 24, lineHeight: 1.6,
        }}>
          Real player data from 5 major European leagues — Premier League, Bundesliga, La Liga, Serie A & Ligue 1.
        </p>

        {/* Warning box */}
        <div style={{
          background: '#ff6b3510', border: '1px solid #ff6b3530',
          borderRadius: 10, padding: '14px 16px', marginBottom: 24,
          display: 'flex', gap: 12, alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: 18, flexShrink: 0 }}>⏳</span>
          <div>
            <div style={{
              fontFamily: 'Rajdhani', fontWeight: 700,
              color: '#ff6b35', fontSize: '0.95rem', marginBottom: 4,
            }}>
              First load may take ~50 seconds
            </div>
            <div style={{ fontSize: '0.8rem', color: '#5a7a9a', lineHeight: 1.5 }}>
              The backend runs on Render's free tier and sleeps after inactivity.
              Once awake, all subsequent requests are instant.
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12, marginBottom: 28,
        }}>
          {[
            { value: '4,000+', label: 'Players' },
            { value: '5',      label: 'Leagues'  },
            { value: '1,900+', label: 'Scored'   },
          ].map(({ value, label }) => (
            <div key={label} style={{
              background: '#060d1a', borderRadius: 8,
              padding: '12px 8px', textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'DM Mono', fontSize: '1.3rem',
                color: '#00e5a0', fontWeight: 500,
              }}>{value}</div>
              <div style={{ fontSize: '0.7rem', color: '#5a7a9a', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          className="btn-accent"
          onClick={onClose}
          style={{ width: '100%', padding: '12px', fontSize: '1rem' }}
        >
          Got it — Let's Scout! 🚀
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen]       = useState(false)
  const [showPopup, setShowPopup]     = useState(false)

  useEffect(() => {
    // Solo mostrar una vez por sesión
    const seen = sessionStorage.getItem('scout_welcome_seen')
    if (!seen) setShowPopup(true)
  }, [])

  const closePopup = () => {
    sessionStorage.setItem('scout_welcome_seen', '1')
    setShowPopup(false)
  }

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>

        {/* Welcome popup */}
        {showPopup && <WelcomePopup onClose={closePopup} />}

        {/* Overlay menú mobile */}
        {menuOpen && (
          <div
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.6)',
              zIndex: 99,
            }}
          />
        )}

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="hamburger-btn"
          aria-label="Toggle menu"
        >
          <span style={{
            display: 'block', width: 18, height: 2,
            background: '#e2eaf5', borderRadius: 2,
            transition: 'all 0.2s',
            transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
          }} />
          <span style={{
            display: 'block', width: 18, height: 2,
            background: menuOpen ? 'transparent' : '#e2eaf5',
            borderRadius: 2, transition: 'all 0.2s'
          }} />
          <span style={{
            display: 'block', width: 18, height: 2,
            background: '#e2eaf5', borderRadius: 2,
            transition: 'all 0.2s',
            transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none'
          }} />
        </button>

        {/* Sidebar */}
        <Navbar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* Main */}
        <main className="main-content" style={{ marginLeft: 220, flex: 1, minHeight: '100vh' }}>
          <Routes>
            <Route path="/"                element={<Dashboard />} />
            <Route path="/players"         element={<Players />} />
            <Route path="/players/:id"     element={<PlayerDetail />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/compare"         element={<Compare />} />
            <Route path="/leagues"         element={<LeagueOverview />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}