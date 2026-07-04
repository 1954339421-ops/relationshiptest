"use client";

/**
 * 8 Archetype SVG illustrations — hand-drawn, warm pastel, each with distinct character.
 */
export function ArchetypeIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "gardener": return <GardenerIcon className={className} />;
    case "moon-collector": return <MoonCollectorIcon className={className} />;
    case "kite": return <KiteIcon className={className} />;
    case "wind-chime": return <WindChimeIcon className={className} />;
    case "postcard": return <PostcardIcon className={className} />;
    case "season-walker": return <SeasonWalkerIcon className={className} />;
    case "weaver": return <WeaverIcon className={className} />;
    case "archivist": return <ArchivistIcon className={className} />;
    default: return <GardenerIcon className={className} />;
  }
}

function GardenerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Pot */}
      <path d="M32 75 L35 58 L65 58 L68 75Z" fill="#D4B896" opacity="0.5" stroke="#C4A882" strokeWidth="1.5" />
      {/* Plant stem */}
      <path d="M50 58 Q48 40 50 25" stroke="#A8C898" strokeWidth="2.5" strokeLinecap="round" />
      {/* Leaves */}
      <ellipse cx="38" cy="42" rx="10" ry="5" fill="#B8D8B0" opacity="0.5" transform="rotate(-35 38 42)" />
      <ellipse cx="62" cy="38" rx="9" ry="4.5" fill="#C0DCB8" opacity="0.5" transform="rotate(30 62 38)" />
      <ellipse cx="45" cy="30" rx="8" ry="4" fill="#B8D8B0" opacity="0.45" transform="rotate(-20 45 30)" />
      {/* Flower */}
      <circle cx="50" cy="22" r="7" fill="#F6A8B8" opacity="0.5" />
      <circle cx="46" cy="19" r="4" fill="#FFB8C8" opacity="0.4" />
      <circle cx="54" cy="20" r="3.5" fill="#FFB8C8" opacity="0.4" />
      <circle cx="50" cy="22" r="2.5" fill="#FFD4B8" opacity="0.6" />
      {/* Water drops */}
      <ellipse cx="40" cy="68" rx="1.5" ry="3" fill="#B8D8F0" opacity="0.5" />
      <ellipse cx="58" cy="65" rx="1.5" ry="3" fill="#B8D8F0" opacity="0.5" />
    </svg>
  );
}

function MoonCollectorIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Crescent moon */}
      <path d="M45 20 Q60 15 65 30 Q70 50 55 60 Q40 70 30 55 Q20 40 35 25 Q38 20 45 20Z" fill="#D4C8E8" opacity="0.5" stroke="#C4B8D8" strokeWidth="1.5" />
      {/* Stars around */}
      <text x="25" y="15" fontSize="7" fill="#D4B8E8" opacity="0.5">✦</text>
      <text x="68" y="18" fontSize="5" fill="#D4B8E8" opacity="0.4">✧</text>
      <text x="72" y="50" fontSize="6" fill="#D4B8E8" opacity="0.45">✦</text>
      <text x="20" y="55" fontSize="5" fill="#D4B8E8" opacity="0.4">✧</text>
      <text x="35" y="72" fontSize="6" fill="#D4B8E8" opacity="0.35">✦</text>
      {/* Small jar collecting stars */}
      <rect x="58" y="62" width="16" height="20" rx="4" fill="#FFF8F6" opacity="0.6" stroke="#D4B8A8" strokeWidth="1" />
      <text x="63" y="76" fontSize="8" fill="#D4B8E8" opacity="0.5">✦</text>
    </svg>
  );
}

function KiteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Sky gradient feel */}
      <ellipse cx="50" cy="40" rx="35" ry="25" fill="#D4E8F8" opacity="0.2" />
      {/* Kite diamond */}
      <path d="M50 20 L68 45 L50 65 L32 45Z" fill="#F6C8B8" opacity="0.5" stroke="#E8A898" strokeWidth="1.5" />
      {/* Kite cross strings */}
      <line x1="50" y1="20" x2="50" y2="65" stroke="#E8A898" strokeWidth="0.8" opacity="0.6" />
      <line x1="32" y1="45" x2="68" y2="45" stroke="#E8A898" strokeWidth="0.8" opacity="0.6" />
      {/* Kite tail */}
      <path d="M50 65 Q55 72 48 78 Q52 83 46 88" stroke="#E8A898" strokeWidth="1.2" fill="none" opacity="0.5" />
      {/* Tail bows */}
      <ellipse cx="53" cy="73" rx="3" ry="1.5" fill="#FFD4B8" opacity="0.5" />
      <ellipse cx="48" cy="82" rx="3" ry="1.5" fill="#D4B8E8" opacity="0.5" />
      {/* Wind lines */}
      <path d="M20 30 Q30 28 40 28" stroke="#D4E8F8" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M15 38 Q28 35 42 35" stroke="#D4E8F8" strokeWidth="0.8" fill="none" opacity="0.4" />
      {/* Cloud */}
      <ellipse cx="22" cy="22" rx="12" ry="6" fill="white" opacity="0.4" />
    </svg>
  );
}

function WindChimeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Top bar */}
      <line x1="30" y1="25" x2="70" y2="25" stroke="#C4A882" strokeWidth="2.5" strokeLinecap="round" />
      {/* Hanging strings */}
      <line x1="38" y1="25" x2="38" y2="65" stroke="#C4A882" strokeWidth="0.8" opacity="0.6" />
      <line x1="50" y1="25" x2="50" y2="55" stroke="#C4A882" strokeWidth="0.8" opacity="0.6" />
      <line x1="62" y1="25" x2="62" y2="60" stroke="#C4A882" strokeWidth="0.8" opacity="0.6" />
      {/* Chime bells */}
      <ellipse cx="38" cy="70" rx="6" ry="7" fill="#F6D8B8" opacity="0.5" stroke="#E8C8A8" strokeWidth="1.2" />
      <ellipse cx="50" cy="58" rx="6" ry="7" fill="#D4B8E8" opacity="0.5" stroke="#C8A8D8" strokeWidth="1.2" />
      <ellipse cx="62" cy="65" rx="6" ry="7" fill="#B8D8E0" opacity="0.5" stroke="#A8C8D0" strokeWidth="1.2" />
      {/* Motion lines */}
      <path d="M72 35 Q78 38 76 45" stroke="#D4D0D0" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M74 48 Q80 52 78 58" stroke="#D4D0D0" strokeWidth="0.8" fill="none" opacity="0.35" />
      {/* Sparkles for sound */}
      <text x="70" y="28" fontSize="5" fill="#F6A8B8" opacity="0.4">♪</text>
      <text x="25" y="45" fontSize="4" fill="#D4B8E8" opacity="0.35">♫</text>
    </svg>
  );
}

function PostcardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Envelope/postcard */}
      <rect x="20" y="28" width="55" height="40" rx="3" fill="#FFF8F6" stroke="#D4B8A8" strokeWidth="1.5" opacity="0.85" />
      {/* Stamp */}
      <rect x="58" y="32" width="12" height="14" rx="1" fill="#F6A8B8" opacity="0.35" stroke="#F6A8B8" strokeWidth="0.8" />
      <text x="62" y="42" fontSize="6" fill="#F6A8B8" opacity="0.5">♥</text>
      {/* Address lines */}
      <line x1="28" y1="42" x2="50" y2="42" stroke="#E8D5C8" strokeWidth="1.5" />
      <line x1="28" y1="48" x2="44" y2="48" stroke="#E8D5C8" strokeWidth="1.5" />
      <line x1="28" y1="54" x2="48" y2="54" stroke="#E8D5C8" strokeWidth="1.5" />
      {/* Small flower sticker */}
      <circle cx="28" cy="36" r="4" fill="#FFD4B8" opacity="0.5" />
      <circle cx="28" cy="36" r="2" fill="#F6A8B8" opacity="0.5" />
      {/* Washi tape corner */}
      <rect x="18" y="28" width="14" height="3" rx="0.5" fill="#D4E8F0" opacity="0.5" transform="rotate(-30 25 29)" />
      {/* Sparkle */}
      <text x="75" y="24" fontSize="6" fill="#F6A8B8" opacity="0.4">✧</text>
    </svg>
  );
}

function SeasonWalkerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Path / road */}
      <path d="M15 75 Q35 65 50 68 Q65 71 85 62" stroke="#D4B896" strokeWidth="2" fill="none" opacity="0.5" />
      {/* Person walking */}
      <circle cx="42" cy="52" r="6" fill="#D4B8E8" opacity="0.5" />
      <line x1="42" y1="58" x2="42" y2="68" stroke="#C4A8D8" strokeWidth="2" />
      <line x1="42" y1="62" x2="34" y2="58" stroke="#C4A8D8" strokeWidth="1.5" />
      <line x1="42" y1="62" x2="50" y2="56" stroke="#C4A8D8" strokeWidth="1.5" />
      {/* Four seasons symbols along path */}
      {/* Spring — flower */}
      <circle cx="25" cy="58" r="3" fill="#F6A8B8" opacity="0.5" />
      {/* Summer — sun */}
      <circle cx="60" cy="52" r="4" fill="#FFD4B8" opacity="0.5" />
      {/* Autumn — leaf */}
      <ellipse cx="78" cy="58" rx="3.5" ry="2" fill="#E8C898" opacity="0.5" transform="rotate(-20 78 58)" />
      {/* Winter — snowflake (top left as memory) */}
      <text x="12" y="62" fontSize="6" fill="#D4E8F0" opacity="0.5">❄</text>
      {/* Small trees / scenery */}
      <ellipse cx="20" cy="50" rx="10" ry="8" fill="#D8E8D0" opacity="0.25" />
      <ellipse cx="80" cy="48" rx="8" ry="6" fill="#D8E8D0" opacity="0.2" />
    </svg>
  );
}

function WeaverIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Connecting lines between nodes */}
      <line x1="30" y1="30" x2="50" y2="20" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="30" y1="30" x2="20" y2="55" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="30" y1="30" x2="55" y2="60" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="50" y1="20" x2="70" y2="35" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="50" y1="20" x2="80" y2="55" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="20" y1="55" x2="55" y2="60" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="70" y1="35" x2="80" y2="55" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      <line x1="55" y1="60" x2="80" y2="55" stroke="#F0C8A0" strokeWidth="1.5" opacity="0.5" />
      {/* Nodes (people) */}
      <circle cx="30" cy="30" r="7" fill="#F6A8B8" opacity="0.4" stroke="#F6A8B8" strokeWidth="1.2" />
      <circle cx="50" cy="20" r="7" fill="#D4B8E8" opacity="0.4" stroke="#D4B8E8" strokeWidth="1.2" />
      <circle cx="20" cy="55" r="7" fill="#B8D8E0" opacity="0.4" stroke="#B8D8E0" strokeWidth="1.2" />
      <circle cx="55" cy="60" r="7" fill="#FFD4B8" opacity="0.4" stroke="#FFD4B8" strokeWidth="1.2" />
      <circle cx="70" cy="35" r="7" fill="#D8E8D0" opacity="0.4" stroke="#D8E8D0" strokeWidth="1.2" />
      <circle cx="80" cy="55" r="7" fill="#F6C8D0" opacity="0.4" stroke="#F6C8D0" strokeWidth="1.2" />
      {/* Smiley faces on nodes */}
      <text x="27" y="33" fontSize="6" fill="#5E4B4B" opacity="0.4">•</text>
      <text x="47" y="23" fontSize="6" fill="#5E4B4B" opacity="0.4">•</text>
    </svg>
  );
}

function ArchivistIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Bookshelf */}
      <rect x="12" y="15" width="70" height="4" rx="1" fill="#C4A882" opacity="0.5" />
      <rect x="12" y="50" width="70" height="4" rx="1" fill="#C4A882" opacity="0.5" />
      <rect x="12" y="78" width="70" height="4" rx="1" fill="#C4A882" opacity="0.5" />
      {/* Books row 1 */}
      <rect x="18" y="20" width="8" height="29" rx="1" fill="#F6A8B8" opacity="0.4" />
      <rect x="28" y="24" width="7" height="25" rx="1" fill="#D4B8E8" opacity="0.4" />
      <rect x="37" y="22" width="9" height="27" rx="1" fill="#B8D8E0" opacity="0.4" />
      <rect x="48" y="25" width="6" height="24" rx="1" fill="#FFD4B8" opacity="0.4" />
      <rect x="56" y="21" width="8" height="28" rx="1" fill="#D8E8D0" opacity="0.4" />
      <rect x="66" y="23" width="7" height="26" rx="1" fill="#F6C8D0" opacity="0.4" />
      {/* Books row 2 */}
      <rect x="18" y="55" width="7" height="22" rx="1" fill="#D8E8D0" opacity="0.4" />
      <rect x="27" y="57" width="9" height="20" rx="1" fill="#F6A8B8" opacity="0.4" />
      <rect x="38" y="54" width="6" height="23" rx="1" fill="#D4B8E8" opacity="0.4" />
      <rect x="46" y="56" width="8" height="21" rx="1" fill="#FFD4B8" opacity="0.4" />
      <rect x="56" y="55" width="7" height="22" rx="1" fill="#B8D8E0" opacity="0.4" />
      {/* Photo album on bottom */}
      <rect x="22" y="68" width="14" height="9" rx="1.5" fill="#FFF8F6" stroke="#D4B8A8" strokeWidth="1" opacity="0.7" />
      {/* Small heart on album */}
      <text x="27" y="75" fontSize="5" fill="#F6A8B8" opacity="0.5">♥</text>
      {/* Sparkle */}
      <text x="82" y="22" fontSize="7" fill="#F6A8B8" opacity="0.4">✦</text>
    </svg>
  );
}
