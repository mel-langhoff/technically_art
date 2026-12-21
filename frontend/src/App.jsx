import NotFound from './pages/NotFound/NotFound.jsx'
import DressRehearsal from './pages/DressRehearsal/DressRehearsal.jsx'
import Playbill from './pages/Playbill/Playbill.jsx'
import MainAct from './pages/MainAct/MainAct.jsx'
import ArtOfTheAct from './pages/ArtOfTheAct/Gallery.jsx'
import GreenRoom from './pages/GreenRoom.jsx'
import About from './pages/About/About.jsx'
import Download from './pages/Download.jsx'
import FourthWall from './pages/FourthWall/FourthWall.jsx'
import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Marquee from './components/Marquee.jsx'
import logo from './assets/images/logo.webp'

import './App.css'

const pages = {
  'dress-rehearsal': 'Dress Rehearsal',
  'fourth-wall': 'Fourth Wall',
  contact: 'The Green Room',
  home: 'Home',
  features: 'Features',
  gallery: 'Gallery',
  download: 'Download',
  docs: 'Documentation',
  about: 'About',
}

function getCurrentPage() {
  const page = window.location.hash.slice(1) || 'home'

  return Object.hasOwn(pages, page) ? page : 'not-found'
}

export default function App() {
  const [activePage, setActivePage] = useState(getCurrentPage)

  useEffect(() => {
    function handleNavigation() {
      setActivePage(getCurrentPage())
    }

    window.addEventListener('hashchange', handleNavigation)

    return () => {
      window.removeEventListener('hashchange', handleNavigation)
    }
  }, [])

  useEffect(() => {
    const titles = {
      'not-found': 'Technically Lost | Understudy',
      home: 'Understudy — Technically Art.',
      features: 'Main Act | Understudy',
      gallery: 'Art of the Act | Understudy',
      download: 'Box Office | Understudy',
      docs: 'Playbill | Understudy',
      about: 'Behind the Curtain | Understudy',
      contact: 'The Green Room | Understudy',
      'dress-rehearsal': 'Nothing to See Here…',
      'fourth-wall': 'Fourth Wall — Art Has Depth | Understudy',
    }

    window.scrollTo(0, 0)
    document.title = titles[activePage] || titles.home
  }, [activePage])

  function moveSpotlight(event) {
    const stage = event.currentTarget
    const bounds = stage.getBoundingClientRect()

    stage.style.setProperty('--light-x', `${event.clientX - bounds.left}px`)

    stage.style.setProperty('--light-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <>
      {activePage !== 'home' && (
        <Navbar key={activePage} activePage={activePage} />
      )}
      <div
        data-page={activePage}
        className={`stage ${activePage === 'fourth-wall' ? 'fourth-wall-stage' : ''}`}

        onPointerMove={moveSpotlight}
      >
        <div className="spotlight" aria-hidden="true" />

        {activePage === 'not-found' ? (
          <NotFound />
        ) : activePage === 'dress-rehearsal' ? (
          <DressRehearsal />
        ) : activePage === 'fourth-wall' ? (
          <FourthWall />
        ) : activePage === 'docs' ? (
          <Playbill />
        ) : activePage === 'features' ? (
          <MainAct />
        ) : activePage === 'gallery' ? (
          <ArtOfTheAct />
        ) : activePage === 'contact' ? (
          <GreenRoom />
        ) : activePage === 'about' ? (
          <About />
        ) : activePage === 'home' ? (
          <main className="stage-content">
            <a
              className="dr-door"
              href="#dress-rehearsal"
              aria-label="Sneak backstage to Dress Rehearsal"
            >
              <img className="logo" src={logo} alt="Crowned letter U" />
            </a>

            <h1>Understudy</h1>

            <Marquee text="Technically Art." />
          </main>
        ) : activePage === 'download' ? (
          <Download />
        ) : (
          <main className="stage-content inner-page">
            <h1>{pages[activePage]}</h1>
            <p>Coming soon.</p>
          </main>
        )}

        {activePage === 'home' && <Navbar activePage={activePage} />}
      </div>
    </>
  )
}
