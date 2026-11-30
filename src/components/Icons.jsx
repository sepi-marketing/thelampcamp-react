import React from 'react';
import { img } from '../lib/media.js';

// Brand icons (not in lucide).
export const Facebook = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" /></svg>
);
export const Instagram = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" /></svg>
);
export const socialIcon = { Facebook, Instagram };

// Amenity icon from the original SVG uploads, recoloured with CSS mask so it can take the theme colour.
export function AmenityIcon({ k, className = '' }) {
  const src = img(k).src;
  return <span className={`amenity-icon ${className}`} aria-hidden="true" style={{ WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` }} />;
}

// Decorative ocean wave divider.
export function Wave({ className = '', flip = false }) {
  return (
    <svg className={`wave ${flip ? 'wave--flip' : ''} ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 64c120-28 240-42 360-28s240 56 360 56 240-42 360-56 240 0 360 28v56H0z" />
    </svg>
  );
}
