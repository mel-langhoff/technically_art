import React, { useState } from 'react'
import { program } from './program.js'
import portrait from './portrait.webp'
import stencil from './stencil.webp'
import banjo from './57 babies.jpg'
import './main-act.css'

function Ornament() {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 52"
      fill="none" stroke="currentColor">
      <path d="M0 27C67 29 95 8 134 9S167 48 145 41C127 35 139 18 147 26Q150 31 144 32M8 27C80 27 106 49 129 26Q160 -6 178 27"/>
      <path fill="currentColor" d="M53 25Q84 24 112 3Q84 5 53 25M63 30Q89 30 125 46Q92 47 63 30M158 27Q168 25 169 16Q170 25 179 27Q170 29 169 38Q168 29 158 27"/>
    </svg>
  )
}

export default function MainAct() {
  const [index, choose] = useState(0)
  const [label, title, intro, ...groups] = program[index]

  return (
    <main className="ma-show">

      <h1>
        <Ornament />
        Main Act
        <Ornament />
      </h1>

      <div className="ma-book">

        <section
          className="ma-index"
          aria-label="The repertoire"
        >
          <div>The repertoire</div>

          <select
            aria-label="Choose a section"
            value={index}
            onChange={e => choose(Number(e.target.value))}
          >
            {program.map(([label], i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>

          {program.map(([label], i) => (
            <button
              type="button"
              key={label}
              aria-pressed={index === i}
              aria-controls="ma-page"
              onClick={() => choose(i)}
            >
              <small>
                {String(i + 1).padStart(2, '0')}
              </small>
              {label}
            </button>
          ))}
        </section>

        <article id="ma-page" key={index}>

          <header aria-live="polite">
            <h2>{title}</h2>
            <p>{intro}</p>
          </header>

          {index === 0 && (
            <a
              className="ma-pair"
              href="#gallery"
              aria-label="Explore the photo and stencil gallery"
            >
              <img
                src={portrait}
                alt="Bob Dylan portrait"
              />
              <span aria-hidden="true">✦</span>
              <img
                src={stencil}
                alt="Understudy stencil of Bob Dylan"
              />
            </a>
          )}

          {groups.length > 0 && (
            <section className="ma-details">
              {groups.map(([name, text]) => (
                <div key={name}>
                  <p>
                    <strong>{name}</strong> {text}
                  </p>

                  {name === 'Banjo, 57 Ways' && (
                    <a
                      className="ma-banjo"
                      href={banjo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={banjo}
                        alt="Banjo, 57 Ways — an atlas of artistic styles"
                        loading="lazy"
                      />
                      <small>
                        View the full style atlas ↗
                      </small>
                    </a>
                  )}
                </div>
              ))}
            </section>
          )}

          {label === 'Fourth Wall' ? (
            <a
              className="ma-link ma-demo"
              href="https://fourthwall.understudyitstechnically.art/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Break the Fourth Wall ↗
            </a>
          ) : (
            <a className="ma-link" href="#gallery">
              Explore Art of the Act →
            </a>
          )}

        </article>
      </div>
    </main>
  )
}