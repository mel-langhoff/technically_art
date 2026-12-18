import { NavLink } from 'react-router-dom'
import { Fragment } from 'react'

const links = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Download', path: '/download' },
  { name: 'Docs', path: '/docs' },
  { name: 'About', path: '/about' }
]

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">

      {links.map((link, index) => (
        <Fragment key={link.path}>

          {index > 0 && (
            <span
              className="nav-star"
              aria-hidden="true"
            >
              ✦
            </span>
          )}

          <NavLink
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            {link.name}
          </NavLink>

        </Fragment>
      ))}

    </nav>
  )
}

export default Navbar