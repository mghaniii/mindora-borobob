const base = (className = 'w-5 h-5') => className

export function FireIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2.5c.5 2.4-.8 3.7-1.9 4.8C8.6 8.8 7 10.3 7 13a5 5 0 0 0 10 0c0-1.6-.6-2.8-1.4-3.9-.3 1-.9 1.6-1.6 2 .3-2.6-.9-5.8-2-8.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function SnowflakeIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2v20M4.2 6.5l15.6 11M4.2 17.5l15.6-11" />
      <path d="M12 6l2-2M12 6l-2-2M12 18l2 2M12 18l-2 2M6 9.2 4.5 8M6 9.2 4.6 11M18 14.8l1.5 1.2M18 14.8l1.4-1.2" />
    </svg>
  )
}

export function TimerIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13V9M9 2h6" />
    </svg>
  )
}

export function TrophyIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 3h12v2h3v3c0 2.5-2 4.5-4.3 4.9A6 6 0 0 1 13 16v2h3v3H8v-3h3v-2a6 6 0 0 1-3.7-3.1C5 12.5 3 10.5 3 8V5h3V3Zm0 4H5v1c0 1.3.8 2.4 2 2.8V7Zm12 0v3.8c1.2-.4 2-1.5 2-2.8V7h-2Z" />
    </svg>
  )
}

export function MedalIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 2h8l-2.2 4.4a4.5 4.5 0 1 1-3.6 0L8 2Zm4 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-3.6 7 2.4 6h2.4l1-3 1 3h2.4l2.4-6h-3l-2.2 5.4L12 14l-1.4 5.4L8.4 14H5.4Z" />
    </svg>
  )
}

export function BrainIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </svg>
  )
}

export function CrownIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7l4 4 5-6 5 6 4-4v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z" />
    </svg>
  )
}

export function CheckIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function LockIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export function RocketIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 15c-1.5 1.2-2 5-2 5s3.8-.5 5-2M12 15l-3-3c.8-2.4 2.2-4.4 4-6 3-2.6 6.5-3 7-3s0 4-3 7c-1.6 1.8-3.6 3.2-6 4Z" />
      <circle cx="15" cy="9" r="1.4" />
    </svg>
  )
}

export function HourglassIcon({ className }) {
  return (
    <svg className={base(className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 3h10M7 21h10M8 3v3l4 5 4-5V3M8 21v-3l4-5 4 5v3" />
    </svg>
  )
}
