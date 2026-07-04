"use client";

/**
 * Decorative scrapbook elements — washi tape, paper clips, pushpins, stickers.
 * These are small SVG elements to sprinkle across the UI.
 */

/** Washi tape strip — pastel colored, slightly transparent */
export function WashiTape({
  color = "#F6A8B8",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 60 12" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="1" y="1" width="58" height="10" rx="2" fill={color} opacity="0.5" />
      <rect x="2" y="2" width="56" height="8" rx="1.5" fill={color} opacity="0.3" />
      {/* Slightly irregular edges */}
      <line x1="1" y1="2" x2="3" y2="1.5" stroke={color} strokeWidth="0.5" opacity="0.3" />
      <line x1="57" y1="10.5" x2="59" y2="10" stroke={color} strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}

/** Paper clip SVG */
export function PaperClip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M5 28 Q5 5 10 5 Q15 5 15 10 L15 22 Q15 27 12 27 Q9 27 9 24 L9 12"
        stroke="#C4B8A8"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Push pin SVG */
export function PushPin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Pin head */}
      <circle cx="12" cy="7" r="6" fill="#F6A8B8" opacity="0.6" />
      <circle cx="12" cy="7" r="4" fill="#F6A8B8" opacity="0.35" />
      {/* Pin point */}
      <line x1="12" y1="13" x2="12" y2="22" stroke="#C4B8A8" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="22" r="1" fill="#C4B8A8" opacity="0.6" />
    </svg>
  );
}

/** Decorative heart sticker */
export function StickerHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M15 25 Q8 18 8 13 Q8 8 12 8 Q15 8 15 12 Q15 8 18 8 Q22 8 22 13 Q22 18 15 25Z"
        fill="#F6A8B8"
        opacity="0.45"
        stroke="#F6A8B8"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Decorative star sticker */
export function StickerStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M12 2 L14.5 9.5 L22 11 L14.5 12.5 L12 20 L9.5 12.5 L2 11 L9.5 9.5Z"
        fill="#FFD4B8"
        opacity="0.5"
        stroke="#FFD4B8"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Decorative flower sticker */
export function StickerFlower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="12" r="4" fill="#F6A8B8" opacity="0.3" />
      <circle cx="12" cy="7" r="3" fill="#F6A8B8" opacity="0.35" />
      <circle cx="17" cy="10" r="3" fill="#F6A8B8" opacity="0.3" />
      <circle cx="17" cy="15" r="3" fill="#F6A8B8" opacity="0.3" />
      <circle cx="12" cy="18" r="3" fill="#F6A8B8" opacity="0.3" />
      <circle cx="7" cy="15" r="3" fill="#F6A8B8" opacity="0.3" />
      <circle cx="7" cy="9" r="3" fill="#F6A8B8" opacity="0.3" />
      <circle cx="12" cy="12" r="2.5" fill="#FFD4B8" opacity="0.6" />
    </svg>
  );
}

/** Paper texture overlay — subtle visible grain */
export function PaperTexture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <filter id="paper-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
      </defs>
      <rect width="400" height="400" fill="white" opacity="0.03" filter="url(#paper-noise)" />
    </svg>
  );
}

/** Watercolor blob — soft organic shape */
export function WatercolorBlob({
  color = "#F6A8B8",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <radialGradient id={`blob-grad-${color.replace("#", "")}`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="70%" stopColor={color} stopOpacity="0.08" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="100" rx="90" ry="85" fill={`url(#blob-grad-${color.replace("#", "")})`} />
    </svg>
  );
}

/** Decorative corner element — like a small hand-drawn flourish */
export function CornerFlourish({
  position = "tl",
  className,
}: {
  position?: "tl" | "tr" | "bl" | "br";
  className?: string;
}) {
  const rotate = position === "tr" ? 90 : position === "br" ? 180 : position === "bl" ? 270 : 0;
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <g transform={`rotate(${rotate} 20 20)`}>
        <path
          d="M5 25 Q8 15 15 10 Q22 5 30 5"
          stroke="#F6A8B8"
          strokeWidth="1.2"
          fill="none"
          opacity="0.4"
        />
        <circle cx="7" cy="23" r="1.5" fill="#F6A8B8" opacity="0.35" />
      </g>
    </svg>
  );
}
