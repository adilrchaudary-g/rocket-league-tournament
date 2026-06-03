export interface PlayerGame {
  score: number
  goals: number
  assists: number
  saves: number
  shots: number
  demos: number
  demosTaken: number
  boostBpm: number
  boostAvg: number
  boostCollected: number
  boostStolen: number
  avgSpeed: number
  avgSpeedPct: number
  supersonic: number
  defThird: number
  offThird: number
  behindBall: number
}

export interface Game {
  id: string
  round: string
  roundShort: string
  opponent: string
  result: 'W' | 'L'
  teamScore: number
  opponentScore: number
  map: string
  duration: string
  players: Record<string, PlayerGame>
}

export const PLAYERS = ['JalapenoPuna', 'yu5uf01', 'x6v1er'] as const
export type PlayerName = (typeof PLAYERS)[number]

export const PLAYER_INFO: Record<PlayerName, { display: string; car: string; carImg: string; role: string }> = {
  JalapenoPuna: { display: 'JalapenoPuna', car: 'Octane', carImg: '/cars/octane.webp', role: 'The Engine / Closer' },
  yu5uf01: { display: 'yu5uf01', car: 'Fennec', carImg: '/cars/fennec.webp', role: 'The Striker / Enforcer' },
  x6v1er: { display: 'x6v1er', car: 'Jager 619', carImg: '/cars/jager.webp', role: 'The Chameleon / Playmaker' },
}

