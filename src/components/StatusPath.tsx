import type { Status } from '../types';

const STAGES: Status[] = ['Saved', 'Applied', 'Interview', 'Offer'];
const NODES = [[16, 34], [88, 14], [168, 36], [256, 14]];
const D = 'M16 34 C48 34 56 14 88 14 S132 36 168 36 S224 14 256 14';

/** Winding trail: filled up to the current stage. Rejected leaves the trail dimmed. */
export default function StatusPath({ status }: { status: Status }) {
  const rejected = status === 'Rejected';
  const idx = rejected ? -1 : STAGES.indexOf(status);
  return (
    <svg className={`path${rejected ? ' path-out' : ''}`} viewBox="0 0 272 50" role="img"
      aria-label={rejected ? 'Application ended: rejected' : `Stage ${idx + 1} of 4: ${status}`}>
      <path d={D} className="trail" pathLength={100} />
      <path d={D} className="trail done" pathLength={100}
        strokeDasharray={`${Math.max(idx, 0) * 33.3} 100`} />
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === idx ? 7 : 4.5}
          className={i === idx ? 'node here' : i < idx ? 'node past' : 'node'} />
      ))}
      {rejected && <path d="M250 8l12 12m0-12L250 20" className="cross" />}
    </svg>
  );
}
