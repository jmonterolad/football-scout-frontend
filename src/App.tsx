import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard       from './pages/Dashboard'
import Players         from './pages/Players'
import PlayerDetail    from './pages/PlayerDetail'
import Recommendations from './pages/Recommendations'
import Compare from './pages/Compare'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>

        {/* Overlay oscuro al abrir menú en mobile */}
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

        {/* Botón hamburguesa — solo visible en mobile via CSS */}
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
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}