export const GAMES: Game[] = [
  {
    id: 'r1', round: 'Round 1', roundShort: 'R1', opponent: 'companochas', result: 'W', teamScore: 1, opponentScore: 0, map: 'Champions Field', duration: '5:19',
    players: {
      JalapenoPuna: { score: 236, goals: 1, assists: 0, saves: 1, shots: 4, demos: 1, demosTaken: 1, boostBpm: 346, boostAvg: 55, boostCollected: 1895, boostStolen: 428, avgSpeed: 1559, avgSpeedPct: 67.78, supersonic: 35.21, defThird: 53.61, offThird: 18.94, behindBall: 71.52 },
      yu5uf01: { score: 328, goals: 0, assists: 1, saves: 2, shots: 1, demos: 0, demosTaken: 1, boostBpm: 347, boostAvg: 52, boostCollected: 1668, boostStolen: 217, avgSpeed: 1429, avgSpeedPct: 62.13, supersonic: 28.83, defThird: 50.70, offThird: 20.22, behindBall: 71.73 },
      x6v1er: { score: 118, goals: 0, assists: 0, saves: 0, shots: 0, demos: 0, demosTaken: 0, boostBpm: 486, boostAvg: 48, boostCollected: 2458, boostStolen: 327, avgSpeed: 1452, avgSpeedPct: 63.13, supersonic: 40.75, defThird: 60.80, offThird: 17.12, behindBall: 76.56 },
    },
  },
  {
    id: 'r2', round: 'Round 2', roundShort: 'R2', opponent: 'japan', result: 'W', teamScore: 9, opponentScore: 1, map: 'Wasteland', duration: '6:37',
    players: {
      JalapenoPuna: { score: 338, goals: 1, assists: 1, saves: 1, shots: 3, demos: 0, demosTaken: 0, boostBpm: 303, boostAvg: 46, boostCollected: 2095, boostStolen: 279, avgSpeed: 1526, avgSpeedPct: 66.35, supersonic: 35.92, defThird: 42.18, offThird: 24.52, behindBall: 78.56 },
      yu5uf01: { score: 805, goals: 5, assists: 2, saves: 0, shots: 4, demos: 1, demosTaken: 0, boostBpm: 355, boostAvg: 49, boostCollected: 2070, boostStolen: 542, avgSpeed: 1476, avgSpeedPct: 64.17, supersonic: 35.64, defThird: 41.26, offThird: 29.01, behindBall: 75.33 },
      x6v1er: { score: 842, goals: 3, assists: 5, saves: 0, shots: 10, demos: 1, demosTaken: 0, boostBpm: 464, boostAvg: 53, boostCollected: 3094, boostStolen: 618, avgSpeed: 1498, avgSpeedPct: 65.13, supersonic: 45.80, defThird: 48.37, offThird: 28.30, behindBall: 77.95 },
    },
  },
  {
    id: 'qf', round: 'Quarterfinals', roundShort: 'QF', opponent: 'Tim love ari', result: 'W', teamScore: 3, opponentScore: 2, map: 'Champions Field', duration: '5:48',
    players: {
      JalapenoPuna: { score: 364, goals: 1, assists: 1, saves: 2, shots: 4, demos: 1, demosTaken: 1, boostBpm: 386, boostAvg: 57, boostCollected: 2151, boostStolen: 360, avgSpeed: 1658, avgSpeedPct: 72.09, supersonic: 53.60, defThird: 53.38, offThird: 17.09, behindBall: 70.58 },
      yu5uf01: { score: 340, goals: 0, assists: 0, saves: 2, shots: 2, demos: 1, demosTaken: 0, boostBpm: 361, boostAvg: 49, boostCollected: 2168, boostStolen: 483, avgSpeed: 1493, avgSpeedPct: 64.91, supersonic: 49.34, defThird: 50.47, offThird: 23.67, behindBall: 63.78 },
      x6v1er: { score: 368, goals: 2, assists: 1, saves: 1, shots: 3, demos: 0, demosTaken: 1, boostBpm: 374, boostAvg: 47, boostCollected: 1967, boostStolen: 266, avgSpeed: 1424, avgSpeedPct: 61.91, supersonic: 39.54, defThird: 62.38, offThird: 14.79, behindBall: 75.50 },
    },
  },
  {
    id: 'sf1', round: 'Semifinals G1', roundShort: 'SF1', opponent: 'Skibidiii', result: 'W', teamScore: 3, opponentScore: 1, map: 'Wasteland', duration: '5:50',
    players: {
      JalapenoPuna: { score: 404, goals: 1, assists: 1, saves: 1, shots: 4, demos: 0, demosTaken: 0, boostBpm: 299, boostAvg: 45, boostCollected: 1701, boostStolen: 221, avgSpeed: 1513, avgSpeedPct: 65.78, supersonic: 36.08, defThird: 50.11, offThird: 17.88, behindBall: 78.13 },
      yu5uf01: { score: 386, goals: 2, assists: 0, saves: 1, shots: 2, demos: 2, demosTaken: 0, boostBpm: 403, boostAvg: 53, boostCollected: 2373, boostStolen: 641, avgSpeed: 1506, avgSpeedPct: 65.48, supersonic: 50.25, defThird: 43.15, offThird: 26.66, behindBall: 66.08 },
      x6v1er: { score: 152, goals: 0, assists: 0, saves: 0, shots: 1, demos: 0, demosTaken: 0, boostBpm: 394, boostAvg: 47, boostCollected: 2350, boostStolen: 243, avgSpeed: 1442, avgSpeedPct: 62.70, supersonic: 43.86, defThird: 50.60, offThird: 22.31, behindBall: 74.62 },
    },
  },
  {
    id: 'sf2', round: 'Semifinals G2', roundShort: 'SF2', opponent: 'Skibidiii', result: 'L', teamScore: 2, opponentScore: 3, map: 'DFH Stadium', duration: '5:57',
    players: {
      JalapenoPuna: { score: 166, goals: 0, assists: 0, saves: 1, shots: 0, demos: 1, demosTaken: 1, boostBpm: 354, boostAvg: 53, boostCollected: 2099, boostStolen: 223, avgSpeed: 1511, avgSpeedPct: 65.70, supersonic: 34.81, defThird: 54.76, offThird: 14.67, behindBall: 70.95 },
      yu5uf01: { score: 112, goals: 0, assists: 0, saves: 0, shots: 0, demos: 0, demosTaken: 1, boostBpm: 402, boostAvg: 50, boostCollected: 2355, boostStolen: 554, avgSpeed: 1413, avgSpeedPct: 61.43, supersonic: 39.55, defThird: 54.48, offThird: 16.32, behindBall: 71.16 },
      x6v1er: { score: 512, goals: 2, assists: 0, saves: 2, shots: 2, demos: 0, demosTaken: 0, boostBpm: 458, boostAvg: 43, boostCollected: 2543, boostStolen: 209, avgSpeed: 1495, avgSpeedPct: 65.00, supersonic: 46.51, defThird: 59.15, offThird: 16.06, behindBall: 74.63 },
    },
  },
  {
    id: 'sf3', round: 'Semifinals G3', roundShort: 'SF3', opponent: 'Skibidiii', result: 'W', teamScore: 2, opponentScore: 1, map: 'Mannfield', duration: '5:42',
    players: {
      JalapenoPuna: { score: 174, goals: 0, assists: 0, saves: 1, shots: 0, demos: 0, demosTaken: 0, boostBpm: 327, boostAvg: 54, boostCollected: 1835, boostStolen: 542, avgSpeed: 1501, avgSpeedPct: 65.26, supersonic: 38.81, defThird: 39.69, offThird: 31.58, behindBall: 72.54 },
      yu5uf01: { score: 312, goals: 1, assists: 1, saves: 0, shots: 2, demos: 2, demosTaken: 0, boostBpm: 368, boostAvg: 53, boostCollected: 1990, boostStolen: 578, avgSpeed: 1417, avgSpeedPct: 61.61, supersonic: 48.86, defThird: 38.89, offThird: 22.59, behindBall: 67.23 },
      x6v1er: { score: 356, goals: 1, assists: 1, saves: 1, shots: 1, demos: 0, demosTaken: 0, boostBpm: 374, boostAvg: 45, boostCollected: 1981, boostStolen: 220, avgSpeed: 1317, avgSpeedPct: 57.26, supersonic: 28.42, defThird: 59.80, offThird: 16.55, behindBall: 81.72 },
    },
  },
  {
    id: 'f1', round: 'Finals G1', roundShort: 'F1', opponent: 'Oscillating Aftershock', result: 'L', teamScore: 1, opponentScore: 2, map: 'Deadeye Canyon', duration: '5:34',
    players: {
      JalapenoPuna: { score: 308, goals: 1, assists: 0, saves: 1, shots: 1, demos: 0, demosTaken: 0, boostBpm: 294, boostAvg: 49, boostCollected: 1645, boostStolen: 549, avgSpeed: 1486, avgSpeedPct: 64.61, supersonic: 27.69, defThird: 42.35, offThird: 25.39, behindBall: 80.15 },
      yu5uf01: { score: 251, goals: 0, assists: 0, saves: 1, shots: 3, demos: 0, demosTaken: 1, boostBpm: 407, boostAvg: 48, boostCollected: 2137, boostStolen: 945, avgSpeed: 1468, avgSpeedPct: 63.83, supersonic: 47.96, defThird: 36.52, offThird: 33.57, behindBall: 68.42 },
      x6v1er: { score: 230, goals: 0, assists: 1, saves: 1, shots: 4, demos: 0, demosTaken: 0, boostBpm: 420, boostAvg: 45, boostCollected: 2236, boostStolen: 269, avgSpeed: 1497, avgSpeedPct: 65.09, supersonic: 41.47, defThird: 52.35, offThird: 23.10, behindBall: 78.60 },
    },
  },
  {
    id: 'f2', round: 'Finals G2', roundShort: 'F2', opponent: 'Oscillating Aftershock', result: 'W', teamScore: 3, opponentScore: 1, map: 'Neo Tokyo', duration: '5:43',
    players: {
      JalapenoPuna: { score: 570, goals: 2, assists: 1, saves: 2, shots: 4, demos: 0, demosTaken: 0, boostBpm: 382, boostAvg: 48, boostCollected: 2219, boostStolen: 721, avgSpeed: 1563, avgSpeedPct: 67.96, supersonic: 37.85, defThird: 36.83, offThird: 31.07, behindBall: 81.53 },
      yu5uf01: { score: 232, goals: 1, assists: 0, saves: 0, shots: 2, demos: 0, demosTaken: 0, boostBpm: 388, boostAvg: 47, boostCollected: 2114, boostStolen: 559, avgSpeed: 1489, avgSpeedPct: 64.74, supersonic: 40.30, defThird: 40.61, offThird: 26.00, behindBall: 77.86 },
      x6v1er: { score: 288, goals: 0, assists: 2, saves: 0, shots: 2, demos: 0, demosTaken: 1, boostBpm: 521, boostAvg: 46, boostCollected: 2800, boostStolen: 404, avgSpeed: 1615, avgSpeedPct: 70.22, supersonic: 58.49, defThird: 38.59, offThird: 32.34, behindBall: 72.79 },
    },
  },
  {
    id: 'f3', round: 'Finals G3', roundShort: 'F3', opponent: 'Oscillating Aftershock', result: 'W', teamScore: 2, opponentScore: 1, map: 'Urban Central', duration: '5:34',
    players: {
      JalapenoPuna: { score: 386, goals: 1, assists: 1, saves: 1, shots: 3, demos: 0, demosTaken: 0, boostBpm: 416, boostAvg: 49, boostCollected: 2294, boostStolen: 381, avgSpeed: 1525, avgSpeedPct: 66.30, supersonic: 33.24, defThird: 46.24, offThird: 16.90, behindBall: 77.97 },
      yu5uf01: { score: 342, goals: 1, assists: 1, saves: 1, shots: 2, demos: 0, demosTaken: 0, boostBpm: 434, boostAvg: 53, boostCollected: 2406, boostStolen: 689, avgSpeed: 1495, avgSpeedPct: 65.00, supersonic: 54.37, defThird: 46.17, offThird: 23.70, behindBall: 67.53 },
      x6v1er: { score: 237, goals: 0, assists: 0, saves: 3, shots: 0, demos: 0, demosTaken: 2, boostBpm: 460, boostAvg: 44, boostCollected: 2423, boostStolen: 196, avgSpeed: 1431, avgSpeedPct: 62.22, supersonic: 40.43, defThird: 58.68, offThird: 12.81, behindBall: 76.19 },
    },
  },
]

export function getPlayerTotals(name: PlayerName) {
  let goals = 0, assists = 0, saves = 0, shots = 0, score = 0, demos = 0, boostStolen = 0, games = 0
  let maxScore = 0, maxGoals = 0, maxBoostStolen = 0
  for (const g of GAMES) {
    const p = g.players[name]
    if (!p) continue
    games++
    goals += p.goals; assists += p.assists; saves += p.saves; shots += p.shots
    score += p.score; demos += p.demos; boostStolen += p.boostStolen
    if (p.score > maxScore) maxScore = p.score
    if (p.goals > maxGoals) maxGoals = p.goals
    if (p.boostStolen > maxBoostStolen) maxBoostStolen = p.boostStolen
  }
  const wins = GAMES.filter(g => g.result === 'W').length
  const losses = GAMES.filter(g => g.result === 'L').length
  return { goals, assists, saves, shots, score, demos, boostStolen, games, wins, losses, avgScore: Math.round(score / games), maxScore, maxGoals, maxBoostStolen }
}
