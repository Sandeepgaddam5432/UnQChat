import React from 'react'

export default function Avatar({ name, color, size = 40, online = false, showRing = false }) {
  const initials = name
    ? name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('')
    : '?'
  const style = { width: size, height: size, background: color || '#667781' }
  return (
    <div className="avatar-wrap" style={{ width: size + 4, height: size + 4 }}>
      <div
        className={`avatar ${showRing ? 'avatar-ring' : ''}`}
        style={{ width: size, height: size, background: color || '#667781', fontSize: size * 0.38 }}
      >
        <span>{initials}</span>
      </div>
      {online && <span className="avatar-online" style={{ width: size * 0.3, height: size * 0.3 }} />}
    </div>
  )
}
