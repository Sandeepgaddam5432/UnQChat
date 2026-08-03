import React from 'react'
import { EMOJIS } from '../data/seed.js'

export default function EmojiPicker({ onPick, onClose }) {
  return (
    <div className="emoji-picker">
      <div className="emoji-grid">
        {EMOJIS.map((e, i) => (
          <button
            key={i}
            className="emoji-cell"
            onClick={() => {
              onPick(e)
              onClose()
            }}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  )
}
