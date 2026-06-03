import { useState } from 'react'
import { PLAYERS, PLAYER_INFO, type PlayerName } from './data/tournament'
import { PlayerPage } from './components/PlayerPage'
import { TeamPage } from './components/TeamPage'
import { LandingPage } from './components/LandingPage'

type Tab = 'team' | PlayerName

export default function App() {
  const [entered, setEntered] = useState(false)
  const [tab, setTab] = useState<Tab>('team')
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
        <div style={{ padding: '0 24px' }}>
          {/* Top row: logo + record */}
          <div style={{ display: 'flex', alignItems: 'center', paddingTop: 10, paddingBottom: 8 }}>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
              onClick={() => { setDashVisible(false); setTimeout(() => setEntered(false), 400) }}
            >
              <span style={{ fontSize: 22 }}>🏆</span>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#e8ecf1', letterSpacing: '0.02em' }}>Punah United</div>
                <div style={{ fontSize: 10, color: '#e8a624', fontWeight: 600, letterSpacing: '0.06em' }}>SEASON 21 CHAMPIONS</div>
              </div>
            </div>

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

          {/* Tab row: Team main tab, then player tabs */}
          <nav style={{ display: 'flex', gap: 0, borderTop: '1px solid #1b3a5c', marginTop: 2 }}>
            <button
              className={`player-tab ${tab === 'team' ? 'active' : ''}`}
              onClick={() => setTab('team')}
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
            >
              Team Stats
            </button>
            <div style={{ width: 1, background: '#1b3a5c', margin: '8px 0' }} />
            {PLAYERS.map(p => (
              <button
                key={p}
                className={`player-tab ${tab === p ? 'active' : ''}`}
                onClick={() => setTab(p)}
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <img
                  src={PLAYER_INFO[p].carImg}
                  alt={PLAYER_INFO[p].car}
                  style={{
                    width: 28, height: 28, objectFit: 'contain',
                    filter: tab === p ? 'drop-shadow(0 0 6px rgba(232,166,36,0.5))' : 'brightness(0.7)',
                    transition: 'filter 0.25s ease',
                  }}
                />
                {PLAYER_INFO[p].display}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main key={tab}>
        {tab === 'team' ? <TeamPage /> : <PlayerPage player={tab} />}
      </main>
    </div>
  )
}
