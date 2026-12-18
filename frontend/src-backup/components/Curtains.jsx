function Curtains({ isOpen }) {
  return (
    <div
      className={`curtains ${isOpen ? 'open' : ''}`}
      aria-hidden="true"
    >
      <div className="curtain curtain-left"></div>
      <div className="curtain curtain-right"></div>
    </div>
  )
}

export default Curtains