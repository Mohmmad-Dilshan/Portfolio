import type { SVGProps } from "react";

export function AppleWaveIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="waveSkin" x1="14" y1="8" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD97D" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="waveShade" x1="20" y1="20" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Subtle motion arcs */}
      <path d="M12 18C10 13 11 9 14 7" stroke="#F97316" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <path d="M52 24C55 20 55 15 53 11" stroke="#F97316" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      {/* Smooth 3D-style hand */}
      <path
        d="M21 31V15.5C21 13.6 22.6 12 24.5 12C26.4 12 28 13.6 28 15.5V27.5M28 26V11.5C28 9.6 29.6 8 31.5 8C33.4 8 35 9.6 35 11.5V27M35 27V13.5C35 11.6 36.6 10 38.5 10C40.4 10 42 11.6 42 13.5V29M42 29V19.5C42 17.6 43.6 16 45.5 16C47.4 16 49 17.6 49 19.5V37.5C49 47.2 41.2 55 31.5 55C23.5 55 17.2 49.8 15.1 42.3L12.6 33.4C12 31.4 13.2 29.3 15.2 28.8C17.1 28.3 19.1 29.4 19.7 31.3L21 35"
        fill="url(#waveSkin)"
      />
      <path
        d="M21 31V15.5C21 13.6 22.6 12 24.5 12C26.4 12 28 13.6 28 15.5V27.5M28 26V11.5C28 9.6 29.6 8 31.5 8C33.4 8 35 9.6 35 11.5V27M35 27V13.5C35 11.6 36.6 10 38.5 10C40.4 10 42 11.6 42 13.5V29M42 29V19.5C42 17.6 43.6 16 45.5 16C47.4 16 49 17.6 49 19.5V37.5C49 47.2 41.2 55 31.5 55C23.5 55 17.2 49.8 15.1 42.3L12.6 33.4C12 31.4 13.2 29.3 15.2 28.8C17.1 28.3 19.1 29.4 19.7 31.3L21 35"
        fill="url(#waveShade)"
        stroke="#D97706"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkillBrandIcon({ name }: { name: string }) {
  switch (name) {
    case "React 19":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#0EA5E9]" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#0F172A]" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 7.7 16.38L9.62 6.84A.75.75 0 0 0 8.25 7.3v9.45a.75.75 0 0 0 1.5 0V9.5l8.84 10.12A10 10 0 0 0 12 2Zm2.75 5.25a.75.75 0 0 0-.75.75v4.6l1.5 1.72V8a.75.75 0 0 0-.75-.75Z" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#16A34A]" fill="currentColor">
          <path d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2Zm0 2.3 6.5 3.75v7.5L12 19.5l-6.5-3.75v-7.5L12 4.5Zm-.8 4.3v5.4c0 .55-.35.85-.95.85-.4 0-.75-.15-1-.45l-.95 1.15c.5.55 1.15.85 2 .85 1.5 0 2.45-.85 2.45-2.3V8.8H11.2Zm5.6 1.9c-1.15 0-1.95.55-1.95 1.45 0 .85.6 1.25 1.7 1.5l.6.15c.55.15.75.3.75.6 0 .35-.35.55-.9.55-.65 0-1.15-.2-1.5-.6l-.85 1.1c.55.5 1.35.8 2.35.8 1.35 0 2.35-.65 2.35-1.65 0-.85-.55-1.35-1.65-1.6l-.6-.15c-.55-.15-.75-.25-.75-.5 0-.3.3-.5.75-.5.55 0 1 .2 1.35.5l.8-1.05c-.45-.4-1.1-.6-2.1-.6Z" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#2563EB]" fill="currentColor">
          <rect x="2" y="2" width="20" height="20" rx="4.5" />
          <path
            d="M12.2 11.4H9.9v7.1H8.1v-7.1H5.8V9.9h6.4v1.5Zm6.1 5c0 1.4-1.1 2.3-2.9 2.3-1.1 0-2.1-.35-2.75-.95l.85-1.25c.5.45 1.15.7 1.85.7.65 0 1.05-.25 1.05-.65 0-.4-.3-.6-1.2-.85l-.55-.15c-1.3-.35-2-.95-2-2.05 0-1.25 1.05-2.15 2.65-2.15.95 0 1.85.3 2.5.85l-.8 1.2c-.45-.35-1.05-.55-1.65-.55-.6 0-.95.2-.95.55 0 .35.3.55 1.15.8l.55.15c1.4.4 2.15 1 2.15 2.15Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#06B6D4]" fill="currentColor">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#4F46E5]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" />
          <path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#15803D]" fill="currentColor">
          <path d="M12 2.5C12 2.5 7 7.8 7 13.2c0 3.25 2.05 5.85 4.4 6.55V22h1.2v-2.25c2.35-.7 4.4-3.3 4.4-6.55C17 7.8 12 2.5 12 2.5Zm0 14.9c-.4 0-.7-.15-.7-.45V8.6c0-.3.3-.55.7-.55s.7.25.7.55v8.35c0 .3-.3.45-.7.45Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#0F172A]" fill="currentColor">
          <path d="M12 4L3 19.5h18L12 4Z" />
        </svg>
      );
  }
}
