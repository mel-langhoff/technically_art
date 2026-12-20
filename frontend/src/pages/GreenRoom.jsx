import React, { useEffect, useState } from 'react'
import '../styles/GreenRoom.css'

const inbox = 'hellodarling@understudyitstechnically.art'

export default function GreenRoom() {
  const [received, setReceived] = useState(false)
  const [count, setCount] = useState(0)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const request = React.useRef(null)
  useEffect(() => () => request.current?.abort(), [])

  async function submit(event) {
    event.preventDefault()
    if (request.current) return
    const form = event.currentTarget
    for (const field of form.querySelectorAll('[required]')) {
      if (!field.value.trim()) {
        field.setCustomValidity('Please enter more than spaces.')
        field.reportValidity()
        return
      }
    }
    const body = new FormData(form)
    const controller = new AbortController()
    request.current = controller
    const timer = setTimeout(() => controller.abort(), 15000)
    setError('')
    setSending(true)
    try {
      const response = await fetch(form.action, {
        method: 'POST', body, headers: { Accept: 'application/json' },
        signal: controller.signal
      })
      const result = await response.json().catch(() => null)
      if (controller.signal.aborted) throw new Error('Timeout')
      if (/activat|confirm your email/i.test(result?.message || '')) {
        setError('This form is awaiting email activation. Your note is still here.')
      } else if (response.ok && (result?.success === true || result?.success === 'true')) {
        setReceived(true)
      } else {
        setError('FormSubmit did not confirm your note (HTTP ' + response.status + '). Your text is still here.')
      }
    } catch {
      setError(controller.signal.aborted
        ? 'No confirmation after 15 seconds. Your note may have gone through. Your text is still here.'
        : 'Could not reach FormSubmit. Check your connection and try again.')
    } finally {
      clearTimeout(timer)
      request.current = null
      setSending(false)
    }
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
          <form className="gr-form" action={'https://formsubmit.co/ajax/' + inbox}
            method="POST" onSubmit={submit} onInput={e => e.target.setCustomValidity('')}>
            <input type="hidden" name="_subject" value="A note from the Understudy Green Room" />
            <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
            <label>Your name
              <input name="name" readOnly={sending} autoComplete="name" maxLength={100} required />
            </label>
            <label>Email for my reply
              <input readOnly={sending} type="email" name="email" autoComplete="email" maxLength={254} required />
            </label>
            <label className="gr-wide">
              <span>Your note <small>{count} / 3000</small></span>
              <textarea readOnly={sending} name="message" rows={5} maxLength={3000} required
                onChange={e => setCount(e.target.value.length)} />
            </label>
            <div className="gr-wide gr-send">
              {error && <p role="alert" style={{ color: "#ffe1b0", marginBottom: "12px" }}>{error}</p>}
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
