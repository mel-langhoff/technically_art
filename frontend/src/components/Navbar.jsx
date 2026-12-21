import React from 'react'

const links = [
  { label: 'The Marquee', path: 'home' },
  { label: 'Main Act', path: 'features' },
  { label: 'Art of the Act', path: 'gallery' },
  { label: 'Box Office', path: 'download' },
  { label: 'Fourth Wall', path: 'fourth-wall' },
  { label: 'Behind the Curtain', path: 'about' },
  { label: 'The Green Room', path: 'contact' },
]

export default function Navbar({ activePage }) {
  const [open, setOpen] = React.useState(false)
  const trigger = React.useRef(null)
  const current = links.find((item) => item.path === activePage)
  return (
    <nav
      className="house"
      aria-label="Main navigation"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="house-links"
        onClick={() => setOpen(!open)}
      >
        {current?.label || 'Understudy'}{' '}
        <span>{open ? 'Close ×' : 'Menu ☰'}</span>
      </button>
      <div id="house-links" data-open={open}>
        {links.map(({ label, path }) => (
          <a
            key={path}
            href={'#' + path}
            aria-current={path === activePage ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
