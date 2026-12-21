
import React from 'react'
import preview from '../../assets/images/fourth-wall-preview.png'
import './fourthwall.css'

function BotanicalCorner({ className = '' }) {
  return (
    <svg
      className={`fw-botanical ${className}`}
      viewBox="0 0 150 150"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 142V35Q8 8 35 8H142" />
        <path d="M15 125C15 72 27 35 78 23C99 18 120 20 138 12" />
        <path d="M17 108C42 88 49 62 39 42" />
        <path d="M28 73C45 48 65 43 87 48" />
        <path d="M48 36C64 18 86 13 104 18" />

        <path d="M22 94Q49 91 44 67Q25 70 22 94Z" />
        <path d="M35 55Q17 39 31 23Q48 38 35 55Z" />
        <path d="M49 42Q75 57 88 43Q68 31 49 42Z" />
        <path d="M76 24Q84 5 105 10Q99 28 76 24Z" />

        <path d="M17 112C35 112 43 125 31 132C21 138 15 127 23 122" />
        <path d="M106 18C114 37 134 36 134 24C134 17 125 17 124 24" />

        <path d="M39 43Q33 33 35 26" />
        <path d="M49 42Q68 43 78 44" />
        <path d="M22 94Q36 81 40 75" />

        <circle cx="8" cy="142" r="2" />
        <circle cx="142" cy="8" r="2" />
      </g>
    </svg>
  )
}

function Flourish() {
  return (
    <svg
      className="fw-flourish"
      viewBox="0 0 240 32"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        <path d="M0 16H67C85 16 90 3 104 7C115 10 110 23 99 21" />
        <path d="M240 16H173C155 16 150 3 136 7C125 10 130 23 141 21" />
        <path d="M120 3Q102 16 120 29Q138 16 120 3Z" />
        <path d="M120 8V24" />
        <circle cx="120" cy="16" r="3" />
      </g>
    </svg>
  )
}

export default function FourthWall() {
  return (
    <main className="fw-exhibition">
      <BotanicalCorner className="fw-top-left" />
      <BotanicalCorner className="fw-top-right" />
      <BotanicalCorner className="fw-bottom-left" />
      <BotanicalCorner className="fw-bottom-right" />

      <header className="fw-header">
        <p className="fw-eyebrow">
          Understudy Presents
        </p>

        <Flourish />

        <h1>Fourth Wall</h1>

        <p className="fw-tagline">
          Art has depth.
        </p>

        <p className="fw-description">
          Design beyond a single surface. Arrange engravings
          across transparent panes, explore perspective and
          illumination, and transform flat artwork into
          dimensional compositions.
        </p>
      </header>

      <figure className="fw-artwork">
        <div className="fw-image-frame">
          <img
            src={preview}
            alt="Illuminated layered engraving of Bob Dylan across four transparent panes on a dark wooden base"
            width="917"
            height="520"
          />
        </div>

        <figcaption>
          Bob Dylan · A study in light and depth
        </figcaption>
      </figure>

      <div className="fw-actions">
        <a
          className="fw-enter"
          href="https://fourthwall.understudyitstechnically.art/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Break the Fourth Wall
          <span aria-hidden="true">↗</span>
        </a>

        <p className="fw-caption">
          Free interactive browser demo.
          No installation. No account.
        </p>

        <p className="fw-platform">
          Explore Fourth Wall in your browser, separately
          from the Understudy desktop application.
        </p>
      </div>
    </main>
  )
}
