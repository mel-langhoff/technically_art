import React, { useState } from 'react'
import '../../styles/About.css'
import biggie from './images/biggie.png'

const credits = [
  ['Glass engraving', 'Mel Langhoff'],
  ['Python & React', 'Also Mel'],
  ['Canine stencil model', 'Banjo'],
  ['All those light bulbs', 'Mel, unsupervised']
]

export default function About() {
  const [showCredits, setShowCredits] = useState(false)

  return (
    <main className="curtain" aria-labelledby="curtain-title">
      <header>
        <div className="curtain-line" aria-hidden="true">✦</div>

        <h1 id="curtain-title">Behind the Curtain</h1>

        <p>
          Mel Langhoff <span aria-hidden="true">✦</span> Jamestown, Colorado
        </p>
      </header>

      <div
        className="curtain-copy"
        id="curtain-copy"
        aria-live="polite"
      >
        {showCredits ? (
          <section key="credits">
            <h2>Production Credits</h2>

            <dl>
              {credits.map(([role, name]) => (
                <div key={role}>
                  <dt>{role}</dt>
                  <dd>{name}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : (
          <article key="bio" className="founder-story">

            <section>
              <h2>It All Started with Biggie Smalls</h2>

              <p>
                "Couldn’t generate the stencil because the image tool 
                blocked Biggie’s portrait."
              </p>

              <p>
                "Looks like the output may involve copyrighted content."
              </p>

              
              <p>
                <img src={biggie} alt="Biggie Smalls" className="biggie" />
              </p>


              <p>
                I wanted a stencil of Biggie Smalls.
                That's it. That's the origin story.
              </p>

              <p>
                I engrave on glass, metal, and ceramic by hand with a Dremel
                and do pyrography on wood and bone. I love making
                art. I don't love spending hours preparing stencils.
              </p>

              <p>
                I couldn't find software or a website that did what I wanted,
                so I decided to build it myself.
              </p>

              <p><strong>Things escalated.</strong></p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>How Convenient</h2>

              <p>
                Back surgery in December 2026 left me with limited
                mobility, a laptop and an abundance of free time.
                Naturally, I decided to learn Python.
              </p>

              <p>
                Several enormous model downloads, questionable
                stencils and a considerable amount of profanity
                later, I had local AI generating stencils on my laptop.
              </p>

              <p>
                Suddenly, I wasn't just learning Python.
                I was building Understudy.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>Why Understudy?</h2>

              <p>
                Understudy handles the preparation.
                You make the artistic decisions.
              </p>

              <p>
                I can barely draw a stick figure, but that doesn't
                mean I can't create beautiful artwork.
                There are countless ways to be an artist.
              </p>

              <p>
                Understudy isn't the star of the show.
                <strong> You are.</strong>
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>So, What's the Catch?</h2>

              <p>There isn't one.</p>

              <p>
                I hate subscriptions, ads, buying credits, mandatory accounts,
                and handing over personal information just to do something
                simple. So I built software that doesnt require any of that.
              </p>

              <p>
                Understudy is a free, offline application.
                It's still in development, and I'm having a
                ridiculous amount of fun building it.
              </p>

              <p>
                Your photographs.
                Your artwork. Your business.
              </p>

              <p><strong>Free means free, baby.</strong></p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>Mel Langhoff</h2>

              <p>
                <em>
                  Artist, programmer, and professional overcomplicator
                  of relatively simple ideas.
                </em>
              </p>

              <h2>UNDERSTUDY</h2>

              <p><em>Technically Art.</em></p>
            </section>

          </article>
        )}
      </div>

      <footer>
        <button
          type="button"
          aria-controls="curtain-copy"
          onClick={() => setShowCredits(value => !value)}
        >
          {showCredits ? '← Back to my story' : 'Roll the credits →'}
        </button>

        <a href="https://mel-langhoff.com/">
          My portfolio ↗
        </a>
      </footer>
    </main>
  )
}