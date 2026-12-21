import { useState } from 'react'
import './fourthwall.css'

const panes = Object.values(
  import.meta.glob('./object-*.png', { eager: true, import: 'default' }),
)

export default function FourthWall() {
  const [spread, setSpread] = useState(65)
  return (
    <main className="exhibit">
      <section>
        <h1>Fourth Wall</h1>
        <h2>Art has depth.</h2>
        <p>
          One portrait, four panes of glass. Slide them apart to see how Dylan’s
          curls, jacket and features fit together.
        </p>
        <a
          href="https://fourthwall.understudyitstechnically.art/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Break the Fourth Wall ↗
        </a>
        <small>Free browser demo · No installation</small>
      </section>
      <figure>
        <div
          className="plates"
          role="img"
          aria-label="Bob Dylan’s stencil distributed across four simulated glass panes"
        >
          <div
            style={{
              transform:
                'rotateX(' +
                -spread * 0.11 +
                'deg) rotateY(' +
                -spread * 0.51 +
                'deg)',
            }}
          >
            {panes.map((src, i) => (
              <div
                key={src}
                style={{
                  transform:
                    'translateZ(' + (i - 1.5) * (spread * 0.15 + 0.3) + 'cqw)',
                }}
              >
                <i style={{ maskImage: 'url(' + src + ')' }} />
              </div>
            ))}
          </div>
        </div>
        <label>
          Assembled
          <input
            aria-label="Separate the glass panes"
            type="range"
            value={spread}
            onChange={(e) => setSpread(Number(e.target.value))}
          />
          Separated
        </label>
      </figure>
    </main>
  )
}
