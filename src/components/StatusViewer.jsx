import React, { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import { CloseIcon } from './Icons.jsx'
import { formatTime } from '../utils/helpers.js'

export default function StatusViewer({ statusId, onClose }) {
  const { statuses, contacts, user, markStatusViewed } = useApp()
  const status = statuses.find((s) => s.id === statusId)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!status) return
    markStatusViewed(status.id)
    const start = Date.now()
    const DURATION = 5000
    const tick = setInterval(() => {
      const p = ((Date.now() - start) / DURATION) * 100
      setProgress(p)
      if (p >= 100) onClose()
    }, 100)
    return () => clearInterval(tick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusId])

  if (!status) return null

  const isMine = status.contactId === 'me'
  const contact = isMine ? { name: user.name, color: user.color } : contacts.find((c) => c.id === status.contactId)

  return (
    <div className="status-viewer" onClick={onClose}>
      <div className="status-viewer-card" onClick={(e) => e.stopPropagation()}>
        <div className="sv-progress">
          <div className="sv-progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="sv-header">
          <Avatar name={contact?.name} color={contact?.color} size={38} />
          <div className="sv-user">
            <span className="sv-name">{contact?.name}</span>
            <span className="sv-time">
              {formatTime(status.time)} · {isMine ? 'My status' : 'Viewed'}
            </span>
          </div>
          <button className="icon-btn sv-close" onClick={onClose}><CloseIcon size={22} /></button>
        </div>
        <div className="sv-body">
          <p>{status.text}</p>
        </div>
      </div>
    </div>
  )
}
