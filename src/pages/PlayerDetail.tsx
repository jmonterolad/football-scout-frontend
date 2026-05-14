import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPlayer, getPlayerRadar } from '../api/client'
import { ScoreBar, ScoreRing, PosBadge } from '../components'
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip
} from 'recharts'
import { ArrowLeft, Ruler, Weight } from 'lucide-react'

export default function PlayerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [player, setPlayer] = useState<any>(null)
  const [radar, setRadar] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getPlayer(id), getPlayerRadar(id).catch(() => null)])
      .then(([p, r]) => { setPlayer(p); setRadar(r) })
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div style={{ color: '#5a7a9a', fontFamily: 'DM Mono' }}>Loading player...</div>
    </div>
  )
  if (!player) return (
    <div style={{ padding: 40, color: '#ff6b35' }}>Player not found.</div>
  )

  const score = player.scouting_score
  const stats = player.stats?.[0]
  const radarData = radar
    ? Object.entries(radar.metrics).map(([k, v]) => ({ metric: k, value: v }))
    : []

  return (
    <div className="page-content" style={{ padding: '32px 40px', maxWidth: 1000 }}>

      {/* Back */}
      <button onClick={() => navigate(-1)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24,
          background: 'transparent', border: 'none', color: '#5a7a9a', cursor: 'pointer',
          fontFamily: 'Inter', fontSize: '0.875rem'
        }}>
        <ArrowLeft size={14} /> Back
      </button>

      {/* Profile header */}
      <div className="card" style={{ padding: 28, marginBottom: 20, display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
        {player.photo_url && (
          <img src={player.photo_url} alt={player.name}
            style={{
              width: 90, height: 90, borderRadius: '50%', objectFit: 'cover',
              border: '3px solid #1a2e4a', flexShrink: 0
            }}
            onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
        )}
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6, flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>{player.name}</h1>
            <PosBadge position={player.position} />
          </div>
          <div style={{ display: 'flex', gap: 16, color: '#5a7a9a', fontSize: '0.875rem', flexWrap: 'wrap' }}>
            <span>🏟️ {player.team?.name}</span>
            <span>🌍 {player.nationality}</span>
            <span>📅 {player.age} years</span>
            {player.height && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Ruler size={14} /> {player.height}
              </span>
            )}
            {player.weight && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Weight size={14} /> {player.weight}
              </span>
            )}
          </div>
        </div>
        {score && <ScoreRing score={score.overall_score} size={80} />}
      </div>

      {/* Scores + Radar */}
      <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>

        {score && (
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>Scout Scores</h3>
            <ScoreBar label="Overall" value={score.overall_score} color="#00e5a0" />
            {score.attack_score != null && <ScoreBar label="Attack" value={score.attack_score} color="#ff6b35" />}
            {score.defense_score != null && <ScoreBar label="Defense" value={score.defense_score} color="#a855f7" />}
            {score.passing_score != null && <ScoreBar label="Passing" value={score.passing_score} color="#3b9eff" />}
            {score.physical_score != null && <ScoreBar label="Physical" value={score.physical_score} color="#eab308" />}
            {score.consistency_score != null && <ScoreBar label="Consistency" value={score.consistency_score} color="#00e5a0" />}

            {score.position_rank && (
              <div style={{
                marginTop: 16, padding: '10px 14px', background: '#00e5a008',
                border: '1px solid #00e5a020', borderRadius: 8, textAlign: 'center'
              }}>
                <span style={{ fontFamily: 'DM Mono', fontSize: '0.8rem', color: '#5a7a9a' }}>Ranked </span>
                <span style={{ fontFamily: 'DM Mono', fontSize: '1.1rem', color: '#00e5a0', fontWeight: 500 }}>
                  #{score.position_rank}
                </span>
                <span style={{ fontFamily: 'DM Mono', fontSize: '0.8rem', color: '#5a7a9a' }}>
                  {' '}of {score.total_players_in_position} {player.position}s
                </span>
              </div>
            )}
          </div>
        )}

        {radarData.length > 0 && (
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 8 }}>Radar Profile</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1a2e4a" />
                <PolarAngleAxis dataKey="metric"
                  tick={{ fontFamily: 'Inter', fontSize: 11, fill: '#5a7a9a' }} />
                <Radar dataKey="value" stroke="#00e5a0" fill="#00e5a0" fillOpacity={0.15}
                  strokeWidth={2} dot={{ fill: '#00e5a0', r: 3 }} />
                <Tooltip
                  contentStyle={{
                    background: '#0d1829', border: '1px solid #1a2e4a',
                    borderRadius: 8, fontFamily: 'DM Mono', fontSize: 12
                  }}
                  labelStyle={{ color: '#e2eaf5' }}
                  itemStyle={{ color: '#00e5a0' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Season Stats */}
      {stats && (
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>
            Season {stats.season} Stats
          </h3>
          <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { label: 'Games', value: stats.games_played },
              { label: 'Minutes', value: stats.minutes_played?.toLocaleString() },
              { label: 'Rating', value: stats.rating?.toFixed(1) },
              { label: 'Goals', value: stats.goals },
              { label: 'Assists', value: stats.assists },
              { label: 'Key Passes', value: stats.key_passes },
              { label: 'xG', value: stats.xg?.toFixed(2) },
              { label: 'xA', value: stats.xa?.toFixed(2) },
              { label: 'Pass Acc', value: stats.passes_accuracy ? `${stats.passes_accuracy?.toFixed(0)}%` : '—' },
              { label: 'Tackles', value: stats.tackles_total },
              { label: 'Duels Won', value: stats.duels_won_pct ? `${stats.duels_won_pct?.toFixed(0)}%` : '—' },
              { label: 'Dribbles', value: stats.dribbles_success_pct ? `${stats.dribbles_success_pct?.toFixed(0)}%` : '—' },
            ].map(({ label, value }) => (
              <div key={label} style={{ background: '#060d1a', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontSize: '0.7rem', color: '#5a7a9a', marginBottom: 2, fontWeight: 500 }}>{label}</div>
                <div style={{ fontFamily: 'DM Mono', fontSize: '1.1rem', color: '#e2eaf5' }}>
                  {value ?? '—'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}