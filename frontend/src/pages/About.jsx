import React, { useState } from 'react'
import '../styles/About.css'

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
              <h2>
                Fine, I'll Build It Myself
              </h2>

              <p>
                Understudy wasn't created to make money, to take on the world with AI,
                or to do anything revolutionary.
              </p>

              <p>
                <strong>I just wanted better stencils, save time, learn Python, and work locally on 
                  my machine.</strong>
              </p>

              <p>
                I'm an artist, programmer, and generally curious human
                who engraves glass and ceramic by hand using a Dremel
                and practices pyrography on wood and bone. I love the
                process of turning an ordinary object into something
                beautiful, personal, and entirely unique.
              </p>

              <p>
                What I don't particularly love is spending hours
                preparing a stencil before I can even pick up my Dremel.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>The Speedbumps</h2>

              <p>
                Coming up with a stencil for an engraving or pyrography
                project can take a long time to get everything just right
                and is surprisingly complicated. A beautiful illustration
                doesn't necessarily translate into a beautiful
                engraving. Lines need to be deliberate. Shadows need
                to make sense. Details need to be achievable at the
                intended physical size.
              </p>

              <p>
                Most tools to make stencils don't understand these distinctions.
                The outlines produced don't do a photo justice; the shadows
                do not look right. AI can generate impressive illustrations, but
                neither necessarily understands what an artist actually
                needs when working with a rotary tool and a
                four-by-six-inch pane of glass.
              </p>

              <p>
                I wanted something that understood the difference. I kept looking
                for a solution, but came up empty.
              </p>

              <p>
                Eventually, I decided to just build it
                myself.
              </p>

              <p>
                Because apparently learning an entirely new programming
                language seemed like a reasonable solution.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>How Convenient</h2>

              <p>
                In December 2026, I underwent back surgery. Suddenly,
                I found myself with limited mobility, a lot of free time, and a 
                great opportunity to sit in front of a laptop.
              </p>

              <p>
                Rather than spend my recovery watching television
                and staring at the ceiling, I decided to learn Python.
              </p>

              <p>
                I had been to programming school so I had a background in software development,
                and my eyes were being opened as to what Python could do. 
                It was stunning: image processing, machine learning,
                computer vision, local artificial intelligence.
              </p>

              <p>
                What started as a relatively modest educational project
                quickly became something considerably more ambitious.
              </p>

              <p>
                There were failed experiments, questionable results,
                enormous model downloads, painfully slow generation
                times, and a considerable amount of profanity.
              </p>

              <p>But eventually, something worked.</p>

              <p>And then something else worked.</p>

                        <p>
            At one point, I was waiting an absurd amount of time
            for a single image to generate. Eventually, I got a
            batch of five stencils to generate locally on my laptop
            at an average of just over 22 seconds per image.
            That was when the project started feeling less like
            an experiment and more like something that could
            actually be useful.
          </p>

              <p>
                And suddenly, I wasn't just learning Python anymore.
                I was building Understudy.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>Why Understudy?</h2>

              <p>
                An understudy learns the performance,
                prepares behind the scenes, and stands ready to
                support the production.
              </p>

              <p>
                Understudy is designed to occupy a similar role
                in the creative process.
              </p>

              <p>
                It interprets photographs, explores artistic
                possibilities, prepares stencils, and assists with
                the technical work that happens before an artist
                begins creating.
              </p>

              <p>But it isn't the star of the show.</p>

              <p><strong>The artist is.</strong></p>

              <p>
                I don't believe generating an image and physically
                creating a piece of artwork are interchangeable
                experiences. There is something profoundly satisfying
                about working with your hands, making deliberate
                decisions, navigating imperfections, and watching
                a physical object transform.
              </p>

              <p>
                Understudy isn't intended to eliminate that experience.
                It's intended to give artists more time to enjoy it.
              </p>

              
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>For an Artist</h2>

              <p>
                Every feature in Understudy begins with a question:
              </p>

              <p>
                <em>
                  Would this actually be useful while I'm making
                  something?
                </em>
              </p>

              <p>
                That question influences everything from artistic
                style selection and line thickness to material
                previews, physical dimensions, and print preparation.
              </p>


              <p>
                The goal isn't to generate the most complicated image
                possible. Sometimes the most useful artistic decision
                is knowing what to leave out.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>So, What's the Catch?</h2>

              <p>Everything is expensive.</p>

              <p>
                I don't believe in generation credits, subscriptions,
                creating accounts, harvesting data, uploading personal 
                photographs to a remote server just to have a stencil.
              </p>

              <p>
                Understudy is being developed as a free, offline
                Windows application powered by local artificial
                intelligence.
              </p>

              <p>
                Your photographs, your projects, your computer,
                your art.
              </p>

              <p>
                No cloud processing. No API keys.
                No recurring generation fees.
              </p>

              <p>
                Just you, your tools, and a slightly overqualified
                understudy.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>A Work in Progress</h2>

              <p>
                Understudy is still in active development. Some
                things work beautifully. Some things work occasionally.
                Some things exist primarily as ambitious ideas and
                suspiciously long to-do lists.
              </p>

              <p>
                I'm experimenting with local AI models, developing
                image-processing tools, exploring artistic
                interpretation, and learning considerably more about
                artificial intelligence than I originally anticipated.
              </p>

              <p>
                I'm also documenting the process because I think
                there's value in showing how something is built,
                not just presenting the polished result.
              </p>

              <p>
                Understudy is as much an exploration of creativity,
                technology, and learning as it is a piece of software.
              </p>

              <p>
                And regardless of where the project ultimately goes,
                it has already accomplished something important:
                it has given me another way to create.
              </p>
            </section>

            <div className="curtain-line" aria-hidden="true">✦</div>

            <section>
              <h2>On With the Show</h2>


              <p>
                I'm building a tool that makes the creative process
                more accessible to people like me who can only draw
                stick figures. Being unable to draw doesn't mean you're incapable of creating beautiful artwork. 
               </p>
               <p>There are countless ways to be an artist.
                Understudy can prepare the performance.
              </p>

              <p>Understudy can prepare the performance.</p>

              <p><strong>The rest is up to you.</strong></p>

              <div className="curtain-line" aria-hidden="true">✦</div>

              <h2>Mel Langhoff</h2>

              <p>
                <em>
                  Artist, programmer, and professional overcomplicator
                  of relatively simple ideas.
                </em>
              </p>

              <h2>UNDERSTUDY</h2>

              <p>
                <em>Technically Art.</em>
              </p>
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