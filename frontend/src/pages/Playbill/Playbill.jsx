import React, { useRef, useState } from 'react'
import { chapters } from './chapters.js'
import logo from '../../assets/images/logo.webp'
import './playbill.css'

function Cover() {
  return <div className="pb-cover">
    <div className="pb-yellow">
      <h1 aria-label="Playbill">
        <svg viewBox="0 0 454 85" fill="currentColor" fillRule="evenodd" aria-hidden="true">
          <path d="M1 2H34Q62 2 62 29T34 56H22V83H1ZM22 19V39H31Q41 39 41 29T31 19Z"/>
          <path d="M68 2H89V65H115V83H68Z"/>
          <path d="M117 83L139 2H166L188 83H166L163 68H142L139 83ZM146 51H159L152.5 20Z"/>
          <path d="M170 2H193L205 32L217 2H239L215 52V83H194V52Z"/>
          <path d="M243 2H278Q305 2 305 23Q305 36 293 41Q307 45 307 61Q307 83 280 83H243ZM264 18V34H274Q284 34 284 26T274 18ZM264 49V67H276Q286 67 286 58T276 49Z"/>
          <path d="M314 2H335V83H314ZM344 2H365V65H395V83H344ZM402 2H423V65H453V83H402Z"/>
        </svg>
      </h1>
      <div>Understudy <span>✦</span> Artist’s handbook</div>
    </div>
    <div className="pb-poster">
      <img src={logo} alt="Understudy’s crowned U"/>
      <div>Understudy</div>
      <em>Technically Art.</em>
      <span aria-hidden="true">✧　✦　✧</span>
    </div>
  </div>
}

const number = n => String(n).padStart(2, '0')
export default function Playbill() {
  const [page, setPage] = useState(0)
  const heading = useRef(null)
  const chapter = chapters[page - 1]
  function turn(next) {
    setPage(next)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      const rect = heading.current?.getBoundingClientRect()
      if (rect && (rect.top < 0 || rect.top > window.innerHeight * .35))
        heading.current.scrollIntoView({ block: 'start' })
    })
  }
  return <main className="pb-book" aria-label="Understudy artist’s handbook">
    <Cover/>
    <article className="pb-sheet" key={page}>
      <div className="pb-running">
        <span>Understudy</span>
        {page ? <button className="pb-ribbon" onClick={() => turn(0)}>Contents</button> : <span>Artist’s handbook</span>}
      </div>
      <h2 ref={heading} tabIndex={-1}>{chapter?.title || 'In This Issue'}</h2>
      {!chapter ? <ol className="pb-toc">
        {chapters.map(({title,subject}, i) => <li key={title}>
          <button onClick={() => turn(i+1)}>
            <span>{title}<small>{subject}</small></span>
            <i aria-hidden="true"/><b>{number(i+1)}</b>
          </button>
        </li>)}
      </ol> : <div className="pb-copy">
        {chapter.art && <img src={chapter.art[0]} alt={chapter.art[1]}/>}
        <p className="pb-intro">{chapter.intro}</p>
        {chapter.notes.map(([label,text]) => <p key={label}><strong>{label}</strong> {text}</p>)}
        {chapter.aside && <p className="pb-note">{chapter.aside}</p>}
        <a href={'#' + chapter.link[0]}>{chapter.link[1]} →</a>
      </div>}
      <footer>
        {page > 0 && <button onClick={() => turn(page-1)}>← Previous</button>}
        <span>{page ? number(page) + ' / ' + number(chapters.length) : '✦'}</span>
        <button onClick={() => turn((page+1) % (chapters.length + 1))}>
          {page === chapters.length ? 'Contents' : page ? 'Next' : 'Start reading'} →
        </button>
      </footer>
    </article>
  </main>
}
