import PropTypes from 'prop-types';

const PITCH = 34;
const TOP = 26;
const BODY_X = 176;
const BODY_W = 168;

export default function Chip({ left, right, mark, sub }) {
  const n = Math.max(left.length, right.length, 4);
  const pad = (list) => [...list, ...Array(n - list.length).fill(null)].slice(0, n);
  const L = pad(left);
  const R = pad(right);
  const bodyH = n * PITCH + 20;
  const height = TOP + bodyH + 34;
  const y = (i) => TOP + 10 + i * PITCH + PITCH / 2;

  const pin = (label, i, side) => {
    const num = side === 'l' ? i + 1 : 2 * n - i;
    const nc = !label;
    const x = side === 'l' ? BODY_X - 26 : BODY_X + BODY_W;
    return (
      <g key={`${side}${i}`} className={`chip__pin${nc ? ' chip__pin--nc' : ''}`}>
        <title>{`pin ${num}: ${label ?? 'NC'}`}</title>
        <rect className="chip__leg" x={x} y={y(i) - 5} width="26" height="10" rx="1.5" />
        <text className="chip__num" x={side === 'l' ? BODY_X + 9 : BODY_X + BODY_W - 9} y={y(i) + 3.5} textAnchor={side === 'l' ? 'start' : 'end'}>{num}</text>
        <text className="chip__label" x={side === 'l' ? x - 9 : x + 35} y={y(i) + 4} textAnchor={side === 'l' ? 'end' : 'start'}>{label ?? 'NC'}</text>
      </g>
    );
  };

  const cx = BODY_X + BODY_W / 2;
  const cy = TOP + bodyH / 2;

  return (
    <figure className="chip">
      <svg viewBox={`0 0 520 ${height}`} role="img" aria-label={`Patillaje: ${[...left, ...right].join(', ')}`}>
        <defs>
          <pattern id="chip-grain" width="3" height="3" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill="#1B211D" />
            <rect width="1" height="1" fill="#222A25" />
          </pattern>
        </defs>

        {L.map((p, i) => pin(p, i, 'l'))}
        {R.map((p, i) => pin(p, i, 'r'))}

        <rect className="chip__shadow" x={BODY_X + 5} y={TOP + 5} width={BODY_W} height={bodyH} rx="5" />
        <rect className="chip__body" x={BODY_X} y={TOP} width={BODY_W} height={bodyH} rx="5" fill="url(#chip-grain)" />
        <path className="chip__notch" d={`M${cx - 13} ${TOP} a13 13 0 0 0 26 0`} />
        <circle className="chip__dot" cx={BODY_X + 18} cy={TOP + 18} r="4.5" />

        <g className="chip__print" textAnchor="middle">
          <text x={cx} y={cy - 16} className="chip__brand">killobyte</text>
          <text x={cx} y={cy + 8} className="chip__mark">{mark}</text>
          <text x={cx} y={cy + 28} className="chip__sub">{sub}</text>
        </g>

        <text x={BODY_X} y={height - 6} className="chip__caption">fig. 1 · patillaje (vista superior)</text>
      </svg>
    </figure>
  );
}

Chip.propTypes = {
  left: PropTypes.arrayOf(PropTypes.string).isRequired,
  right: PropTypes.arrayOf(PropTypes.string).isRequired,
  mark: PropTypes.string.isRequired,
  sub: PropTypes.string,
};
