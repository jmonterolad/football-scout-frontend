import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard      from './pages/Dashboard'
import Players        from './pages/Players'
import PlayerDetail   from './pages/PlayerDetail'
import Recommendations from './pages/Recommendations'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>

        {/* Sidebar */}
        <Navbar />

        {/* Main content — offset by navbar width */}
        <main style={{ marginLeft: 220, flex: 1, minHeight: '100vh' }}>
          <Routes>
            <Route path="/"                element={<Dashboard />} />
            <Route path="/players"         element={<Players />} />
            <Route path="/players/:id"     element={<PlayerDetail />} />
            <Route path="/recommendations" element={<Recommendations />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}