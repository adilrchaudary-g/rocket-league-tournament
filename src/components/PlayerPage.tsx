import { type PlayerName, PLAYER_INFO, GAMES, getPlayerTotals } from '../data/tournament'
import { NARRATIVES } from '../data/narratives'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell,
  LineChart, Line,
  ComposedChart,
} from 'recharts'

const ORANGE = '#e8a624'
const BLUE = '#4da6c9'
const GREEN = '#4ade80'
const TEAL = '#2dd4bf'
const RED = '#f87171'

export function PlayerPage({ player }: { player: PlayerName }) {
  const info = PLAYER_INFO[player]
  const totals = getPlayerTotals(player)
  const games = GAMES.map(g => ({ ...g, p: g.players[player] }))

  // Play Style stacked bar (goals/saves/assists per game)
  const playStyleData = games.map(g => ({
    round: g.roundShort,
    Goals: g.p.goals,
    Saves: g.p.saves,
    Assists: g.p.assists,
  }))

  // Overall Play Style pie
  const totalGSA = totals.goals + totals.saves + totals.assists
  const pieData = [
    { name: 'Goals', value: totals.goals, pct: ((totals.goals / totalGSA) * 100).toFixed(1) },
    { name: 'Saves', value: totals.saves, pct: ((totals.saves / totalGSA) * 100).toFixed(1) },
    { name: 'Assists', value: totals.assists, pct: ((totals.assists / totalGSA) * 100).toFixed(1) },
  ]
  const PIE_COLORS = [ORANGE, BLUE, GREEN]

  // Shot tracking (goals + shots per game)
  const shotData = games.map(g => ({
    round: g.roundShort,
    Goals: g.p.goals,
    Shots: g.p.shots,
  }))

  // Shot % per game
  const shotPctData = games.map(g => ({
    round: g.roundShort,
    pct: g.p.shots > 0 ? Math.round((g.p.goals / g.p.shots) * 100) : 0,
  }))
  const avgShotPct = totals.shots > 0 ? Math.round((totals.goals / totals.shots) * 100) : 0

  // Boost tracking
  const boostData = games.map(g => ({
    round: g.roundShort,
    Stolen: g.p.boostStolen,
    Collected: g.p.boostCollected,
  }))

  // Score over time
  const scoreData = games.map(g => ({
    round: g.roundShort,
    Score: g.p.score,
  }))

  return (
    <div style={{ display: 'flex', gap: 20, padding: '20px 24px', minHeight: 'calc(100vh - 56px)' }}>
      {/* LEFT SIDEBAR */}
      <div style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Player Card */}
        <div className="trn-card">
          <div style={{
            background: 'linear-gradient(135deg, #1a3a5c, #0d2240)',
            padding: '20px 18px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <img
              src={info.carImg}
              alt={info.car}
              style={{
                width: 100, height: 100, objectFit: 'contain',
                margin: '0 auto 8px',
                display: 'block',
                filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5)) drop-shadow(0 0 20px rgba(232,166,36,0.2))',
              }}
            />
            <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 2 }}>{info.display}</div>
            <div style={{ fontSize: 12, color: ORANGE, fontWeight: 600, marginBottom: 4 }}>{info.role}</div>
            <div style={{ fontSize: 11, color: '#7b8a9e' }}>{info.car}</div>
          </div>
          <div style={{ padding: '12px 18px', borderBottom: '1px solid #1b3a5c' }}>
            <div style={{ fontSize: 11, color: '#7b8a9e', marginBottom: 4 }}>Tournament Record</div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: GREEN }}>{totals.wins}W</span>
              <span style={{ fontSize: 14, color: '#334155' }}>-</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: RED }}>{totals.losses}L</span>
              <span style={{ fontSize: 12, color: ORANGE, fontWeight: 700, marginLeft: 'auto' }}>CHAMPION</span>
            </div>
          </div>
        </div>

        {/* Tournament Stats */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: ORANGE }}>&#9733;</span> Tournament Totals
          </div>
          <div style={{ padding: '8px 18px' }}>
            <StatRow label="Score" value={totals.score.toLocaleString()} />
            <StatRow label="Avg Score" value={String(totals.avgScore)} highlight />
            <StatRow label="Goals" value={String(totals.goals)} color={ORANGE} />
            <StatRow label="Assists" value={String(totals.assists)} color={GREEN} />
            <StatRow label="Saves" value={String(totals.saves)} color={BLUE} />
            <StatRow label="Shots" value={String(totals.shots)} />
            <StatRow label="Shot %" value={`${avgShotPct}%`} highlight />
            <StatRow label="Demos" value={String(totals.demos)} color={RED} />
            <StatRow label="Boost Stolen" value={totals.boostStolen.toLocaleString()} color={TEAL} />
          </div>
        </div>

        {/* Peak Stats */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: ORANGE }}>&#9650;</span> Peak Stats
          </div>
          <div style={{ padding: '8px 18px' }}>
            <StatRow label="Best Score" value={String(totals.maxScore)} highlight />
            <StatRow label="Most Goals" value={String(totals.maxGoals)} color={ORANGE} />
            <StatRow label="Most Boost Stolen" value={totals.maxBoostStolen.toLocaleString()} color={TEAL} />
            <StatRow label="Games Played" value={String(totals.games)} />
          </div>
        </div>

        {/* Match History */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: BLUE }}>&#9654;</span> Match History
          </div>
          <div style={{ padding: '6px 12px' }}>
            {games.map(g => (
              <div key={g.id} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '7px 6px',
                borderBottom: '1px solid #1a2d44',
                fontSize: 12,
              }}>
                <span className={g.result === 'W' ? 'badge-win' : 'badge-loss'}>
                  {g.teamScore}-{g.opponentScore}
                </span>
                <span style={{ color: '#c5cdd8', fontWeight: 500, flex: 1 }}>{g.round}</span>
                <span style={{ color: '#4a5e78', fontSize: 11 }}>
                  {g.p.goals}G {g.p.assists}A {g.p.saves}S
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT CONTENT - Charts */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Top row: Play Style + Pie */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: ORANGE }}>&#9632;</span> Play Style by Game
            </div>
            <div className="trn-card-body" style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={playStyleData} barSize={28}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Goals" stackId="a" fill={ORANGE} radius={[0, 0, 0, 0]} />
                  <Bar dataKey="Saves" stackId="a" fill={BLUE} />
                  <Bar dataKey="Assists" stackId="a" fill={GREEN} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: GREEN }}>&#9679;</span> Overall Play Style
            </div>
            <div className="trn-card-body" style={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={0}
                    dataKey="value"
                    label={({ name, payload }: { name?: string; payload?: { pct?: string } }) => `${name}: ${payload?.pct ?? 0}%`}
                    labelLine={{ stroke: '#4a5e78' }}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Middle row: Shot Tracking + Avg Shot % */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: BLUE }}>&#9632;</span> Total Shot Tracking
            </div>
            <div className="trn-card-body" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={shotData} barSize={24}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Goals" fill={ORANGE} radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Shots" fill={BLUE} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: ORANGE }}>&#9632;</span> Shot Accuracy %
            </div>
            <div className="trn-card-body" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={shotPctData}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} formatter={(v) => `${v}%`} />
                  <Bar dataKey="pct" fill={ORANGE} radius={[3, 3, 0, 0]} barSize={28} name="Shot %" />
                  <Line type="monotone" dataKey="pct" stroke={BLUE} strokeWidth={2} dot={{ fill: BLUE, r: 4 }} name="Trend" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom row: Boost + Score */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: TEAL }}>&#9650;</span> Boost Tracking
            </div>
            <div className="trn-card-body" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={boostData} barSize={20}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Stolen" fill={TEAL} radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Collected" fill={ORANGE} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: ORANGE }}>&#9679;</span> Score Progression
            </div>
            <div className="trn-card-body" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreData}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                  <Line type="monotone" dataKey="Score" stroke={ORANGE} strokeWidth={2.5} dot={{ fill: ORANGE, r: 4, strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Positioning row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: BLUE }}>&#9632;</span> Positioning (Def vs Off Third)
            </div>
            <div className="trn-card-body" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={games.map(g => ({ round: g.roundShort, 'Defensive Third': g.p.defThird, 'Offensive Third': g.p.offThird }))} barSize={20}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Defensive Third" fill={BLUE} radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Offensive Third" fill={GREEN} radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="trn-card">
            <div className="trn-card-header">
              <span style={{ color: GREEN }}>&#9650;</span> Speed & Supersonic Time
            </div>
            <div className="trn-card-body" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={games.map(g => ({ round: g.roundShort, 'Speed %': Math.round(g.p.avgSpeedPct), 'Supersonic': Math.round(g.p.supersonic) }))}>
                  <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Supersonic" fill={GREEN} radius={[3, 3, 0, 0]} barSize={24} name="Supersonic (s)" />
                  <Line type="monotone" dataKey="Speed %" stroke={ORANGE} strokeWidth={2} dot={{ fill: ORANGE, r: 3 }} name="Avg Speed %" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* GAME BY GAME NARRATIVES */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: ORANGE }}>&#9733;</span> Game by Game — The Story
          </div>
          <div style={{ padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {games.map((g, i) => {
              const narr = NARRATIVES[player]?.[g.id]
              if (!narr) return null
              const isL = g.result === 'L'
              const isTakeover = narr.style === 'TAKEOVER' || narr.style === 'ERUPTION' || narr.style === 'AWAKENING'
              return (
                <div key={g.id} style={{
                  padding: '16px 0',
                  borderBottom: i < games.length - 1 ? '1px solid #1a2d44' : 'none',
                }}>
                  {/* Game header row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span className={isL ? 'badge-loss' : 'badge-win'} style={{ fontSize: 12, padding: '3px 12px' }}>
                      {g.teamScore}-{g.opponentScore}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#c5cdd8' }}>{g.round}</span>
                    <span style={{ fontSize: 11, color: '#4a5e78' }}>vs {g.opponent}</span>
                    <span style={{ fontSize: 11, color: '#334155', marginLeft: 'auto' }}>{g.map}</span>
                  </div>

                  {/* Play style badge + headline */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      padding: '3px 10px',
                      borderRadius: 4,
                      background: isTakeover ? 'rgba(232,166,36,0.15)' : isL ? 'rgba(248,113,113,0.1)' : 'rgba(77,166,201,0.1)',
                      color: isTakeover ? ORANGE : isL ? RED : BLUE,
                      border: `1px solid ${isTakeover ? 'rgba(232,166,36,0.25)' : isL ? 'rgba(248,113,113,0.2)' : 'rgba(77,166,201,0.2)'}`,
                    }}>
                      {narr.style}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#e8ecf1' }}>{narr.headline}</span>
                  </div>

                  {/* Stat line */}
                  <div style={{
                    display: 'flex', gap: 16, marginBottom: 8,
                    fontSize: 12, color: '#7b8a9e',
                  }}>
                    <span><b style={{ color: ORANGE }}>{g.p.goals}</b> Goals</span>
                    <span><b style={{ color: GREEN }}>{g.p.assists}</b> Assists</span>
                    <span><b style={{ color: BLUE }}>{g.p.saves}</b> Saves</span>
                    <span><b style={{ color: '#c5cdd8' }}>{g.p.shots}</b> Shots</span>
                    {g.p.demos > 0 && <span><b style={{ color: RED }}>{g.p.demos}</b> Demos</span>}
                    <span><b style={{ color: TEAL }}>{g.p.boostStolen}</b> Boost Stolen</span>
                  </div>

                  {/* Story */}
                  <p style={{ fontSize: 13, lineHeight: 1.65, color: '#8b9bb5', marginBottom: 6 }}>
                    {narr.story}
                  </p>

                  {/* Key stat callout */}
                  <div style={{
                    fontSize: 11, fontWeight: 600, color: ORANGE,
                    background: 'rgba(232,166,36,0.06)',
                    border: '1px solid rgba(232,166,36,0.12)',
                    borderRadius: 4,
                    padding: '5px 10px',
                    display: 'inline-block',
                  }}>
                    {narr.keyStat}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatRow({ label, value, color, highlight }: { label: string; value: string; color?: string; highlight?: boolean }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className="stat-value" style={{ color: color ?? (highlight ? ORANGE : '#e8ecf1') }}>{value}</span>
    </div>
  )
}
