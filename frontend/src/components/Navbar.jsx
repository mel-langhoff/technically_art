import React from 'react'

const links = [
  { label: 'Home', path: 'home' },
  { label: 'Features', path: 'features' },
  { label: 'Gallery', path: 'gallery' },
  { label: 'Download', path: 'download' },
  { label: 'Docs', path: 'docs' },
  { label: 'About', path: 'about' }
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