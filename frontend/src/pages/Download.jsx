import React, { useState } from 'react'
import '../styles/Download.css'

export default function Download() {
  const [torn, setTorn] = useState(false)
  return (
    <main className="booth" aria-label="Understudy box office">
      <div className={torn ? 'pass torn' : 'pass'}>
        <article>
          <div className="pass-frame">
            <small>✦　ADMIT ONE　✦</small>
            <h1>Understudy</h1>
            <em>Technically Art.</em>
            <div className="pass-rule">❦</div>
            <strong>Free admission</strong>
            <small>WINDOWS EDITION</small>
          </div>
        </article>
        <aside aria-hidden="true">
          <b>KEEP THIS STUB</b>
          <span>№ 000001</span>
        </aside>
      </div>
      <button type="button" onClick={() => setTorn(!torn)} aria-describedby="release">
        {torn ? 'Reset ticket' : 'Tear the ticket'}
      </button>
      <p id="release" role="status">
        {torn ? 'Stub torn! The Windows app is still in rehearsal.' : 'Windows download coming soon'}
      </p>
      {torn && <a href="#fourth-wall">Try Fourth Wall while you wait →</a>}
    </main>
  )
}
