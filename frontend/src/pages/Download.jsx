import React, { useState } from 'react'
import '../styles/Download.css'

export default function Download() {
  const [claimed, setClaimed] = useState(false)

  return (
    <main className="stage-content box-office">

      <div className="box-office-ornament" aria-hidden="true">
        ❦ ━━━━━ ✦ ━━━━━ ❦
      </div>

      <h1>The Box Office</h1>

      <p className="box-office-subtitle">
        Your admission awaits.
      </p>

      <div className={`admission-ticket ${claimed ? 'claimed' : ''}`}>

        <div className="ticket-body">
          <div className="ticket-frame">

            <span className="ticket-kicker">
              ✦ ADMIT ONE ✦
            </span>

            <h2>Understudy</h2>

            <span className="ticket-script">
              Technically Art.
            </span>

            <div className="ticket-divider">
              ━━━ ❦ ━━━
            </div>

            <span className="ticket-platform">
              WINDOWS EDITION
            </span>

            <strong className="ticket-price">
              FREE ADMISSION
            </strong>

            <span className="ticket-small">
              NO SUBSCRIPTIONS · NO API KEYS
            </span>

          </div>
        </div>

        <div className="ticket-stub">
          <span>✦</span>
          <strong>KEEP THIS STUB</strong>
          <small>NO. 000001</small>
          <span>✦</span>
        </div>

      </div>

      <button
        className="claim-ticket"
        onClick={() => setClaimed(!claimed)}
        aria-expanded={claimed}
      >
        {claimed ? 'Return Ticket' : 'Claim Your Ticket'}
      </button>

      <div className="ticket-status" aria-live="polite">
        {claimed
          ? 'The curtain hasn’t risen just yet. Coming soon!'
          : 'Coming Soon · Windows'}
      </div>

      <p className="box-office-tagline">
        Because creativity shouldn't have a cover charge.
      </p>

      <div className="box-office-fine-print">
        No subscriptions. No API keys.
        <br />
        Designed for offline creativity.
        <br />
        Just you, your photographs, and your
        questionable artistic ambitions.
      </div>

    </main>
  )
}
