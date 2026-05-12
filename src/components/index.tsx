// ── ScoreBar ──────────────────────────────────────────────────────────────────
export function ScoreBar({ label, value, color = '#00e5a0' }) {
  const pct = Math.min(100, Math.max(0, value || 0))
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: '0.75rem', color: '#5a7a9a', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.75rem', fontFamily: 'DM Mono', color }}>
          {pct.toFixed(1)}
        </span>
      </div>
      <div className="score-bar-track">
        <div className="score-bar-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}99)` }} />
      </div>
    </div>
  )
}

// ── Position Badge ─────────────────────────────────────────────────────────────
export function PosBadge({ position }) {
  const cls = `pos-badge pos-${position}`
  const labels = { attacker: 'ATK', midfielder: 'MID', defender: 'DEF', goalkeeper: 'GK' }
  return <span className={cls}>{labels[position] || position}</span>
}

// ── Score Ring ─────────────────────────────────────────────────────────────────
export function ScoreRing({ score, size = 64 }) {
  const r = (size / 2) - 6
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 70 ? '#00e5a0' : score >= 50 ? '#3b9eff' : '#ff6b35'

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1a2e4a" strokeWidth={5} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={5}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)' }}
      />
      <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
        style={{ transform: 'rotate(90deg)', transformOrigin: `${size/2}px ${size/2}px`,
          fontFamily: 'DM Mono', fontSize: size * 0.22, fill: color, fontWeight: 500 }}>
        {score?.toFixed(0)}
      </text>
    </svg>
  )
}

// ── PlayerCard ────────────────────────────────────────────────────────────────
import { useNavigate } from 'react-router-dom'

export function PlayerCard({ player }) {
  const navigate = useNavigate()
  const score = player.scouting_score

  return (
    <div className="card fade-up" onClick={() => navigate(`/players/${player.id}`)}
      style={{ padding: 16, cursor: 'pointer', display: 'flex', gap: 14, alignItems: 'center' }}>

      {/* Photo */}
      <div style={{ flexShrink: 0 }}>
        {player.photo_url
          ? <img src={player.photo_url} alt={player.name}
              style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover',
                border: '2px solid #1a2e4a' }}
              onError={e => { e.target.style.display='none' }} />
          : <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#1a2e4a',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize: 20 }}>
              👤
            </div>
        }
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '1rem',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {player.name}
          </span>
          <PosBadge position={player.position} />
        </div>
        <div style={{ fontSize: '0.75rem', color: '#5a7a9a' }}>
          {player.team?.name} · {player.nationality} · {player.age}y
        </div>
        {score && (
          <div style={{ marginTop: 6 }}>
            <ScoreBar label="" value={score.overall_score} />
          </div>
        )}
      </div>

      {/* Score */}
      {score && <ScoreRing score={score.overall_score} size={52} />}
    </div>
  )
}

// ── StatCard ──────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, icon, color = '#00e5a0' }) {
  return (
    <div className="card" style={{ padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: '#5a7a9a', fontWeight: 500,
            textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
            {label}
          </div>
          <div style={{ fontFamily: 'DM Mono', fontSize: '2rem', fontWeight: 500, color }}>
            {value}
          </div>
          {sub && <div style={{ fontSize: '0.75rem', color: '#2a4060', marginTop: 4 }}>{sub}</div>}
        </div>
        {icon && <span style={{ fontSize: 28, opacity: 0.6 }}>{icon}</span>}
      </div>
    </div>
  )
}

// ── TopPlayerCard ─────────────────────────────────────────────────────────────
export function TopPlayerCard({ player, rank }) {
  const navigate = useNavigate()
  const score = player.scouting_score

  return (
    <div className="card" onClick={() => navigate(`/players/${player.id}`)}
      style={{ padding: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ fontFamily: 'DM Mono', fontSize: '0.75rem', color: '#2a4060',
        width: 20, textAlign: 'center' }}>#{rank}</span>
      {player.photo_url
        ? <img src={player.photo_url} alt={player.name}
            style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: '1px solid #1a2e4a' }}
            onError={e => e.target.style.display='none'} />
        : <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#1a2e4a',
            display:'flex',alignItems:'center',justifyContent:'center' }}>👤</div>
      }
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '0.95rem',
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{player.name}</div>
        <div style={{ fontSize: '0.7rem', color: '#5a7a9a' }}>{player.team?.name}</div>
      </div>
      {score && <span className="score-badge">{score.overall_score?.toFixed(1)}</span>}
    </div>
  )
}