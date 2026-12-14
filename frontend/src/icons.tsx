import type { SVGProps } from 'react'

export function BrandDropletIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 42 52" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="kpDropMain" x1="10" y1="4" x2="34" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6cf3ff" />
          <stop offset="48%" stopColor="#1bc4f5" />
          <stop offset="100%" stopColor="#0465b8" />
        </linearGradient>
        <linearGradient id="kpDropInner" x1="14" y1="16" x2="28" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8fdff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#46e0ff" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        d="M21 2.5C21 2.5 5 21.6 5 33.4C5 42.3 12.16 49.5 21 49.5C29.84 49.5 37 42.3 37 33.4C37 21.6 21 2.5 21 2.5Z"
        fill="url(#kpDropMain)"
      />
      <path
        d="M15.4 24.5C12.2 29.2 11.4 35.8 14.9 40.4C16.7 42.8 19.7 44 22.8 43.6C18.3 42.4 15.8 38.2 16.4 33.1C16.8 29.7 17.6 26.9 18.8 24.1C17.6 23.6 16.2 23.4 15.4 24.5Z"
        fill="url(#kpDropInner)"
      />
      <circle cx="27.2" cy="37.2" r="2.3" fill="#b4f7ff" fillOpacity="0.72" />
    </svg>
  )
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12.04 2C6.53 2 2.05 6.48 2.05 11.99C2.05 13.75 2.51 15.47 3.39 16.99L2 22L7.15 20.65C8.62 21.45 10.31 21.88 12.04 21.88C17.55 21.88 22.03 17.4 22.03 11.89C22.03 9.22 20.99 6.71 19.1 4.82C17.22 2.94 14.71 2 12.04 2ZM12.05 20.2C10.56 20.2 9.1 19.8 7.83 19.04L7.53 18.86L4.47 19.66L5.29 16.68L5.09 16.36C4.26 15.05 3.82 13.54 3.82 11.99C3.82 7.45 7.51 3.76 12.05 3.76C14.25 3.76 16.32 4.62 17.87 6.17C19.42 7.73 20.28 9.79 20.27 11.99C20.27 16.53 16.58 20.2 12.05 20.2ZM16.56 14.03C16.31 13.91 15.1 13.31 14.87 13.23C14.65 13.15 14.48 13.11 14.32 13.36C14.16 13.61 13.68 14.17 13.54 14.33C13.39 14.5 13.25 14.52 13 14.39C12.75 14.27 11.95 14 11.01 13.16C10.27 12.5 9.78 11.69 9.63 11.44C9.49 11.19 9.61 11.06 9.74 10.94C9.85 10.83 9.99 10.65 10.11 10.5C10.23 10.36 10.28 10.25 10.36 10.09C10.44 9.92 10.4 9.78 10.34 9.65C10.28 9.53 9.78 8.31 9.57 7.82C9.37 7.34 9.17 7.41 9.02 7.4L8.55 7.39C8.38 7.39 8.12 7.45 7.89 7.7C7.66 7.95 7.03 8.54 7.03 9.75C7.03 10.97 7.91 12.14 8.03 12.3C8.16 12.47 9.77 14.96 12.25 16.03C12.84 16.28 13.3 16.43 13.66 16.55C14.25 16.74 14.79 16.71 15.22 16.65C15.69 16.58 16.68 16.05 16.89 15.47C17.09 14.9 17.09 14.4 17.03 14.3C16.97 14.19 16.81 14.15 16.56 14.03Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function HeroLeafAccent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="kpLeafGrad" x1="4" y1="30" x2="32" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#32b548" />
          <stop offset="55%" stopColor="#7de342" />
          <stop offset="100%" stopColor="#bcf668" />
        </linearGradient>
      </defs>
      <path
        d="M6.5 29.5C5.2 21.5 8.8 13.3 15.8 8.8C21.3 5.3 27.9 4.5 32.5 5.2C32.3 11.4 30.2 18.6 25.1 23.6C20.2 28.4 13.1 30.2 6.5 29.5Z"
        fill="url(#kpLeafGrad)"
      />
      <path
        d="M5.5 31C11 24.4 17.2 18.3 26.8 11.6"
        stroke="#e8ffd1"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
    </svg>
  )
}

export function TechnicianIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12.5 14.5C12.5 10.4 15.8 7.5 20 7.5C24.2 7.5 27.5 10.4 27.5 14.5" />
      <path d="M10.5 14.5H31" />
      <path d="M14.2 14.5V17.4C14.2 20.7 16.8 23.3 20 23.3C23.2 23.3 25.8 20.7 25.8 17.4V14.5" />
      <path d="M9.5 33.5C9.5 28.5 14.1 25.5 20 25.5C25.9 25.5 30.5 28.5 30.5 33.5" />
      <path d="M17.2 26L20 30L22.8 26" />
    </svg>
  )
}
