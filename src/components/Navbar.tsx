import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, Star, GitCompare, BarChart2 } from 'lucide-react'

const links = [
  { to: '/',                icon: LayoutDashboard, label: 'Dashboard'       },
  { to: '/players',         icon: Users,           label: 'Players'         },
  { to: '/leagues',         icon: BarChart2,        label: 'Leagues'         },
  { to: '/compare',         icon: GitCompare,      label: 'Compare'         },
  { to: '/recommendations', icon: Star,            label: 'Recommendations' },
]

interface NavbarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Navbar({ isOpen, onClose }: NavbarProps) {
  return (
    <nav
      className={`sidebar${isOpen ? ' sidebar-open' : ''}`}
      style={{
        background: '#0d1829',
        borderRight: '1px solid #1a2e4a',
        width: 220,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        position: 'fixed',
        top: 0, left: 0,
        zIndex: 100,
        transition: 'transform 0.3s ease',
      }}>

      {/* Logo */}
      <div style={{ padding: '0 20px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'linear-gradient(135deg, #00e5a0, #00b37a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, flexShrink: 0,
          }}>⚽</div>
          <div>
            <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.05em', color: '#e2eaf5' }}>
              SCOUT
            </div>
            <div style={{ fontSize: '0.65rem', color: '#00e5a0', letterSpacing: '0.15em', fontWeight: 600 }}>
              ANALYTICS
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 12px' }}>
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            onClick={onClose}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 8,
              textDecoration: 'none',
              fontFamily: 'Inter', fontWeight: 500, fontSize: '0.875rem',
              color: isActive ? '#00e5a0' : '#5a7a9a',
              background: isActive ? '#00e5a015' : 'transparent',
              borderLeft: isActive ? '2px solid #00e5a0' : '2px solid transparent',
              transition: 'all 0.15s',
            })}>
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 'auto', padding: '16px 20px', borderTop: '1px solid #1a2e4a' }}>
        <div style={{ fontSize: '0.7rem', color: '#00e5a0', fontFamily: 'DM Mono' }}>
          Season 2024/25
        </div>
        <div style={{ fontSize: '0.65rem', color: '#00e5a0', marginTop: 2 }}>
          Premier League · Bundesliga · LaLiga · Serie A · Ligue 1
        </div>
      </div>
    </nav>
  )
}