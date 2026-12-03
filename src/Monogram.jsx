// Hero logo: two A's joined by an infinity loop that rises into a heart (client's reference, 2026-12-03).
// The letters use the page's Cormorant Garamond; the loop and heart are hand-drawn strokes.
// Where the loop crosses a letter, a thin paper-coloured gap (clipped to the letters) lets it read as passing over.
const LOOP = [
  // infinity across the two crossbars
  'M120 100 C132 82 170 79 180 95 C189 110 161 121 142 116 C132 113 126 107 120 100 C114 93 106 86 94 84 C72 80 51 90 60 104 C67 117 100 117 120 100',
  // tails
  'M60 104 C54 112 44 117 31 115',
  'M180 95 C186 89 197 86 209 88',
  // thread rising from the crossing into the heart, and the heart on the second A's apex
  'M120 100 C127 82 140 62 155 44',
  'M155 44 C145 37 136 29 139 21 C142 14 151 15 155 22 C159 15 168 14 171 21 C174 29 165 37 155 44 Z',
]
const Letters = () => (
  <>
    <text x="86" y="128">A</text>
    <text x="155" y="128">A</text>
  </>
)

export default function Monogram() {
  return (
    <svg className="monogram-logo" viewBox="0 0 240 150" role="img" aria-label="A A monogram">
      <defs>
        <clipPath id="mono-letters-clip" className="mono-letters"><Letters /></clipPath>
      </defs>
      <g className="mono-letters"><Letters /></g>
      <g className="mono-gap" clipPath="url(#mono-letters-clip)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {LOOP.map((d) => <path key={d} d={d} />)}
      </g>
      <g className="mono-flourish" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {LOOP.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  )
}
