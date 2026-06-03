import { useState } from 'react'
import { PLAYERS, PLAYER_INFO, type PlayerName } from './data/tournament'
import { PlayerPage } from './components/PlayerPage'
import { LandingPage } from './components/LandingPage'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [tab, setTab] = useState<PlayerName>('JalapenoPuna')
  const [dashVisible, setDashVisible] = useState(false)

  function handleEnter() {
    setEntered(true)
    setTimeout(() => setDashVisible(true), 50)
  }

  if (!entered) {
    return <LandingPage onEnter={handleEnter} />
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#0d1b2a',
      opacity: dashVisible ? 1 : 0,
      transform: dashVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
    }}>
      {/* Top nav bar */}
      <header style={{
        background: '#0a1628',
        borderBottom: '2px solid #132337',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px' }}>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 12, marginRight: 32, padding: '12px 0', cursor: 'pointer' }}
            onClick={() => { setDashVisible(false); setTimeout(() => setEntered(false), 400) }}
          >
            <span style={{ fontSize: 22 }}>🏆</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#e8ecf1', letterSpacing: '0.02em' }}>Punah United</div>
              <div style={{ fontSize: 10, color: '#e8a624', fontWeight: 600, letterSpacing: '0.06em' }}>SEASON 21 CHAMPIONS</div>
            </div>
          </div>

          <nav style={{ display: 'flex', gap: 0 }}>
            {PLAYERS.map(p => (
              <button
                key={p}
                className={`player-tab ${tab === p ? 'active' : ''}`}
                onClick={() => setTab(p)}
              >
                {PLAYER_INFO[p].display}
              </button>
            ))}
          </nav>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              display: 'flex', gap: 6, alignItems: 'center',
              background: '#132337', border: '1px solid #1b3a5c',
              borderRadius: 6, padding: '6px 14px',
            }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#4ade80' }}>7W</span>
              <span style={{ color: '#334155' }}>-</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#f87171' }}>2L</span>
            </div>
          </div>
        </div>
      </header>

      <main key={tab}>
        <PlayerPage player={tab} />
      </main>
    </div>
  )
}
