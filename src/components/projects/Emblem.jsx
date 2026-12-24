/* A small painting for the top of each postcard in the project gallery. */

const INK = "#5f4228";
const CREAM = "#fbf3e4";
const RUST = "#b9502c";
const SAGE = "#7f9d74";
const SKY = "#a9cfdd";
const GOLD = "#e8b566";
const WOOD = "#a5754a";

function Ground({ sky, land, far }) {
  return (
    <>
      <rect width="240" height="132" fill={sky} />
      <path d="M0 94 Q 62 66 122 90 T 240 82 V132 H0 Z" fill={far} />
      <path d="M0 108 Q 70 92 140 108 T 240 104 V132 H0 Z" fill={land} />
    </>
  );
}

const ART = {
  voxsure: (
    <>
      <Ground sky="#f4cf9c" far="#b9a58a" land="#8fa872" />
      <path d="M64 110 L76 46 L88 110 Z" fill={INK} />
      <circle cx="76" cy="42" r="8" fill={RUST} />
      {[20, 32, 44].map((r) => (
        <path key={r} d={`M${76 + r * 0.7} ${42 - r * 0.7} A ${r} ${r} 0 0 1 ${76 + r * 0.7} ${42 + r * 0.7}`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x="140" y="34" width="62" height="74" rx="4" fill={CREAM} />
      {[48, 60, 72].map((y) => (
        <rect key={y} x="150" y={y} width="42" height="4" rx="2" fill="#c9b595" />
      ))}
      <circle cx="190" cy="98" r="17" fill={SAGE} />
      <path d="M181 98 l6 7 l12 -14" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  investiq: (
    <>
      <Ground sky={SKY} far="#9fb3b8" land="#a9bd86" />
      <path d="M34 104 C 46 58, 100 34, 196 26" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      {[[70, 88], [106, 74], [138, 66], [118, 96], [166, 58], [88, 60]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={CREAM} stroke={INK} strokeWidth="2" />
      ))}
      <circle cx="100" cy="48" r="8" fill={RUST} />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx="198" cy={112 - i * 8} rx="19" ry="6" fill={GOLD} stroke={INK} strokeWidth="2" />
      ))}
    </>
  ),
  pixie: (
    <>
      <Ground sky="#e9d3ea" far="#b6a4bf" land="#93ab74" />
      <path d="M48 100 Q 84 84 120 100 V56 Q 84 40 48 56 Z" fill={CREAM} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M192 100 Q 156 84 120 100 V56 Q 156 40 192 56 Z" fill={CREAM} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {[66, 76].map((y) => (
        <path key={y} d={`M60 ${y} q 24 -9 48 0 M132 ${y} q 24 -9 48 0`} fill="none" stroke="#c9b595" strokeWidth="3" strokeLinecap="round" />
      ))}
      <path d="M140 18 h50 a8 8 0 0 1 8 8 v12 a8 8 0 0 1 -8 8 h-30 l-12 10 v-10 h-8 a8 8 0 0 1 -8 -8 V26 a8 8 0 0 1 8 -8 Z" fill={RUST} />
      {[150, 165, 180].map((x) => (
        <circle key={x} cx={x} cy="32" r="3.5" fill={CREAM} />
      ))}
    </>
  ),
  krushiunnati: (
    <>
      <Ground sky="#cfe3ea" far="#9fbf88" land="#a9754a" />
      <circle cx="190" cy="34" r="19" fill={GOLD} />
      {[-90, -45, 0, 45, 90].map((dx) => (
        <path key={dx} d={`M${120 + dx * 0.45} 104 L ${120 + dx * 1.5} 132`} stroke="#8a5f36" strokeWidth="5" strokeLinecap="round" />
      ))}
      {[52, 96, 140].map((x, i) => (
        <g key={x} transform={`translate(${x} ${104 - (i === 1 ? 8 : 0)})`}>
          <path d="M0 6 V-24" stroke="#4f6b45" strokeWidth="4" strokeLinecap="round" />
          <path d="M0 -12 C -18 -14, -20 -32, -18 -34 C -4 -32, 0 -22, 0 -12 Z" fill={SAGE} />
          <path d="M0 -20 C 18 -22, 20 -40, 18 -42 C 4 -40, 0 -30, 0 -20 Z" fill="#647f5b" />
        </g>
      ))}
    </>
  ),
  scholarship: (
    <>
      <Ground sky="#f6dfb3" far="#c3b294" land="#8fa872" />
      <path d="M44 52 L 84 30 L 124 52 Z" fill={RUST} />
      <rect x="46" y="52" width="76" height="7" fill={INK} />
      {[52, 74, 96].map((x) => (
        <rect key={x} x={x} y="59" width="14" height="44" fill={CREAM} />
      ))}
      <rect x="40" y="103" width="88" height="9" rx="2" fill={WOOD} />
      {[150, 170, 190].map((x, i) => (
        <rect key={x} x={x} y={i % 2 ? 68 : 76} width="28" height="18" rx="9" fill="none" stroke={INK} strokeWidth="4.5" />
      ))}
      <path d="M152 36 L 180 25 L 208 36 L 180 47 Z M 166 42 v10 q 14 8 28 0 v-10" fill={INK} />
    </>
  ),
  malware: (
    <>
      <Ground sky="#39385a" far="#4b4a6c" land="#3a4a38" />
      <circle cx="196" cy="30" r="12" fill="#f6e7c2" />
      {[[28, 22], [62, 40], [150, 18], [222, 58], [104, 16]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#fdf6e6" />
      ))}
      <rect x="54" y="34" width="50" height="80" rx="9" fill={CREAM} />
      <rect x="60" y="43" width="38" height="58" rx="3" fill="#2b3a44" />
      <circle cx="79" cy="70" r="9" fill={RUST} />
      <path d="M70 62 l-7 -6 M88 62 l7 -6 M68 72 h-7 M90 72 h7 M71 80 l-7 6 M87 80 l7 6" stroke={RUST} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M154 40 L 186 52 V 76 C 186 98 170 108 154 114 C 138 108 122 98 122 76 V 52 Z" fill={SAGE} stroke={CREAM} strokeWidth="3" />
      <path d="M140 76 l10 11 l18 -21" fill="none" stroke={CREAM} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "aarogya-sampark": (
    <>
      <Ground sky="#d9e7da" far="#a3bd9a" land="#8fa872" />
      <path d="M62 62 L 108 30 L 154 62 Z" fill={RUST} />
      <rect x="70" y="62" width="76" height="48" fill={CREAM} />
      <path d="M108 68 v22 M97 79 h22" stroke={RUST} strokeWidth="7" strokeLinecap="round" />
      <rect x="126" y="86" width="12" height="24" fill={WOOD} />
      <path d="M180 60 a16 16 0 0 1 22 0 M172 51 a28 28 0 0 1 38 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="191" cy="69" r="4" fill={INK} />
      <path d="M170 34 L 214 80" stroke={RUST} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};

export default function Emblem({ id }) {
  return (
    <svg viewBox="0 0 240 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {ART[id]}
    </svg>
  );
}
