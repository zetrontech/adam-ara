// Markup of the invitation. Wording comes from data.js.
import { W } from './data.js'
import Countdown from './Countdown.jsx'
import Monogram from './Monogram.jsx'

const Pin = () => (
  <svg className="jpin" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21s7-7.58 7-12a7 7 0 10-14 0c0 4.42 7 12 7 12z" stroke="currentColor" strokeWidth="1.4"></path>
    <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.4"></circle>
  </svg>
)

const Inshallah = ({ className = '' }) => (
  <div className={'inshallah ' + className} lang="ar" dir="rtl">{W.inshallah}</div>
)

export default function Page() {
  const { wedding: w, mehendi: m } = W
  return (
    <>
      <svg className="grain" xmlns="http://www.w3.org/2000/svg">
        <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"></feTurbulence></filter>
        <rect width="100%" height="100%" filter="url(#noise)"></rect>
      </svg>

      <div id="gate">
        <img id="envelope-poster" className="gate-poster" src="assets/video/envelope-opening-poster.jpg" alt="" />
        <video id="envelope-video" src="assets/video/envelope-opening.mp4" poster="assets/video/envelope-opening-poster.jpg" muted playsInline preload="auto"></video>
        <div className="gate-veil"></div>
        <button id="open-btn" aria-label="Tap to open the invitation">Tap to Open Invitation</button>
      </div>

      <div id="page">
        <section id="hero">
          <div className="inner">
            <div className="bismillah reveal">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
            <div className="monogram reveal"><Monogram /></div>
            <h1 className="hero-names reveal">
              {W.bride.toUpperCase()}
              <span className="hero-amp">&amp;</span>
              {W.groom.toUpperCase()}
            </h1>
            <div className="hero-tagline reveal">{W.tagline}</div>
            <div className="hero-date reveal">{W.dateDots}</div>
          </div>
          <div className="scroll-cue reveal"><span>↓</span>SCROLL TO DISCOVER</div>
          <div className="butterfly bfly-drift" style={{ top: '16%', right: '12%', width: '34px' }} id="bfly-hero"></div>
        </section>

        <section id="countdown">
          <div className="inner">
            <div className="cd-eyebrow reveal">Save the Date</div>
            <div className="cd-date reveal">
              {w.weekday}, {w.day} {w.month} {w.year}
            </div>
            <Countdown />
            <div className="cd-note reveal">until the wedding begins · {w.time.split(' – ')[0]}</div>
          </div>
          <div className="butterfly" style={{ bottom: '12%', right: '10%', width: '28px' }} id="bfly-countdown"></div>
        </section>

        <section id="invitation">
          <div className="bg-band top"></div>
          <div className="bg-band bottom"></div>
          <div className="inner">
            <p className="invite-lead reveal">Together with their families,<br />we cordially invite you to the</p>
            <div className="invite-caps reveal">Wedding Ceremony</div>
            <p className="invite-lead reveal" style={{ marginBottom: 0 }}>of</p>
            <h2 className="invite-name reveal">{W.brideFull}</h2>
            <div className="invite-caps reveal" style={{ fontSize: 18, margin: '0 0 6px' }}>With</div>
            <h2 className="invite-name reveal">{W.groomFull}</h2>
            <div className="divider reveal"></div>
            <p className="invite-lead reveal welcome-lead">Warmly welcomed by</p>
            <p className="welcome-names reveal">Mohd Iqbal &amp;<br />Pathurnisha Beevi Family</p>
          </div>
        </section>

        <section id="two-souls">
          <div className="inner">
            <div className="ts-eyebrow reveal">Two Souls</div>
            <div className="ts-name reveal">
              {W.brideFull}
              <span className="ts-amp">&amp;</span>
              {W.groomFull}
            </div>
            <div className="divider reveal ts-divider"></div>
            <figure className="ts-verse reveal">
              <p className="ts-verse-ar" lang="ar" dir="rtl">{W.verse.arabic}</p>
              <blockquote className="ts-verse-en">“{W.verse.english}”</blockquote>
              <figcaption className="ts-verse-ref">{W.verse.ref}</figcaption>
            </figure>
          </div>
          <div className="butterfly" style={{ bottom: '14%', left: '10%', width: '28px' }} id="bfly-souls"></div>
        </section>

        <section id="wedding">
          <div className="inner">
            <div className="wedding-title reveal">The Wedding</div>
            <Inshallah className="reveal" />
            <div className="wedding-day reveal">{w.day}</div>
            <div className="wedding-month reveal">{w.month}</div>
            <div className="wedding-year reveal">{w.year}</div>
            <div className="wedding-time reveal">{w.weekday} · {w.time}</div>
            <div className="wedding-venue reveal">{w.venue}</div>
            <div className="wedding-loc reveal">{w.place}</div>
            <a className="btn reveal" href={w.map} target="_blank" rel="noopener">View Location</a>
          </div>
          <div className="butterfly" style={{ top: '17%', right: '12%', width: '30px' }} id="bfly-wedding"></div>
        </section>

        <section id="journey">
          <div className="bg-band top"></div>
          <div className="bg-band bottom"></div>
          <div className="inner">
            <div className="journey-eyebrow reveal">Event Journey</div>
            <div className="divider reveal"></div>
            <div className="jline">
              <div className="jstop reveal">
                <div className="jstop-card">
                  <span className="jnum">01</span>
                  <Inshallah />
                  <div className="jdate">{m.date}</div>
                  <div className="jevent">Mehendi Night</div>
                  <div className="jtime">{m.weekday} · {m.time}</div>
                  <div className="jplace">{m.venue}</div>
                </div>
              </div>
              <div className="jconnector reveal"></div>
              <div className="jstop reveal">
                <div className="jstop-card">
                  <span className="jnum">02</span>
                  <Inshallah />
                  <div className="jdate">{w.day} {w.month} {w.year}</div>
                  <div className="jevent">The Wedding</div>
                  <div className="jtime">{w.weekday} · {w.time}</div>
                  <div className="jplace">{w.venue}<br />{w.place}</div>
                  <a className="btn jbtn" href={w.map} target="_blank" rel="noopener"><Pin /> Get Directions </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="closing">
          <div className="inner">
            <div className="butterfly" style={{ position: 'relative', margin: '0 auto 28px', width: '32px' }} id="bfly-closing"></div>
            <div className="closing-names reveal">{W.bride} &amp; {W.groom}</div>
            <div className="closing-date reveal">{W.dateDots}</div>
            <p className="closing-msg reveal">
              {W.closingLines[0]}
              <br />
              {W.closingLines[1]}
              <br />
              {W.closingLines[2]}
            </p>
            <div className="closing-tag reveal">{W.tagline}</div>
          </div>
        </section>
      </div>

      <button id="music-toggle" className="muted" aria-label="Toggle music" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect className="bar" x="4" y="10" width="3" height="10" rx="1" fill="currentColor"></rect>
          <rect className="bar" x="10.5" y="6" width="3" height="14" rx="1" fill="currentColor"></rect>
          <rect className="bar" x="17" y="12" width="3" height="8" rx="1" fill="currentColor"></rect>
        </svg>
      </button>

      <audio id="bg-music" loop preload="none" src="assets/audio/song.mp3"></audio>
    </>
  )
}
