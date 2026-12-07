/* Original Baroque ornaments drawn in SVG: a radiant sun (the Sun King's
   emblem) and a scrolled divider. */

export const SunEmblem = ({ className = '' }: { className?: string }) => {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="gilt" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fff1c2" />
          <stop offset="45%" stopColor="#e0bd5c" />
          <stop offset="100%" stopColor="#8a6420" />
        </radialGradient>
      </defs>
      <g className="sun-rays" fill="url(#gilt)">
        {rays.map((deg, i) =>
          i % 2 === 0 ? (
            <path key={deg} d="M57 34 L60 4 L63 34 Z" transform={`rotate(${deg} 60 60)`} />
          ) : (
            <path
              key={deg}
              d="M59 36 C55 28 65 22 60 10 C66 20 58 28 61 36 Z"
              transform={`rotate(${deg} 60 60)`}
            />
          ),
        )}
      </g>
      <circle cx="60" cy="60" r="24" fill="url(#gilt)" stroke="#8a6420" strokeWidth="1" />
      <circle cx="60" cy="60" r="20" fill="none" stroke="#fff1c2" strokeOpacity="0.5" />
      {/* serene face */}
      <g fill="none" stroke="#6b4918" strokeWidth="1.3" strokeLinecap="round">
        <path d="M50 55 q3 -2.5 6 0" />
        <path d="M64 55 q3 -2.5 6 0" />
        <path d="M60 57 v6 q-1.5 1 -2.5 0.5" />
        <path d="M54 68 q6 4 12 0" />
      </g>
    </svg>
  );
};

export const Flourish = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 240 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M4 12 H92" />
    <path d="M236 12 H148" />
    <path d="M92 12 c6 0 8 -8 14 -8 c5 0 6 5 2 6 c-3 1 -4 -2 -2 -3" />
    <path d="M148 12 c-6 0 -8 -8 -14 -8 c-5 0 -6 5 -2 6 c3 1 4 -2 2 -3" />
    <path d="M92 12 c6 0 8 8 14 8 c5 0 6 -5 2 -6 c-3 -1 -4 2 -2 3" />
    <path d="M148 12 c-6 0 -8 8 -14 8 c-5 0 -6 -5 -2 -6 c3 -1 4 2 2 3" />
    <path d="M120 4 L128 12 L120 20 L112 12 Z" fill="currentColor" fillOpacity="0.35" />
    <circle cx="120" cy="12" r="1.8" fill="currentColor" />
  </svg>
);
