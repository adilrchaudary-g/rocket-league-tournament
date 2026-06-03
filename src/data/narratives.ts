import type { PlayerName } from './tournament'

export interface GameNarrative {
  style: string
  headline: string
  story: string
  keyStat: string
}

type NarrativeMap = Record<PlayerName, Record<string, GameNarrative>>

export const NARRATIVES: NarrativeMap = {
  JalapenoPuna: {
    r1: {
      style: 'Clinical Finisher',
      headline: 'The only goal in a 1-0 grind',
      story: 'Tournament opener against companochas and nobody could score — except Jalapeno. Put 4 shots on target (most on either team) and buried the game-winner. Already stealing 428 boost, starving the opponent before anyone else warmed up. Ice cold debut.',
      keyStat: '4 shots — most on either team',
    },
    r2: {
      style: 'Quiet Enabler',
      headline: 'Took a backseat while his boys went nuclear',
      story: 'yu5uf01 and x6v1er combined for 8 goals, so Jalapeno played support — 1 goal, 1 assist, 1 save. Didn\'t need to force anything. Low BPM (303), just kept possession flowing and let his teammates feast on japan.',
      keyStat: '1G 1A 1S — perfect balance',
    },
    qf: {
      style: 'Speed Demon',
      headline: 'Fastest any Punah player moved all tournament',
      story: 'Hit 72% max speed against Tim love ari — nobody else on the squad touched that all tournament. 53.6 seconds supersonic. Absorbed a demo from Kryptix-Z and kept flying. Goal, assist, 2 saves, 360 boost stolen. A complete game at maximum velocity.',
      keyStat: '1,658 avg speed — tournament peak',
    },
    sf1: {
      style: 'Pace Setter',
      headline: 'Led the team in score, set the tone for the series',
      story: 'Highest score on the team (404) against Skibidiii. Goal + assist on a game where yu5uf01 got the glory with 2 goals. But Jalapeno was the one driving the tempo — 4 shots, constant pressure, keeping the defense honest while his striker cleaned up.',
      keyStat: '404 score — team leader',
    },
    sf2: {
      style: 'Silenced',
      headline: 'Zero shots, zero goals — the only game he went cold',
      story: 'Skibidiii figured something out. Zero shots on target, zero goals, zero assists. Still had a save and a demo to show some fight, but this was the one game where the engine stalled. Dreamskiller07 (2 demos) bullied the whole squad.',
      keyStat: '0 shots — worst offensive game',
    },
    sf3: {
      style: 'Boost Thief',
      headline: 'No goals but strangled their boost supply',
      story: 'Went 0 goals, 0 assists again — but look at the boost stolen: 542. Third-highest single-game theft of the tournament. He wasn\'t scoring, he was suffocating. Sat 31% in the offensive third, pressing pads, making Skibidiii run on fumes while yu5uf01 and x6v1er closed it out.',
      keyStat: '542 boost stolen — silent warfare',
    },
    f1: {
      style: 'Lone Answer',
      headline: 'Scored the only Punah goal in a Finals loss',
      story: 'Down against Oscillating Aftershock with Redlightning408 popping off for 2 goals. Jalapeno was the only one who answered — 1 goal, 1 save, 549 boost stolen. Without that goal it\'s a shutout and the team\'s morale is in a different place going into Game 2.',
      keyStat: '549 boost stolen in a loss',
    },
    f2: {
      style: 'TAKEOVER',
      headline: 'The best individual performance of the entire tournament',
      story: 'Facing elimination. Down 0-1 in a best-of-3 final. Jalapeno responded with: 570 score, 2 goals, 1 assist, 2 saves, 721 boost stolen. Involved in ALL 3 goals. 48% in the offensive half but 82% behind the ball — pushing forward while recovering instantly. Turned Redlightning408 from a 2-goal Game 1 into a 136-score ghost. This is the game that saved the championship.',
      keyStat: '570 score + 721 boost stolen — both tournament highs',
    },
    f3: {
      style: 'The Closer',
      headline: 'Clean 1/1/1 to close out a championship',
      story: 'Championship game. 1 goal, 1 assist, 1 save — the composed line. 381 boost stolen, 78% behind ball. No panic, no hero ball. He\'d already emptied the tank in Game 2 and still had enough to contribute everywhere. This is what a closer looks like.',
      keyStat: '1G 1A 1S — the championship triple',
    },
  },

  yu5uf01: {
    r1: {
      style: 'Silent Anchor',
      headline: 'Zero goals but led the team in score',
      story: 'Highest score on the team (328) without putting one in the net. 2 saves and an assist on the game-winner. Sat 71% behind ball, parked between the net and the opponent. Classic anchor performance — let Jalapeno score, make sure nobody equalizes.',
      keyStat: '2 saves + assist on game-winner',
    },
    r2: {
      style: 'ERUPTION',
      headline: '5 goals on 4 shots — tournament record',
      story: 'Went from quiet anchor to full predator. 5 goals, 2 assists, 805 score. Involved in 7 of the team\'s 9 goals. 542 boost stolen meant japan\'s players were running on fumes. One of those games where a player locks in and the opponent just watches.',
      keyStat: '5 goals — most by any player all tournament',
    },
    qf: {
      style: 'The Sacrifice',
      headline: 'Zero goals, zero assists — but he made space',
      story: '0G/0A looks bad until you see the context. Pushed 36% in front of ball (most aggressive on the team), drew defensive attention, stole 483 boost. He was the decoy — pressing high so x6v1er and Jalapeno could score the 3 that won it. Added 2 saves and a demo. Dirty work.',
      keyStat: '483 boost stolen while drawing pressure',
    },
    sf1: {
      style: 'Enforcer',
      headline: '2 goals, 2 demos — physical domination',
      story: 'First game he combined scoring with physicality. Blew up carlosgamerX67 and Dreamskiller07 while putting 2 goals in the net. 641 boost stolen — highest in the game. Sent a message to Skibidiii: this series is going to hurt.',
      keyStat: '2 goals + 2 demos — violence and finishing',
    },
    sf2: {
      style: 'Ghost',
      headline: 'Complete zero — worst game of the tournament',
      story: '0 goals. 0 assists. 0 saves. 0 shots. 112 score. His worst game by every single metric. Dreamskiller07 (2 demos) targeted him and it worked. Got completely deleted from the game. x6v1er had to carry both goals alone.',
      keyStat: '0/0/0/0 — full shutdown',
    },
    sf3: {
      style: 'The Bounceback',
      headline: 'From zero to both goals in a series decider',
      story: 'One game after being invisible, he came out and delivered: 1 goal, 1 assist — directly involved in both Punah goals in a 2-1 clincher. Added 2 more demos (4 in the series). 578 boost stolen, 41% in offensive half. The mental reset most players can\'t pull off.',
      keyStat: 'Involved in 100% of team goals after a zero game',
    },
    f1: {
      style: 'Boost Assassin',
      headline: '945 boost stolen — single-game tournament record',
      story: 'Put 3 shots on target but couldn\'t convert. The goals didn\'t come but the disruption was real — 945 boost stolen, the highest single-game number of the entire tournament. He was drinking their boost supply. Redlightning408\'s 2 goals were just too clean to stop.',
      keyStat: '945 boost stolen — tournament record',
    },
    f2: {
      style: 'Quiet Support',
      headline: 'Played the perfect complement to Jalapeno\'s takeover',
      story: 'With Jalapeno going supernova (570 score), yu5uf01 played the exact role needed: 1 goal, 559 boost stolen, low profile. Didn\'t compete for the spotlight, just scored once and kept eating pads. When your teammate\'s carrying, the best thing you can do is not get in the way.',
      keyStat: '1 goal + 559 boost stolen — clean support',
    },
    f3: {
      style: 'Complete Game',
      headline: 'Best all-around statline of his tournament — in the clincher',
      story: '1 goal, 1 assist, 1 save in the championship game. Involved in both Punah goals. 689 boost stolen — third-highest single-game total of the tournament. Pushed 44% offensive half while maintaining 68% behind ball. Attack and defense at the same time. The complete performance when it mattered most.',
      keyStat: '689 boost stolen + involved in both goals',
    },
  },

  x6v1er: {
    r1: {
      style: 'Invisible',
      headline: 'Zero across the board — a complete ghost',
      story: '0 goals, 0 assists, 0 saves, 0 shots, 0 demos. 118 score. The most anonymous game you can have. Sat 61% in the defensive third, 77% behind ball — hiding. Burned the most boost on the team (486 BPM, 2458 collected) but produced nothing. Tournament nerves at their worst.',
      keyStat: '0/0/0/0 — the zero game',
    },
    r2: {
      style: 'AWAKENING',
      headline: 'From ghost to 842 score — most involved player on the pitch',
      story: 'Complete 180 from Round 1. 3 goals, 5 assists, 10 shots, 842 score. Involved in 8 of the team\'s 9 goals. 618 boost stolen, 464 BPM — eating everything. 10 shots on target is absurd for a single RL game. This is the game where x6v1er showed who he could be.',
      keyStat: '3G + 5A = 8 goal involvements out of 9',
    },
    qf: {
      style: 'The Hero',
      headline: '2 goals and an assist in the tightest game yet',
      story: 'First game that felt dangerous — 3-2 win against Tim love ari. x6v1er stepped up huge: 2 goals, 1 assist, 1 save. Carried the offense while sitting 62% in the defensive third — meaning he was making runs forward and recovering every time. Took a demo from Kryptix-Z and kept going.',
      keyStat: '2 goals in a 3-2 nail-biter',
    },
    sf1: {
      style: 'Wallflower',
      headline: 'Held the shape while his teammates went off',
      story: '0 goals, 0 assists, 0 saves, 1 shot. Looked like another ghost game on paper. But the context is different — Jalapeno and yu5uf01 were dominating, so x6v1er sat deep (75% behind ball, 51% def third) and held the defensive structure. Sometimes the best play is not being the play.',
      keyStat: '75% behind ball — defensive shape',
    },
    sf2: {
      style: 'Lone Carry',
      headline: 'Scored BOTH Punah goals when his teammates went silent',
      story: 'Jalapeno and yu5uf01 combined for 0 goals, 0 assists, 0 shots. x6v1er single-handedly kept Punah alive with both goals and 2 saves. 512 score. If he doesn\'t show up here, Punah gets swept. The chameleon shifted from wallflower to the only thing keeping the lights on.',
      keyStat: '2 goals + 2 saves — entire team offense',
    },
    sf3: {
      style: 'Defensive Wall',
      headline: '81% behind ball — the last line of defense in a series clincher',
      story: '1 goal, 1 assist, 1 save — involved in both goals while playing the deepest he\'d played all tournament. 82% behind ball, 60% defensive third. The lowest speed of any game (57% max). He wasn\'t trying to be flashy — just locked the door while his teammates scored.',
      keyStat: '81.72% behind ball — deepest positioning',
    },
    f1: {
      style: 'Volume Shooter',
      headline: '4 shots, 0 goals — close but couldn\'t convert',
      story: 'Put the most shots on target for Punah (4) but couldn\'t find the net against Oscillating Aftershock. Had an assist and a save, stayed active at 65% speed. The chances were there but Aftershock\'s defense held. Added an assist to keep the stat line respectable.',
      keyStat: '4 shots — most on the team, 0 converted',
    },
    f2: {
      style: 'Pure Playmaker',
      headline: '0 goals, 2 assists — feeding Jalapeno\'s masterpiece',
      story: 'Shifted to full creator mode. 521 BPM (highest of any player all tournament), 1615 avg speed (his fastest game ever), 58.5 seconds supersonic. He was the engine feeding Jalapeno\'s 570-score performance — 2 assists, 404 boost stolen, 47% in offensive half. He didn\'t need to score. He needed to create.',
      keyStat: '521 BPM + 2 assists — pure creation',
    },
    f3: {
      style: 'The Lock',
      headline: '3 saves in the championship clincher — full circle from Round 1',
      story: 'Started the tournament with 0/0/0/0. Ended it with 3 saves in the title-clinching game. 59% defensive third, 76% behind ball, took 2 demos and kept going. Zero goals, zero shots — he wasn\'t trying to score. He was making sure nobody scored on them. The chameleon\'s final form was a brick wall.',
      keyStat: '3 saves — more than anyone in the Finals',
    },
  },
}
