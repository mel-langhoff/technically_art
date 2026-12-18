import { useRef } from 'react'
import Marquee from './Marquee'
import logo from '../assets/images/logo.png'
import background from '../assets/images/hero-background.png'

function Hero() {
  const stageRef = useRef(null)

  function handlePointerMove(event) {
    const stage = stageRef.current
    const bounds = stage.getBoundingClientRect()

    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top

    stage.style.setProperty('--mouse-x', `${x}px`)
    stage.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <main
      ref={stageRef}
      className="hero"
      onPointerMove={handlePointerMove}
      style={{
        backgroundImage: `url(${background})`
      }}
    >

      <div className="spotlight" aria-hidden="true" />

      <div className="hero-content">

        <img
          className="hero-logo"
          src={logo}
          alt="Crowned illuminated letter U"
        />

        <h1 className="hero-title">
          Understudy
        </h1>

        <Marquee text="Technically Art" />

      </div>

    </main>
  )
}

export default Hero