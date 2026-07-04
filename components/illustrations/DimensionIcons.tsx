"use client";

/**
 * Dimension SVG illustrations — hand-drawn, warm pastel style.
 */

export function InitiativeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Soil / ground */}
      <ellipse cx="40" cy="62" rx="22" ry="6" fill="#D4B896" opacity="0.4" />
      {/* Sprout stem */}
      <path d="M40 60 Q39 45 40 30" stroke="#A8C898" strokeWidth="2.5" strokeLinecap="round" />
      {/* Left leaf */}
      <ellipse cx="32" cy="38" rx="9" ry="5" fill="#B8D8B0" opacity="0.6" transform="rotate(-30 32 38)" />
      {/* Right leaf */}
      <ellipse cx="48" cy="42" rx="8" ry="4.5" fill="#C0DCB8" opacity="0.6" transform="rotate(25 48 42)" />
      {/* Small bud */}
      <circle cx="40" cy="28" r="5" fill="#F6A8B8" opacity="0.5" />
      {/* Sparkle */}
      <text x="52" y="25" fontSize="7" fill="#F6A8B8" opacity="0.4">✦</text>
    </svg>
  );
}

export function ExpressionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Speech bubble */}
      <path
        d="M25 20 Q25 12 40 12 Q55 12 55 20 L55 35 Q55 43 40 43 Q30 43 28 48 L25 43 Q20 43 20 38 L20 25 Q20 20 25 20Z"
        fill="#F6A8B8"
        opacity="0.25"
        stroke="#F6A8B8"
        strokeWidth="1.5"
      />
      {/* Heart inside bubble */}
      <path d="M37 24 Q37 21 40 21 Q43 21 43 24 Q43 26 40 30 Q37 26 37 24Z" fill="#F6A8B8" opacity="0.5" />
      {/* Small dots */}
      <circle cx="32" cy="32" r="1.5" fill="#D4B8E8" opacity="0.5" />
      <circle cx="46" cy="34" r="1.5" fill="#D4B8E8" opacity="0.5" />
      {/* Outside sparkles */}
      <text x="15" y="18" fontSize="6" fill="#FFD4B8" opacity="0.5">✦</text>
    </svg>
  );
}

export function RhythmIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Dove / bird body */}
      <ellipse cx="40" cy="38" rx="14" ry="9" fill="#D4E8F0" opacity="0.5" />
      {/* Wing */}
      <path d="M30 35 Q40 25 55 30" stroke="#B8D4E8" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Head */}
      <circle cx="55" cy="32" r="5" fill="#D4E8F0" opacity="0.6" />
      {/* Beak */}
      <path d="M59 31 L64 32 L59 33" fill="#F6A8B8" opacity="0.5" />
      {/* Eye */}
      <circle cx="57" cy="31" r="1" fill="#5E4B4B" opacity="0.4" />
      {/* Tail */}
      <path d="M26 38 Q20 35 22 40" stroke="#B8D4E8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Gentle wave line below */}
      <path d="M15 55 Q30 48 45 55 Q60 62 70 53" stroke="#C8D8E0" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
      {/* Sparkle */}
      <text x="60" y="22" fontSize="6" fill="#F6A8B8" opacity="0.4">✧</text>
    </svg>
  );
}

export function MemoryIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Notebook / journal */}
      <rect x="22" y="18" width="30" height="38" rx="3" fill="#FFF8F6" stroke="#D4B8A8" strokeWidth="1.5" opacity="0.8" />
      {/* Spine */}
      <line x1="22" y1="18" x2="22" y2="56" stroke="#D4B8A8" strokeWidth="2" />
      {/* Lines on page */}
      <line x1="28" y1="28" x2="46" y2="28" stroke="#E8D5C8" strokeWidth="1" />
      <line x1="28" y1="34" x2="44" y2="34" stroke="#E8D5C8" strokeWidth="1" />
      <line x1="28" y1="40" x2="46" y2="40" stroke="#E8D5C8" strokeWidth="1" />
      {/* Small heart on page */}
      <path d="M35 44 Q35 42 37 42 Q39 42 39 44 Q39 45 37 47 Q35 45 35 44Z" fill="#F6A8B8" opacity="0.5" />
      {/* Bookmark ribbon */}
      <path d="M47 18 L47 30 L43 27 L39 30 L39 18" fill="#F6A8B8" opacity="0.4" />
      {/* Flower decoration on cover */}
      <circle cx="37" cy="22" r="3" fill="#FFD4B8" opacity="0.6" />
      {/* Sparkle */}
      <text x="50" y="14" fontSize="6" fill="#F6A8B8" opacity="0.4">✦</text>
    </svg>
  );
}
