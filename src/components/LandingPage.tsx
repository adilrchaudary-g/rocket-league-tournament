import { useState, useRef } from 'react'
import { GAMES, PLAYERS, PLAYER_INFO, getPlayerTotals } from '../data/tournament'

function playBoostSound() {
  const ctx = new AudioContext()
  const now = ctx.currentTime

  const osc1 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  osc1.type = 'sawtooth'
  osc1.frequency.setValueAtTime(180, now)
  osc1.frequency.exponentialRampToValueAtTime(600, now + 0.15)
  osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.35)
  gain1.gain.setValueAtTime(0.3, now)
  gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
  osc1.connect(gain1).connect(ctx.destination)
  osc1.start(now)
  osc1.stop(now + 0.5)

  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(400, now + 0.05)
  osc2.frequency.exponentialRampToValueAtTime(900, now + 0.25)
  osc2.frequency.exponentialRampToValueAtTime(1800, now + 0.5)
  gain2.gain.setValueAtTime(0.15, now + 0.05)
  gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.6)
  osc2.connect(gain2).connect(ctx.destination)
  osc2.start(now + 0.05)
  osc2.stop(now + 0.6)

  const bufferSize = ctx.sampleRate * 0.4
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = noiseBuffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.5
  const noise = ctx.createBufferSource()
  noise.buffer = noiseBuffer
  const noiseGain = ctx.createGain()
  noiseGain.gain.setValueAtTime(0.08, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.4)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(2000, now)
  filter.frequency.exponentialRampToValueAtTime(6000, now + 0.3)
  filter.Q.value = 2
  noise.connect(filter).connect(noiseGain).connect(ctx.destination)
  noise.start(now)
  noise.stop(now + 0.4)
}

function playGoalSound() {
  const ctx = new AudioContext()
  const now = ctx.currentTime

  const notes = [523.25, 659.25, 783.99, 1046.50]
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0, now + i * 0.08)
    gain.gain.linearRampToValueAtTime(0.12, now + i * 0.08 + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.3)
    osc.connect(gain).connect(ctx.destination)
    osc.start(now + i * 0.08)
    osc.stop(now + i * 0.08 + 0.3)
  })

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(200, now + 0.35)
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.8)
  gain.gain.setValueAtTime(0.2, now + 0.35)
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.9)
  osc.connect(gain).connect(ctx.destination)
  osc.start(now + 0.35)
  osc.stop(now + 0.9)
}

