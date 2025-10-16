import React, { useState } from 'react'

export default function ReadMore({ first, second }) {
  const [open, setOpen] = useState(false)
  return (
   <div className="read-more">
  <p className="lead">{first}</p>
  {open && <p className="more">{second}</p>}
  <button
    className="read-toggle"
    onClick={() => setOpen((s) => !s)}
    aria-expanded={open}
  >
    {open ? "Read less" : "Read more"}
  </button>
</div>)
}