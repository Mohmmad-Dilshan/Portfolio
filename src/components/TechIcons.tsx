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
      <path d="M12 18C10 13 11 9 14 7" stroke="#F97316" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      <path d="M52 24C55 20 55 15 53 11" stroke="#F97316" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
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
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="12" cy="12" r="10" fill="#0F172A" />
          <path
            d="M8.6 16.2V7.8l7.9 10.1a9.9 9.9 0 0 1-1.35.9L9.8 11.4v4.8H8.6Zm6.8-8.4h1.2v5.4l-1.2-1.5V7.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#FACC15" />
          <path
            d="M11.6 15.8c0 1.55-.9 2.35-2.3 2.35-1.15 0-1.9-.55-2.3-1.35l1.3-.8c.25.45.5.75 1 .75.5 0 .8-.2.8-.95v-5.1h1.5v5.1Zm6.6.15c0 1.4-1.05 2.2-2.75 2.2-1.3 0-2.25-.55-2.75-1.45l1.3-.8c.35.55.8.85 1.45.85.65 0 1.05-.3 1.05-.7 0-.45-.35-.65-1.25-.95l-.45-.15c-1.3-.4-2.05-1-2.05-2.15 0-1.25.95-2.1 2.45-2.1 1.1 0 1.9.4 2.45 1.2l-1.25.8c-.3-.45-.65-.65-1.2-.65-.55 0-.85.25-.85.6 0 .4.3.6 1.15.9l.45.15c1.5.45 2.3 1.05 2.3 2.2Z"
            fill="#0F172A"
          />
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
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#16A34A]" fill="currentColor">
          <path d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2Zm0 2.3 6.5 3.75v7.5L12 19.5l-6.5-3.75v-7.5L12 4.5Zm-.8 4.3v5.4c0 .55-.35.85-.95.85-.4 0-.75-.15-1-.45l-.95 1.15c.5.55 1.15.85 2 .85 1.5 0 2.45-.85 2.45-2.3V8.8H11.2Zm5.6 1.9c-1.15 0-1.95.55-1.95 1.45 0 .85.6 1.25 1.7 1.5l.6.15c.55.15.75.3.75.6 0 .35-.35.55-.9.55-.65 0-1.15-.2-1.5-.6l-.85 1.1c.55.5 1.35.8 2.35.8 1.35 0 2.35-.65 2.35-1.65 0-.85-.55-1.35-1.65-1.6l-.6-.15c-.55-.15-.75-.25-.75-.5 0-.3.3-.5.75-.5.55 0 1 .2 1.35.5l.8-1.05c-.45-.4-1.1-.6-2.1-.6Z" />
        </svg>
      );
    case "Express.js":
      return (
        <span className="font-mono text-xs font-extrabold tracking-tight text-[#0F172A]">
          ex
        </span>
      );
    case "PHP":
      return (
        <span className="font-mono text-xs font-extrabold tracking-tight text-[#4F46E5]">
          php
        </span>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#4F46E5]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" />
          <path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />
        </svg>
      );
    case "MySQL":
      return (
        <span className="font-mono text-[11px] font-extrabold text-[#0284C7]">
          SQL
        </span>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#15803D]" fill="currentColor">
          <path d="M12 2.5C12 2.5 7 7.8 7 13.2c0 3.25 2.05 5.85 4.4 6.55V22h1.2v-2.25c2.35-.7 4.4-3.3 4.4-6.55C17 7.8 12 2.5 12 2.5Zm0 14.9c-.4 0-.7-.15-.7-.45V8.6c0-.3.3-.55.7-.55s.7.25.7.55v8.35c0 .3-.3.45-.7.45Z" />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#10B981]" fill="currentColor">
          <path d="M13.6 21.3c-.55.7-1.65.3-1.65-.58v-6.95h6.7c1.1 0 1.72 1.26 1.03 2.13L13.6 21.3ZM10.4 2.7c.55-.7 1.65-.3 1.65.58v6.95h-6.7c-1.1 0-1.72-1.26-1.03-2.13L10.4 2.7Z" />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#F59E0B]" fill="currentColor">
          <path d="M4.5 18.2 7.2 4.1c.15-.75 1.15-.9 1.5-.25l2.7 5.1 2.9-2.85c.5-.5 1.35-.25 1.5.45l3.7 11.65L12 22l-7.5-3.8Z" />
        </svg>
      );
    case "Git & GitHub":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#0F172A]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M6 8.5v7M18 8.5c0 4.5-6 4-12 7" />
        </svg>
      );
    case "Cloudflare":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#F97316]" fill="currentColor">
          <path d="M17.5 18H7a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 17.2 8.7 3.8 3.8 0 0 1 17.5 18Z" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M8.5 4h3.5v4H8.5a2 2 0 1 1 0-4Z" fill="#F24E1E" />
          <path d="M12 4h3.5a2 2 0 1 1 0 4H12V4Z" fill="#FF7262" />
          <path d="M8.5 8H12v4H8.5a2 2 0 1 1 0-4Z" fill="#A259FF" />
          <circle cx="14" cy="10" r="2" fill="#1ABCFE" />
          <path d="M8.5 12H12v4a2 2 0 1 1-3.5-1.3V12Z" fill="#0ACF83" />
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
