import boatReceipt from '../../../data/shogi/nukesaku-boat-receipt.json' with { type: 'json' };
import { ladderNativeRows } from './library-ladder.mjs';

// Gate 2's allowlist uses one-based starting records and ledger lines.
const challengeRows = [
  ['K1:main', 'challenge-04', 1, 1, 20, 27],
  ['K2:main', 'challenge-07', 1, 1, 1, 10],
  ['K2:main#route-1-2', 'challenge-07', 1, 2, 1, 36],
  ['K2:main#route-1-3', 'challenge-07', 1, 3, 1, 24],
  ['K3:main', 'challenge-08', 1, 1, 1, 26],
  ['K3:main#route-1-2', 'challenge-08', 1, 2, 1, 26],
  ['K4:main', 'challenge-10', 1, 7, 32, 107],
  ['K5a:main', 'challenge-02', 1, 1, 0, 19],
  ['K5a:strategy-2', 'challenge-02', 1, 2, 2, 29],
  ['K5a:strategy-2#route-1-3', 'challenge-02', 1, 3, 2, 29],
  ['K5a:strategy-2#route-1-4', 'challenge-02', 1, 4, 2, 31],
  ['K5b:main', 'challenge-06', 1, 1, 2, 29],
  ['K5b:strategy-2', 'challenge-06', 1, 2, 2, 33],
  ['K5c:main', 'challenge-11', 1, 1, 8, 41],
  ['K5c:strategy-2', 'challenge-11', 1, 2, 8, 43],
  ['K6a:main', 'challenge-03', 1, 1, 21, 34],
  ['K6b:main', 'challenge-04', 2, 4, 77, 100],
];

const proofs = {
  21: { checked: 27, defense: '9i9h', mate: '7i8i' },
  25: { checked: 26, mate: '7i8h' },
};

export function createLibraryKenzan(routes) {
  const rows = {
    'M23:main': {
      rootSfen: boatReceipt.start,
      moves: boatReceipt.moves,
      outcome: boatReceipt.event.reason,
      resignation: boatReceipt.event,
      capturesToHand: true,
      learnerSide: 'b',
      checkpoint: 12,
      source: {
        opponentId: 'ranked-00',
        archive: 'nukesaku-boat-receipt.json',
        archiveSha256: boatReceipt.archiveSha256,
        evidence: 'recorded-replay',
        from: 1,
        to: boatReceipt.moves.length,
      },
    },
  };

  for (const [id, challengeId, record, line, checkpoint, to] of challengeRows) {
    const challenge = routes.challenges.find(challenge => challenge.id === challengeId);
    const start = challenge?.starts[record - 1];
    const entry = start?.lines[line - 1];
    if (entry?.moves.length !== to || !['checkmate', 'resignation'].includes(entry.end) ||
        !['native-search', 'recorded-replay'].includes(entry.evidence)) {
      throw new Error(`Library source changed for ${id} (${challengeId} ${record}/${line})`);
    }
    rows[id] = {
      rootSfen: start.sfen,
      moves: entry.moves,
      outcome: entry.end,
      capturesToHand: challenge.capturesToHand,
      learnerSide: 'b',
      checkpoint,
      source: { challengeId, challenge: challenge.name, record, line, evidence: entry.evidence, from: 1, to },
    };
  }
  Object.assign(rows, ladderNativeRows());
  rows['K1:main'].proofs = proofs;
  rows['K3:main'].moments = [8, 9];
  rows['K3:main#route-1-2'].moments = rows['K3:main'].moments;
  return rows;
}
