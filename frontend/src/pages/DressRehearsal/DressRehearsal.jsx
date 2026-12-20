import React, { useRef, useState } from 'react'
import reference from './reference.webp'
import './rehearsal.css'

// Add images to outtakes/. Optional notes are keyed by filename below.
// The third field connects a specific take to its reference photo.
const notes = {
  '01-earring.webp': ['The Notorious B.I.G. Mistake', 'I asked for a black-and-white stencil. Wardrobe spent the entire budget on one gold earring.', reference],
  '02-ears.webp': ['A Biggie Production of Cats', 'Somewhere between “keep the crown” and “preserve his likeness,” we lost Biggie and gained two ears.', reference],
  '03-hat.webp': ['The Royal Understudy', 'Biggie couldn’t make it. This gentleman brought his own hat and knew all the lines.', reference],
}

const files = import.meta.glob('./outtakes/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', {eager:true, import:'default'})
const takes = Object.keys(files).sort().map((path,i) => {
  const file = path.split('/').pop()
  const [title, note, source] = notes[file] || [
    file.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ') || 'Untitled',
    'The director has requested another take.'
  ]
  return {title, note, source, image:files[path], number:String(i+1).padStart(2,'0')}
})

export default function DressRehearsal() {
  const [selected, select] = useState(0)
  const modal = useRef(null)
  const take = takes[selected]
  return <main className="dr-wall" aria-labelledby="dr-title">
    <header>
      <div>✦　Understudy　·　Backstage pass　✦</div>
      <h1 id="dr-title">Dress Rehearsal</h1>
      <p>Every great performance requires a rehearsal. Some require considerably more than others.</p>
    </header>
    <div className="dr-grid">
      {takes.map((entry,i) => <button type="button" key={entry.image} className="dr-card"
        aria-haspopup="dialog" onClick={() => { select(i); modal.current.showModal() }}>
        <span className="dr-id">Take {entry.number}</span>
        <span className="dr-frame"><img src={entry.image} alt={entry.title + ' stencil outtake'} />
          <span className="dr-stamp">Rejected</span>
        </span>
        <strong>{entry.title}</strong>
        <span className="dr-note">{entry.note}</span>
        <span className="dr-open">{entry.source ? 'Compare takes' : 'Enlarge'} ↗</span>
      </button>)}
    </div>
    <a href="#home" className="dr-home">← Back to Civilization</a>
    <dialog ref={modal} aria-labelledby="dr-exhibit" onClick={e => {
      if (e.target === modal.current) modal.current.close()
    }}>
      {take && <div className="dr-inside">
        <button type="button" className="dr-close" onClick={() => modal.current.close()}>Close ×</button>
        <h2 id="dr-exhibit" aria-live="polite">{take.title}</h2>
        <div className="dr-compare">
          {take.source && <figure><img src={take.source} alt="Biggie reference with facial tracking dots" />
            <figcaption>Reference with tracking dots</figcaption></figure>}
          <figure><img src={take.image} alt={take.title} /><figcaption>Take {take.number}</figcaption></figure>
        </div>
        <p>{take.note}</p>
        {takes.length > 1 && <div className="dr-turn">
          <button type="button" onClick={() => select((selected+takes.length-1)%takes.length)}>← Previous</button>
          <button type="button" onClick={() => select((selected+1)%takes.length)}>Next take →</button>
        </div>}
      </div>}
    </dialog>
  </main>
}
