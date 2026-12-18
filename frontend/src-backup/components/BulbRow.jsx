function BulbRow({ count = 24, reverse = false }) {
  return (
    <div className="bulb-row" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="bulb"
          style={{
            '--delay': `${
              (reverse ? count - 1 - index : index) * 65
            }ms`
          }}
        />
      ))}
    </div>
  )
}

export default BulbRow