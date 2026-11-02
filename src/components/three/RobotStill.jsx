/**
 * The painted version of the desk robot. This is what ships on phones,
 * under reduced motion, and anywhere WebGL is unavailable — the same
 * character, drawn flat, so no one gets an empty space where he stands.
 */
export default function RobotStill() {
  return (
    <svg viewBox="0 0 120 150" width="100%" height="100%" aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="140" rx="34" ry="6" fill="#4a3f35" opacity="0.22" />

      {/* feet */}
      <ellipse cx="48" cy="134" rx="11" ry="6" fill="#b07f4f" />
      <ellipse cx="72" cy="134" rx="11" ry="6" fill="#b07f4f" />

      {/* arms */}
      <g stroke="#e8714a" strokeWidth="9" strokeLinecap="round">
        <path d="M34 86 L 27 108" />
        <path d="M86 86 L 93 108" />
      </g>

      {/* body */}
      <rect x="34" y="72" width="52" height="60" rx="24" fill="#f3e3c6" />
      <path d="M34 96 A 26 26 0 0 0 60 132 L 60 96 Z" fill="#e6d2b0" opacity="0.5" />
      <circle cx="60" cy="100" r="11" fill="#8fa998" />
      <circle cx="60" cy="100" r="11" fill="none" stroke="#b07f4f" strokeWidth="2" />
      <circle cx="56.5" cy="96.5" r="3" fill="#fff" opacity="0.5" />

      {/* head */}
      <circle cx="60" cy="48" r="25" fill="#f3e3c6" />
      <path d="M35 48 A 25 25 0 0 1 56 23.5 L 56 48 Z" fill="#fff" opacity="0.35" />
      <path d="M43 50 A 17 17 0 0 1 77 50 L 77 56 A 17 17 0 0 1 43 56 Z" fill="#4a3f35" />
      <circle cx="52" cy="51" r="4" fill="#ffe6b4" />
      <circle cx="68" cy="51" r="4" fill="#ffe6b4" />

      {/* ears */}
      <circle cx="35" cy="48" r="6" fill="#e8714a" />
      <circle cx="85" cy="48" r="6" fill="#e8714a" />

      {/* antenna */}
      <path d="M60 23 L 60 11" stroke="#b07f4f" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="60" cy="9" r="4.4" fill="#e8714a" />
    </svg>
  );
}
