import { GAMES, PLAYERS, PLAYER_INFO, getPlayerTotals } from '../data/tournament'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell,
  AreaChart, Area,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  LineChart, Line,
  ComposedChart,
} from 'recharts'

const ORANGE = '#e8a624'
const BLUE = '#4da6c9'
const GREEN = '#4ade80'
const TEAL = '#2dd4bf'
const RED = '#f87171'
const PURPLE = '#a78bfa'

export function TeamPage() {
  const totals = Object.fromEntries(PLAYERS.map(p => [p, getPlayerTotals(p)])) as Record<string, ReturnType<typeof getPlayerTotals>>

  const teamGoals = PLAYERS.reduce((s, p) => s + totals[p].goals, 0)
  const teamAssists = PLAYERS.reduce((s, p) => s + totals[p].assists, 0)
  const teamSaves = PLAYERS.reduce((s, p) => s + totals[p].saves, 0)
  const teamShots = PLAYERS.reduce((s, p) => s + totals[p].shots, 0)
  const teamDemos = PLAYERS.reduce((s, p) => s + totals[p].demos, 0)
  const teamBoostStolen = PLAYERS.reduce((s, p) => s + totals[p].boostStolen, 0)
  const totalScore = PLAYERS.reduce((s, p) => s + totals[p].score, 0)
  const goalsFor = GAMES.reduce((s, g) => s + g.teamScore, 0)
  const goalsAgainst = GAMES.reduce((s, g) => s + g.opponentScore, 0)
  const wins = GAMES.filter(g => g.result === 'W').length
  const losses = GAMES.filter(g => g.result === 'L').length
  const shotPct = teamShots > 0 ? Math.round((teamGoals / teamShots) * 100) : 0

  // Goals per game area chart
  const goalsPerGame = GAMES.map(g => ({
    round: g.roundShort,
    'Punah United': g.teamScore,
    Opponent: g.opponentScore,
  }))

  // Team score per game
  const teamScorePerGame = GAMES.map(g => ({
    round: g.roundShort,
    Score: Object.values(g.players).reduce((s, p) => s + p.score, 0),
  }))

  // Goal contributions pie
  const goalPie = PLAYERS.map(p => ({
    name: PLAYER_INFO[p].display,
    value: totals[p].goals,
  }))
  const PLAYER_COLORS = [ORANGE, BLUE, PURPLE]

  // Assist contributions pie
  const assistPie = PLAYERS.map(p => ({
    name: PLAYER_INFO[p].display,
    value: totals[p].assists,
  }))

  // Player comparison bar
  const comparisonBar = [
    { stat: 'Goals', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, totals[p].goals])) },
    { stat: 'Assists', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, totals[p].assists])) },
    { stat: 'Saves', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, totals[p].saves])) },
    { stat: 'Shots', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, totals[p].shots])) },
    { stat: 'Demos', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, totals[p].demos])) },
  ]

  // Radar comparison
  const maxG = Math.max(...PLAYERS.map(p => totals[p].goals))
  const maxA = Math.max(...PLAYERS.map(p => totals[p].assists))
  const maxS = Math.max(...PLAYERS.map(p => totals[p].saves))
  const maxD = Math.max(...PLAYERS.map(p => totals[p].demos))
  const maxB = Math.max(...PLAYERS.map(p => totals[p].boostStolen))
  const radarData = [
    { stat: 'Goals', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, Math.round((totals[p].goals / maxG) * 100)])) },
    { stat: 'Assists', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, Math.round((totals[p].assists / maxA) * 100)])) },
    { stat: 'Saves', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, Math.round((totals[p].saves / maxS) * 100)])) },
    { stat: 'Demos', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, Math.round((totals[p].demos / maxD) * 100)])) },
    { stat: 'Boost Stolen', ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, Math.round((totals[p].boostStolen / maxB) * 100)])) },
  ]

  // Boost stolen per game stacked
  const boostPerGame = GAMES.map(g => ({
    round: g.roundShort,
    ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, g.players[p].boostStolen])),
  }))

  // Combined play style stacked
  const playStylePerGame = GAMES.map(g => ({
    round: g.roundShort,
    Goals: PLAYERS.reduce((s, p) => s + g.players[p].goals, 0),
    Saves: PLAYERS.reduce((s, p) => s + g.players[p].saves, 0),
    Assists: PLAYERS.reduce((s, p) => s + g.players[p].assists, 0),
  }))

  return (
    <div style={{ padding: '20px 24px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Hero stats row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24 }}>
        <span style={{ fontSize: 40, filter: 'drop-shadow(0 0 16px rgba(232,166,36,0.3))' }}>🏆</span>
        <div>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#e8ecf1' }}>Punah United</div>
          <div style={{ fontSize: 12, color: '#e8a624', fontWeight: 600, letterSpacing: '0.08em' }}>SEASON 21 CHAMPIONS — 3v3</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 20, alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
              <span style={{ fontSize: 28, fontWeight: 900, color: GREEN }}>{wins}</span>
              <span style={{ fontSize: 16, color: '#334155' }}>-</span>
              <span style={{ fontSize: 28, fontWeight: 900, color: RED }}>{losses}</span>
            </div>
            <div style={{ fontSize: 10, color: '#4a5e78' }}>RECORD</div>
          </div>
          <div style={{ width: 1, height: 36, background: '#1b3a5c' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: ORANGE }}>{goalsFor}</div>
            <div style={{ fontSize: 10, color: '#4a5e78' }}>GOALS FOR</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#7b8a9e' }}>{goalsAgainst}</div>
            <div style={{ fontSize: 10, color: '#4a5e78' }}>GOALS AGAINST</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: GREEN }}>+{goalsFor - goalsAgainst}</div>
            <div style={{ fontSize: 10, color: '#4a5e78' }}>DIFF</div>
          </div>
        </div>
      </div>

      {/* Team totals strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 10, marginBottom: 20 }}>
        {[
          { l: 'Total Score', v: totalScore.toLocaleString(), c: ORANGE },
          { l: 'Goals', v: teamGoals, c: ORANGE },
          { l: 'Assists', v: teamAssists, c: GREEN },
          { l: 'Saves', v: teamSaves, c: BLUE },
          { l: 'Shots', v: teamShots, c: '#c5cdd8' },
          { l: 'Shot %', v: `${shotPct}%`, c: ORANGE },
          { l: 'Demos', v: teamDemos, c: RED },
          { l: 'Boost Stolen', v: teamBoostStolen.toLocaleString(), c: TEAL },
        ].map(s => (
          <div key={s.l} style={{
            background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6,
            padding: '10px 6px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 8, fontWeight: 600, color: '#4a5e78', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Match results */}
      <div className="trn-card" style={{ marginBottom: 16 }}>
        <div className="trn-card-header">
          <span style={{ color: GREEN }}>&#9654;</span> Match Results
        </div>
        <div style={{ padding: '6px 14px' }}>
          {GAMES.map(g => (
            <div key={g.id} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 4px', borderBottom: '1px solid #1a2d44', fontSize: 13,
            }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#4a5e78', width: 28 }}>{g.roundShort}</span>
              <span className={g.result === 'W' ? 'badge-win' : 'badge-loss'} style={{ fontSize: 12 }}>
                {g.teamScore}-{g.opponentScore}
              </span>
              <span style={{ color: '#c5cdd8', fontWeight: 500, flex: 1 }}>vs {g.opponent}</span>
              <span style={{ color: '#334155', fontSize: 11 }}>{g.map}</span>
              <span style={{ color: '#4a5e78', fontSize: 11 }}>{g.duration}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Charts grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Goals per game */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: ORANGE }}>&#9632;</span> Goals Per Game
          </div>
          <div className="trn-card-body" style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={goalsPerGame}>
                <defs>
                  <linearGradient id="tBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="Punah United" stroke="#3b82f6" fill="url(#tBlue)" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
                <Area type="monotone" dataKey="Opponent" stroke="#f97316" fill="url(#tOrange)" strokeWidth={2} dot={{ fill: '#f97316', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Play Style */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: GREEN }}>&#9632;</span> Team Play Style
          </div>
          <div className="trn-card-body" style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={playStylePerGame} barSize={24}>
                <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Goals" stackId="a" fill={ORANGE} />
                <Bar dataKey="Saves" stackId="a" fill={BLUE} />
                <Bar dataKey="Assists" stackId="a" fill={GREEN} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Goal contributions */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: ORANGE }}>&#9679;</span> Goal Contributions
          </div>
          <div className="trn-card-body" style={{ height: 240, display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie data={goalPie} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={{ stroke: '#4a5e78' }}>
                  {goalPie.map((_, i) => <Cell key={i} fill={PLAYER_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie data={assistPie} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={{ stroke: '#4a5e78' }}>
                  {assistPie.map((_, i) => <Cell key={i} fill={PLAYER_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', left: '25%', bottom: 12, fontSize: 10, color: '#4a5e78', fontWeight: 600, transform: 'translateX(-50%)' }}>GOALS</div>
            <div style={{ position: 'absolute', right: '25%', bottom: 12, fontSize: 10, color: '#4a5e78', fontWeight: 600, transform: 'translateX(50%)' }}>ASSISTS</div>
          </div>
        </div>

        {/* Player comparison */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: BLUE }}>&#9632;</span> Player Comparison
          </div>
          <div className="trn-card-body" style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonBar} barGap={2} barSize={12}>
                <XAxis dataKey="stat" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {PLAYERS.map((p, i) => (
                  <Bar key={p} dataKey={PLAYER_INFO[p].display} fill={PLAYER_COLORS[i]} radius={[3, 3, 0, 0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Player radar */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: PURPLE }}>&#9679;</span> Player Profiles
          </div>
          <div className="trn-card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(59,130,246,0.08)" />
                <PolarAngleAxis dataKey="stat" tick={{ fontSize: 10, fill: '#7b8a9e' }} />
                {PLAYERS.map((p, i) => (
                  <Radar key={p} dataKey={PLAYER_INFO[p].display} stroke={PLAYER_COLORS[i]} fill={PLAYER_COLORS[i]} fillOpacity={0.08} strokeWidth={2} />
                ))}
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Boost stolen stacked */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: TEAL }}>&#9650;</span> Boost Stolen by Player
          </div>
          <div className="trn-card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={boostPerGame} barSize={24}>
                <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {PLAYERS.map((p, i) => (
                  <Bar key={p} dataKey={PLAYER_INFO[p].display} stackId="a" fill={PLAYER_COLORS[i]} radius={i === PLAYERS.length - 1 ? [3, 3, 0, 0] : [0, 0, 0, 0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Team score trend */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: ORANGE }}>&#9679;</span> Team Score Per Game
          </div>
          <div className="trn-card-body" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={teamScorePerGame}>
                <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                <Bar dataKey="Score" fill={ORANGE} radius={[3, 3, 0, 0]} barSize={28} />
                <Line type="monotone" dataKey="Score" stroke={BLUE} strokeWidth={2} dot={{ fill: BLUE, r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Player score lines */}
        <div className="trn-card">
          <div className="trn-card-header">
            <span style={{ color: BLUE }}>&#9679;</span> Individual Score Trends
          </div>
          <div className="trn-card-body" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={GAMES.map(g => ({
                round: g.roundShort,
                ...Object.fromEntries(PLAYERS.map(p => [PLAYER_INFO[p].display, g.players[p].score])),
              }))}>
                <XAxis dataKey="round" tick={{ fontSize: 11, fill: '#7b8a9e' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#4a5e78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#132337', border: '1px solid #1b3a5c', borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {PLAYERS.map((p, i) => (
                  <Line key={p} type="monotone" dataKey={PLAYER_INFO[p].display} stroke={PLAYER_COLORS[i]} strokeWidth={2} dot={{ fill: PLAYER_COLORS[i], r: 3 }} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
