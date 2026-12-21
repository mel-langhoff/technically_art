
import React from 'react'

const links = [
  { label: 'The Marquee', path: 'home' },
  { label: 'Main Act', path: 'features' },
  { label: 'Art of the Act', path: 'gallery' },
  { label: 'Box Office', path: 'download' },
  { label: 'Fourth Wall', path: 'fourth-wall' },
  { label: 'Behind the Curtain', path: 'about' },
  { label: 'The Green Room', path: 'contact' }
]

export default function Navbar({ activePage }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      {links.map((link, index) => (
        <React.Fragment key={link.path}>
          {index > 0 && (
            <span className="nav-star" aria-hidden="true">
              ✦
            </span>
          )}

          <a
            href={`#${link.path}`}
            className={`nav-link ${
              activePage === link.path ? 'active' : ''
            }`}
            aria-current={
              activePage === link.path ? 'page' : undefined
            }
          >
            {link.label}
          </a>
        </React.Fragment>
      ))}
    </nav>
  )
}
