"use client";

/**
 * Hero illustration — A warm, hand-drawn style scene:
 * Two people sitting under a tree, gentle pastel watercolor feel.
 */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Ground — soft watercolor blob */}
      <ellipse cx="150" cy="175" rx="120" ry="18" fill="#E8D5C8" opacity="0.5" />

      {/* Tree trunk */}
      <path
        d="M140 110 Q138 140 135 165"
        stroke="#C4A882"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M140 120 Q130 140 128 155"
        stroke="#C4A882"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tree canopy — soft overlapping circles */}
      <circle cx="140" cy="90" r="35" fill="#B8D4B8" opacity="0.4" />
      <circle cx="115" cy="100" r="28" fill="#A8C8A8" opacity="0.35" />
      <circle cx="165" cy="95" r="30" fill="#C8DCC8" opacity="0.4" />
      <circle cx="130" cy="80" r="25" fill="#C0D8C0" opacity="0.35" />

      {/* Person 1 (left) — sitting, gardening */}
      <circle cx="115" cy="148" r="8" fill="#F6A8B8" opacity="0.6" />
      <ellipse cx="115" cy="163" rx="7" ry="5" fill="#F6A8B8" opacity="0.4" />
      {/* Small flower they're tending */}
      <circle cx="135" cy="162" r="3" fill="#FFD4B8" opacity="0.7" />
      <line x1="135" y1="165" x2="135" y2="172" stroke="#C4A882" strokeWidth="1" />
      <ellipse cx="135" cy="170" rx="2.5" ry="1.5" fill="#D8E8D0" opacity="0.6" />

      {/* Person 2 (right) — sitting with a book/letter */}
      <circle cx="170" cy="148" r="8" fill="#D4B8E8" opacity="0.6" />
      <ellipse cx="170" cy="163" rx="7" ry="5" fill="#D4B8E8" opacity="0.4" />
      {/* Small book/letter */}
      <rect x="163" y="155" width="7" height="5" rx="0.5" fill="#FFF8F6" opacity="0.8" />

      {/* Heart between them */}
      <path
        d="M142 150 Q142 146 145 146 Q148 146 148 150 Q148 153 145 156 Q142 153 142 150Z"
        fill="#F6A8B8"
        opacity="0.5"
      />

      {/* Floating leaves / petals */}
      <ellipse cx="95" cy="95" rx="3" ry="1.5" fill="#D8E8D0" opacity="0.4" transform="rotate(-20 95 95)" />
      <ellipse cx="180" cy="85" rx="3" ry="1.5" fill="#FFD4B8" opacity="0.4" transform="rotate(15 180 85)" />
      <ellipse cx="155" cy="105" rx="2.5" ry="1.2" fill="#F6A8B8" opacity="0.35" transform="rotate(-10 155 105)" />

      {/* Small clouds */}
      <ellipse cx="60" cy="50" rx="20" ry="8" fill="white" opacity="0.3" />
      <ellipse cx="240" cy="40" rx="18" ry="7" fill="white" opacity="0.25" />
      <ellipse cx="250" cy="45" rx="12" ry="5" fill="white" opacity="0.25" />

      {/* Small stars/sparkles */}
      <text x="80" y="75" fontSize="6" opacity="0.3">✦</text>
      <text x="200" y="70" fontSize="5" opacity="0.25">✧</text>
      <text x="160" y="55" fontSize="4" opacity="0.3">✦</text>
    </svg>
  );
}
