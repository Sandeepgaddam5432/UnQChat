import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import StatusViewer from './StatusViewer.jsx'
import { AddIcon, DeleteIcon } from './Icons.jsx'
import { formatChatTime, timeAgo } from '../utils/helpers.js'

export default function StatusTab() {
  const { user, contacts, statuses, setViewingStatus, viewingStatus, addStatus, deleteStatus } = useApp()
  const [draft, setDraft] = useState(false)
  const [text, setText] = useState('')

  const mine = statuses.filter((s) => s.contactId === 'me')
  const others = statuses.filter((s) => s.contactId !== 'me')
  const myContact = { name: user.name, color: user.color }

  const publish = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addStatus(text.trim())
    setText('')
    setDraft(false)
  }

  return (
    <div className="status-tab">
      {/* My status */}
      <div className="status-row my-status" onClick={() => mine.length && setViewingStatus(mine[0].id)}>
        <div className="status-avatar">
          <Avatar name={user.name} color={user.color} size={50} showRing={false} />
          <button
            className="status-add"
            onClick={(e) => { e.stopPropagation(); setDraft(true) }}
            title="Add status"
          >
            <AddIcon size={16} />
          </button>
        </div>
        <div className="status-row-main">
          <span className="status-name">My status</span>
          <span className="status-time">
            {mine.length ? `Updated ${timeAgo(mine[0].time)}` : 'Tap to add status update'}
          </span>
        </div>
      </div>

      {draft && (
        <form className="status-draft" onSubmit={publish}>
          <input
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's on your mind?"
            maxLength={140}
          />
          <div className="status-draft-actions">
            <button type="button" className="btn-ghost" onClick={() => setDraft(false)}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!text.trim()}>Post</button>
          </div>
        </form>
      )}

      <div className="status-section-label">Recent updates</div>
      {others.length === 0 && (
        <div className="list-empty"><p>No recent updates.</p></div>
      )}
      {others.map((s) => {
        const contact = contacts.find((c) => c.id === s.contactId)
        return (
          <div className="status-row" key={s.id} onClick={() => setViewingStatus(s.id)}>
            <div className="status-avatar">
              <Avatar
                name={contact?.name}
                color={contact?.color}
                size={50}
                showRing={!s.viewed}
              />
            </div>
            <div className="status-row-main">
              <span className="status-name">{contact?.name}</span>
              <span className="status-time">{formatChatTime(s.time)}</span>
            </div>
          </div>
        )
      })}

      <div className="status-section-label">Viewed updates</div>
      {others.filter((s) => s.viewed).length === 0 && (
        <div className="list-empty"><p>No viewed updates.</p></div>
      )}
      {others
        .filter((s) => s.viewed)
        .map((s) => {
          const contact = contacts.find((c) => c.id === s.contactId)
          return (
            <div className="status-row" key={s.id} onClick={() => setViewingStatus(s.id)}>
              <div className="status-avatar">
                <Avatar name={contact?.name} color={contact?.color} size={50} showRing={false} />
              </div>
              <div className="status-row-main">
                <span className="status-name">{contact?.name}</span>
                <span className="status-time">{formatChatTime(s.time)}</span>
                {s.contactId === 'me' && (
                  <button className="icon-btn status-del" onClick={(e) => { e.stopPropagation(); deleteStatus(s.id) }}>
                    <DeleteIcon size={16} />
                  </button>
                )}
              </div>
            </div>
          )
        })}

      {viewingStatus && <StatusViewer statusId={viewingStatus} onClose={() => setViewingStatus(null)} />}
    </div>
  )
}
