import React from 'react'
import { formatTime } from '../utils/helpers.js'
import { CheckIcon } from './Icons.jsx'

function Ticks({ status }) {
  // For "me" messages only
  if (status === 'sent') return <span className="tick tick-single">✓</span>
  if (status === 'delivered') return <span className="tick">✓✓</span>
  if (status === 'read') return <span className="tick tick-read">✓✓</span>
  return null
}

export default function MessageBubble({ msg, showTail }) {
  const mine = msg.from === 'me'
  return (
    <div className={`msg-row ${mine ? 'msg-row-me' : 'msg-row-them'}`}>
      <div className={`bubble ${mine ? 'bubble-me' : 'bubble-them'}`}>
        {!mine && <span className="bubble-tail" />}
        <span className="bubble-text">{msg.text}</span>
        <span className="bubble-meta">
          {mine && <Ticks status={msg.status} />}
          {formatTime(msg.time)}
        </span>
      </div>
    </div>
  )
}
