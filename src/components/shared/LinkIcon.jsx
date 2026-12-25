const ICONS = {
  email: (
    <>
      <rect x="1.5" y="3.5" width="17" height="13" rx="2.5" />
      <path d="M2.5 5.5 L10 11.5 L17.5 5.5" />
    </>
  ),
  linkedin: (
    <>
      <rect x="1.5" y="1.5" width="17" height="17" rx="3" />
      <path d="M5.6 8.4 V14.4 M5.6 5.6 V5.7" />
      <path d="M9.4 14.4 V8.4 M9.4 10.8 C 9.4 9.1 10.6 8.2 11.9 8.2 C 13.2 8.2 14.2 9 14.2 10.9 V14.4" />
    </>
  ),
  github: (
    <path d="M10 1.6 A 8.4 8.4 0 0 0 7.3 18 c0.4 0.1 0.6-0.2 0.6-0.4v-1.5c-2.3 0.5-2.8-1.1-2.8-1.1-0.4-1-0.9-1.2-0.9-1.2-0.8-0.5 0.1-0.5 0.1-0.5 0.8 0.1 1.3 0.9 1.3 0.9 0.7 1.3 1.9 0.9 2.4 0.7 0.1-0.5 0.3-0.9 0.5-1.1-1.8-0.2-3.8-0.9-3.8-4.1 0-0.9 0.3-1.7 0.9-2.3-0.1-0.2-0.4-1 0.1-2.2 0 0 0.7-0.2 2.3 0.9a7.9 7.9 0 0 1 4.2 0c1.6-1.1 2.3-0.9 2.3-0.9 0.5 1.2 0.2 2 0.1 2.2 0.6 0.6 0.9 1.4 0.9 2.3 0 3.2-2 3.9-3.8 4.1 0.3 0.3 0.6 0.8 0.6 1.6v2.4c0 0.2 0.2 0.5 0.6 0.4A8.4 8.4 0 0 0 10 1.6Z" />
  ),
  resume: (
    <>
      <path d="M5 1.8 H12 L16.2 6 V16.4 A1.8 1.8 0 0 1 14.4 18.2 H5 A1.8 1.8 0 0 1 3.2 16.4 V3.6 A1.8 1.8 0 0 1 5 1.8 Z" />
      <path d="M11.8 2 V6.2 H16 M6.6 10.2 H12.8 M6.6 13.6 H12.8" />
    </>
  ),
};

export default function LinkIcon({ id }) {
  const stroked = id !== "github";
  return (
    <svg
      viewBox="0 0 20 20"
      width="19"
      height="19"
      aria-hidden="true"
      focusable="false"
      fill={stroked ? "none" : "currentColor"}
      stroke={stroked ? "currentColor" : "none"}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[id]}
    </svg>
  );
}
