import { useId } from 'react';

interface FourCrystalCrestProps {
  className?: string;
  decorative?: boolean;
}

export function FourCrystalCrest({
  className = 'h-9 w-9 shrink-0',
  decorative = true,
}: FourCrystalCrestProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bezelId = `${uid}-crest-bezel`;
  const goldId = `${uid}-crest-gold`;
  const earthId = `${uid}-orb-earth`;
  const fireId = `${uid}-orb-fire`;
  const waterId = `${uid}-orb-water`;
  const windId = `${uid}-orb-wind`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : 'Four Crystals of Cornelia crest'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={bezelId} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#264ac4" />
          <stop offset="100%" stopColor="#09133a" />
        </radialGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbe295" />
          <stop offset="50%" stopColor="#e6b83f" />
          <stop offset="100%" stopColor="#9c6e0e" />
        </linearGradient>
        <radialGradient id={earthId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </radialGradient>
        <radialGradient id={fireId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fecaca" />
          <stop offset="55%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
        <radialGradient id={waterId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
        <radialGradient id={windId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ccfbf1" />
          <stop offset="55%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#0f766e" />
        </radialGradient>
      </defs>

      {/* Outer Cornelian octagon bezel */}
      <polygon
        points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20"
        fill={`url(#${bezelId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="2.5"
      />
      <polygon
        points="22,8 42,8 56,22 56,42 42,56 22,56 8,42 8,22"
        fill="none"
        stroke="#c7d8ff"
        strokeWidth="1"
        strokeOpacity="0.65"
      />

      {/* Starlight cross rays behind the 4 crystals */}
      <line x1="32" y1="10" x2="32" y2="54" stroke="#f3c95b" strokeWidth="1" strokeOpacity="0.55" />
      <line x1="10" y1="32" x2="54" y2="32" stroke="#f3c95b" strokeWidth="1" strokeOpacity="0.55" />

      {/* Center Warrior of Light diamond */}
      <polygon
        points="32,26 38,32 32,38 26,32"
        fill={`url(#${goldId})`}
        stroke="#ffffff"
        strokeWidth="0.9"
      />

      {/* Top: Earth Crystal (Emerald) */}
      <circle cx="32" cy="18" r="7" fill={`url(#${earthId})`} stroke="#e6fffa" strokeWidth="1.1" />
      <circle cx="29.8" cy="15.8" r="2" fill="#ffffff" fillOpacity="0.7" />

      {/* Right: Fire Crystal (Crimson) */}
      <circle cx="46" cy="32" r="7" fill={`url(#${fireId})`} stroke="#fff5f5" strokeWidth="1.1" />
      <circle cx="43.8" cy="29.8" r="2" fill="#ffffff" fillOpacity="0.7" />

      {/* Bottom: Water Crystal (Sapphire) */}
      <circle cx="32" cy="46" r="7" fill={`url(#${waterId})`} stroke="#f0f9ff" strokeWidth="1.1" />
      <circle cx="29.8" cy="43.8" r="2" fill="#ffffff" fillOpacity="0.7" />

      {/* Left: Wind Crystal (Celadon) */}
      <circle cx="18" cy="32" r="7" fill={`url(#${windId})`} stroke="#f0fdfa" strokeWidth="1.1" />
      <circle cx="15.8" cy="29.8" r="2" fill="#ffffff" fillOpacity="0.7" />
    </svg>
  );
}
