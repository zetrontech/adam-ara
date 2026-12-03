import { useEffect, useState } from 'react'
import { W } from './data.js'

const TARGET = new Date(W.countdownTo).getTime()

const left = () => {
  const d = TARGET - Date.now()
  if (d <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(d / 864e5),
    hours: Math.floor((d % 864e5) / 36e5),
    minutes: Math.floor((d % 36e5) / 6e4),
    seconds: Math.floor((d % 6e4) / 1e3),
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function Countdown() {
  const [t, setT] = useState(left)
  useEffect(() => {
    const id = setInterval(() => setT(left()), 1000)
    return () => clearInterval(id)
  }, [])
  const tiles = [
    ['Days', t.days],
    ['Hours', t.hours],
    ['Mins', t.minutes],
    ['Secs', t.seconds],
  ]
  return (
    <div className="cd-card reveal" role="timer" aria-label="Countdown to the wedding">
      <div className="cd-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span>Countdown to our union</span>
      </div>
      <div className="cd-grid">
        {tiles.map(([label, v]) => (
          <div className="cd-tile" key={label}>
            <span className="cd-num">{pad(v)}</span>
            <span className="cd-label">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
