import React, { useEffect, useState } from 'react'
import '../styles/GreenRoom.css'

const inbox = 'hellodarling@understudyitstechnically.art'

export default function GreenRoom() {
  const [received, setReceived] = useState(() =>
    new URLSearchParams(window.location.search).get('green-room') === 'thanks'
  )
  const [count, setCount] = useState(0)
  const [sending, setSending] = useState(false)
  const next = new URL(window.location.pathname, window.location.origin)
  next.searchParams.set('green-room', 'thanks')
  next.hash = 'contact'

  useEffect(() => {
    if (received) {
      const url = new URL(window.location.href)
      url.searchParams.delete('green-room')
      window.history.replaceState(window.history.state, '', url)
    }
    function restore() { setSending(false) }
    window.addEventListener('pageshow', restore)
    return () => window.removeEventListener('pageshow', restore)
  }, [received])

  function submit(event) {
    if (sending) { event.preventDefault(); return }
    for (const field of event.currentTarget.querySelectorAll('[required]')) {
      if (!field.value.trim()) {
        event.preventDefault()
        field.setCustomValidity('Please enter more than spaces.')
        field.reportValidity()
        return
      }
    }
    setSending(true)
  }

  return (
    <main className="green-room" aria-labelledby="green-title">
      <div className="gr-fleur" aria-hidden="true">❦</div>
      <h1 id="green-title">The Green Room</h1>
      {received ? (
        <section className="gr-thanks" role="status">
          <p className="gr-welcome">Thanks for the note!</p>
          <button className="gr-letter" type="button" onClick={() => {
            setCount(0)
            setReceived(false)
          }}>Write another</button>
        </section>
      ) : (
        <>
          <p className="gr-welcome">Questions, collaborations, or unsolicited applause?</p>
          <form className="gr-form" action={'https://formsubmit.co/' + inbox}
            method="POST" onSubmit={submit} onInput={e => e.target.setCustomValidity('')}>
            <input type="hidden" name="_subject" value="A note from the Understudy Green Room" />
            <input type="hidden" name="_next" value={next.href} />
            <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
            <label>Your name
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>Email for my reply
              <input type="email" name="email" autoComplete="email" maxLength={254} required />
            </label>
            <label className="gr-wide">
              <span>Your note <small>{count} / 3000</small></span>
              <textarea name="message" rows={5} maxLength={3000} required
                onChange={e => setCount(e.target.value.length)} />
            </label>
            <div className="gr-wide gr-send">
              <button type="submit" className="gr-letter" disabled={sending}>
                <span aria-hidden="true">✉</span>{sending ? 'Sending…' : 'Send my note'}
              </button>
              <p>FormSubmit forwards your name, email and note to Mel.</p>
            </div>
          </form>
        </>
      )}
    </main>
  )
}
