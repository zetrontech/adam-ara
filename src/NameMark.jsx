// Hero names in the client's reference style (2026-12-03): "Ara" with a heart flourish trailing to the right,
// "Adam" below it, offset right, and a small star divider underneath. No crown (client said no).
import { W } from './data.js'

export default function NameMark() {
  return (
    <div className="namemark reveal">
      <h1 className="nm-names" aria-label={`${W.bride} & ${W.groom}`}>
        <span className="nm-line nm-bride" aria-hidden="true">
          <span className="nm-word">{W.bride}</span>
          <svg className="nm-heart" viewBox="0 0 100 80" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {/* lead-in from the last letter, a heart, then a short swash (the hero art has a butterfly just beyond) */}
            <path d="M2 63 C20 64 38 60 54 50" />
            <path d="M54 50 C43 43 35 35 37 26 C39 18 50 17 54 26 C58 17 69 18 71 26 C73 35 65 43 54 50 Z" />
            <path d="M54 50 C66 58 80 61 92 55 C97 52 96 46 91 47" />
          </svg>
        </span>
        <span className="nm-line nm-groom" aria-hidden="true">
          <span className="nm-word">{W.groom}</span>
        </span>
      </h1>
      <svg className="nm-divider" viewBox="0 0 170 18" fill="none" aria-hidden="true">
        <path d="M6 9 H70 M100 9 H164" />
        <circle cx="4" cy="9" r="1.6" />
        <circle cx="166" cy="9" r="1.6" />
        <path className="nm-star" d="M85 1 L88 9 L85 17 L82 9 Z M75 9 L85 7 L95 9 L85 11 Z" />
      </svg>
    </div>
  )
}
