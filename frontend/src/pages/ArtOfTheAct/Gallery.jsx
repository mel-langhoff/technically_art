import React, { useRef, useState } from 'react'
import './gallery.css'

const images = import.meta.glob('./images/*.webp', { eager: true, import: 'default' })
const exhibits = [
  ['bob-dylan', 'Bob Dylan', 'A close-up portrait of Bob Dylan', 784, 528],
  ['aspens', 'Golden Aspens', 'Looking up through a canopy of aspens', 576, 720],
  ['butterfly', 'Butterfly', 'A butterfly with patterned wings in profile', 560, 736],
  ['sprites', 'Soot Sprites', 'Tiny soot sprites carrying stars', 912, 448],
  ['winter', 'Winter Road', 'A winding road through snow-covered pines', 736, 560],
].map(([id, title, alt, w, h]) => ({
  id, title, alt, ratio: w / h,
  original: images['./images/' + id + '.webp'],
  stencil: images['./images/' + id + '-stencil.webp'],
}))

function Flourish() {
  return <svg aria-hidden="true" viewBox="0 0 172 48" fill="none" stroke="currentColor">
    <path d="M0 25Q66 26 107 15C176 -5 174 47 138 39C117 35 127 14 142 22C150 26 141 34 138 28M11 28C83 28 95 37 124 13Q149 -5 169 23"/>
    <path fill="currentColor" d="M62 24Q110 23 120 3Q93 4 62 24M78 28Q108 30 126 44Q106 45 78 28M157 24l7 -4 7 4-7 4Z"/>
  </svg>
}

function Viewer({ item, large = false, open, split, setSplit }) {
  const mode = split === 0 ? 'Stencil' : split === 100 ? 'Original' : 'Compare'
  return <section className="act-view" aria-label={item.title}>
    <div className="act-mount">
      <div className="act-frame" style={{ '--ratio': item.ratio }}>
        <div className="act-print" style={{ '--split': split + '%' }}>
          <img src={item.stencil} alt={item.alt + ', Understudy stencil'} />
          <img src={item.original} alt={item.alt + ', original'} />
          {mode === 'Compare' && <span aria-hidden="true">‹ ›</span>}
          <input type="range" aria-label="Reveal original" value={split}
            aria-valuetext={split + '% original, ' + (100 - split) + '% stencil'}
            onChange={e => setSplit(Number(e.target.value))} />
        </div>
      </div>
    </div>
    <div className="act-tools">
      {['Original', 'Compare', 'Stencil'].map((name, i) =>
        <button key={name} aria-pressed={mode === name} onClick={() => setSplit(100 - 50 * i)}>{name}</button>)}
      {!large && <button onClick={open} aria-label="Enlarge comparison" title="Enlarge">⛶</button>}
    </div>
  </section>
}

export default function ArtOfTheAct() {
  const [index, setIndex] = useState(0)
  const [split, setSplit] = useState(50)
  const dialog = useRef(null)
  const item = exhibits[index]
  return <main className="act-gallery">
    <h1><Flourish/>Art of the Act<Flourish/></h1>
    <div className="act-layout">
      <Viewer key={item.id} item={item} split={split} setSplit={setSplit} open={() => dialog.current.showModal()} />
      <section className="act-program" aria-label="Choose a stencil">
        <div>Stencil collection</div>
        {exhibits.map((entry, i) =>
          <button key={entry.id} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <small>0{i+1}</small>
            <img src={entry.stencil} alt="" />
            {entry.title}
            {i === index && <b aria-hidden="true">✦</b>}
          </button>)}
        <p>Drag the divider to reveal the stencil.</p>
      </section>
    </div>
    <dialog ref={dialog} aria-label={item.title + ' enlarged'}>
      <div>{item.title}<button onClick={() => dialog.current.close()}>Close ×</button></div>
      <Viewer large key={item.id} item={item} split={split} setSplit={setSplit} />
    </dialog>
  </main>
}