export function LandingPage({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<'idle' | 'boost' | 'gone'>('idle')
  const containerRef = useRef<HTMLDivElement>(null)

  const teamGoals = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).goals, 0)
  const teamAssists = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).assists, 0)
  const teamSaves = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).saves, 0)
  const teamShots = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).shots, 0)
  const teamDemos = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).demos, 0)
  const teamBoostStolen = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).boostStolen, 0)
  const totalScore = PLAYERS.reduce((s, p) => s + getPlayerTotals(p).score, 0)
  const wins = GAMES.filter(g => g.result === 'W').length
  const losses = GAMES.filter(g => g.result === 'L').length
  const goalsFor = GAMES.reduce((s, g) => s + g.teamScore, 0)
  const goalsAgainst = GAMES.reduce((s, g) => s + g.opponentScore, 0)

  function handleEnter() {
    if (phase !== 'idle') return
    playBoostSound()
    setPhase('boost')
    setTimeout(() => {
      playGoalSound()
      setPhase('gone')
      setTimeout(onEnter, 600)
    }, 500)
  }

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: '100vh',
        background: '#0d1b2a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        cursor: phase === 'idle' ? 'pointer' : 'default',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        opacity: phase === 'gone' ? 0 : 1,
        transform: phase === 'gone' ? 'scale(1.1)' : phase === 'boost' ? 'scale(1.02)' : 'scale(1)',
      }}
      onClick={handleEnter}
    >
      {/* Animated background particles */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
      }}>
        {/* Blue side */}
        <div style={{
          position: 'absolute', left: '-10%', top: '20%', width: '50%', height: '60%',
          background: 'radial-gradient(ellipse, rgba(59,130,246,0.12), transparent 70%)',
          animation: phase === 'boost' ? 'none' : undefined,
          transition: 'all 0.5s ease',
          transform: phase === 'boost' ? 'scale(2) translateX(-20%)' : 'scale(1)',
          opacity: phase === 'boost' ? 0.3 : 0.15,
        }} />
        {/* Orange side */}
        <div style={{
          position: 'absolute', right: '-10%', top: '20%', width: '50%', height: '60%',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.12), transparent 70%)',
          transition: 'all 0.5s ease',
          transform: phase === 'boost' ? 'scale(2) translateX(20%)' : 'scale(1)',
          opacity: phase === 'boost' ? 0.3 : 0.15,
        }} />
        {/* Center flash on boost */}
        <div style={{
          position: 'absolute', left: '50%', top: '50%',
          width: 600, height: 600,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(232,166,36,0.3), transparent 60%)',
          opacity: phase === 'boost' ? 1 : 0,
          transition: 'opacity 0.2s ease',
          pointerEvents: 'none',
        }} />
      </div>

      {/* RL Logo area */}
      <div style={{
        marginBottom: 8,
        animation: 'landFloat 3s ease-in-out infinite',
        transition: 'transform 0.5s ease',
        transform: phase === 'boost' ? 'scale(1.2) translateY(-10px)' : 'scale(1)',
      }}>
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" style={{ filter: 'drop-shadow(0 0 30px rgba(59,130,246,0.3)) drop-shadow(0 0 30px rgba(249,115,22,0.3))' }}>
          <circle cx="60" cy="60" r="56" stroke="url(#rl-grad)" strokeWidth="3" fill="none" />
          <circle cx="60" cy="60" r="48" stroke="url(#rl-grad)" strokeWidth="1" fill="rgba(13,27,42,0.8)" />
          <text x="60" y="68" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="36" fill="url(#rl-grad)">RL</text>
          <defs>
            <linearGradient id="rl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#e8a624" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Title */}
      <h1 style={{
        fontSize: 52, fontWeight: 900, letterSpacing: '-0.02em',
        background: 'linear-gradient(135deg, #3b82f6, #e8a624, #f97316)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: 4,
        textAlign: 'center',
        animation: 'landFadeUp 0.8s ease both',
        transition: 'transform 0.5s ease',
        transform: phase === 'boost' ? 'scale(1.05)' : 'scale(1)',
      }}>
        PUNAH UNITED
      </h1>

      <div style={{
        fontSize: 14, fontWeight: 600, letterSpacing: '0.2em', color: '#e8a624',
        marginBottom: 4,
        animation: 'landFadeUp 0.8s ease 0.1s both',
      }}>
        SEASON 21 TOURNAMENT
      </div>

      <div style={{
        fontSize: 13, color: '#4a5e78', marginBottom: 32,
        animation: 'landFadeUp 0.8s ease 0.15s both',
      }}>
        3v3 — {GAMES.length} Games — Champions
      </div>

      {/* Trophy + Record */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 20, marginBottom: 36,
        animation: 'landFadeUp 0.8s ease 0.2s both',
      }}>
        <span style={{ fontSize: 48, filter: 'drop-shadow(0 0 20px rgba(232,166,36,0.4))' }}>🏆</span>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', justifyContent: 'center' }}>
            <span style={{ fontSize: 36, fontWeight: 900, color: '#4ade80' }}>{wins}</span>
            <span style={{ fontSize: 20, color: '#334155' }}>-</span>
            <span style={{ fontSize: 36, fontWeight: 900, color: '#f87171' }}>{losses}</span>
          </div>
          <div style={{ fontSize: 11, color: '#4a5e78', letterSpacing: '0.1em' }}>
            {goalsFor} GF — {goalsAgainst} GA — +{goalsFor - goalsAgainst} DIFF
          </div>
        </div>
        <span style={{ fontSize: 48, filter: 'drop-shadow(0 0 20px rgba(232,166,36,0.4))' }}>🏆</span>
      </div>

      {/* Team stats grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
        marginBottom: 36, width: '100%', maxWidth: 560,
        animation: 'landFadeUp 0.8s ease 0.25s both',
      }}>
        {[
          { l: 'Total Score', v: totalScore.toLocaleString(), c: '#e8a624' },
          { l: 'Goals', v: String(teamGoals), c: '#f97316' },
          { l: 'Assists', v: String(teamAssists), c: '#4ade80' },
          { l: 'Saves', v: String(teamSaves), c: '#4da6c9' },
          { l: 'Shots', v: String(teamShots), c: '#c5cdd8' },
          { l: 'Demos', v: String(teamDemos), c: '#f87171' },
          { l: 'Boost Stolen', v: teamBoostStolen.toLocaleString(), c: '#2dd4bf' },
          { l: 'Shot %', v: `${teamShots > 0 ? Math.round((teamGoals / teamShots) * 100) : 0}%`, c: '#e8a624' },
        ].map((s, i) => (
          <div key={s.l} style={{
            background: '#132337', border: '1px solid #1b3a5c', borderRadius: 8,
            padding: '12px 8px', textAlign: 'center',
            animation: `landFadeUp 0.5s ease ${0.3 + i * 0.04}s both`,
          }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.c, marginBottom: 2 }}>{s.v}</div>
            <div style={{ fontSize: 9, fontWeight: 600, color: '#4a5e78', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Player preview row */}
      <div style={{
        display: 'flex', gap: 24, marginBottom: 40,
        animation: 'landFadeUp 0.8s ease 0.4s both',
      }}>
        {PLAYERS.map(p => {
          const info = PLAYER_INFO[p]
          const t = getPlayerTotals(p)
          return (
            <div key={p} style={{
              background: '#132337', border: '1px solid #1b3a5c', borderRadius: 10,
              padding: '16px 24px', textAlign: 'center', minWidth: 180,
            }}>
              <img
                src={info.carImg}
                alt={info.car}
                style={{
                  width: 80, height: 80, objectFit: 'contain',
                  margin: '0 auto 6px',
                  display: 'block',
                  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5)) drop-shadow(0 0 16px rgba(232,166,36,0.15))',
                }}
              />
              <div style={{ fontSize: 16, fontWeight: 800, color: '#e8ecf1', marginBottom: 2 }}>{info.display}</div>
              <div style={{ fontSize: 10, color: '#e8a624', fontWeight: 600, letterSpacing: '0.08em', marginBottom: 2 }}>{info.role}</div>
              <div style={{ fontSize: 10, color: '#334155', marginBottom: 10 }}>{info.car}</div>
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
                <MiniStat v={t.goals} l="G" c="#f97316" />
                <MiniStat v={t.assists} l="A" c="#4ade80" />
                <MiniStat v={t.saves} l="S" c="#4da6c9" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Enter button */}
      <button
        onClick={(e) => { e.stopPropagation(); handleEnter() }}
        style={{
          background: phase === 'boost'
            ? 'linear-gradient(135deg, #f97316, #e8a624)'
            : 'linear-gradient(135deg, #1b3a5c, #132337)',
          border: `2px solid ${phase === 'boost' ? '#e8a624' : '#1b3a5c'}`,
          borderRadius: 12,
          padding: '14px 48px',
          color: phase === 'boost' ? '#0d1b2a' : '#e8a624',
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: '0.15em',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: phase === 'boost'
            ? '0 0 40px rgba(232,166,36,0.5), 0 0 80px rgba(249,115,22,0.3)'
            : '0 0 20px rgba(232,166,36,0.1)',
          animation: 'landFadeUp 0.8s ease 0.5s both',
        }}
        onMouseOver={e => {
          if (phase === 'idle') {
            e.currentTarget.style.borderColor = '#e8a624'
            e.currentTarget.style.boxShadow = '0 0 30px rgba(232,166,36,0.25)'
          }
        }}
        onMouseOut={e => {
          if (phase === 'idle') {
            e.currentTarget.style.borderColor = '#1b3a5c'
            e.currentTarget.style.boxShadow = '0 0 20px rgba(232,166,36,0.1)'
          }
        }}
      >
        ENTER TOURNAMENT
      </button>

      <div style={{
        fontSize: 10, color: '#1e3050', marginTop: 16, letterSpacing: '0.1em',
        animation: 'landFadeUp 0.8s ease 0.55s both',
      }}>
        STATS FROM BALLCHASING.COM
      </div>

      <style>{`
        @keyframes landFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes landFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

function MiniStat({ v, l, c }: { v: number; l: string; c: string }) {
  return (
    <div>
      <div style={{ fontSize: 16, fontWeight: 800, color: c }}>{v}</div>
      <div style={{ fontSize: 9, color: '#4a5e78' }}>{l}</div>
    </div>
  )
}
