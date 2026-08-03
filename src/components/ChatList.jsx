import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import { formatChatTime } from '../utils/helpers.js'
import { CheckIcon, DotsIcon, PinIcon, MuteIcon, DeleteIcon } from './Icons.jsx'

function lastMessagePreview(chat) {
  const m = chat.messages[chat.messages.length - 1]
  if (!m) return { text: 'No messages yet', isMe: false, status: null }
  return { text: m.text, isMe: m.from === 'me', status: m.status }
}

function StatusTicks({ status }) {
  if (status === 'read') return <CheckIcon size={14} style={undefined} double />
  return null
}

export default function ChatList({ chats, onOpen }) {
  const { contacts, activeChatId, deleteChat, togglePin, toggleMute } = useApp()
  const [menuFor, setMenuFor] = useState(null)

  return (
    <div className="chat-list">
      {chats.length === 0 && (
        <div className="list-empty">
          <p>No chats found.</p>
          <p className="list-empty-sub">Search or start a new chat.</p>
        </div>
      )}
      {chats.map((chat) => {
        const contact = contacts.find((c) => c.id === chat.contactId)
        const preview = lastMessagePreview(chat)
        const time = chat.messages.length ? formatChatTime(chat.messages[chat.messages.length - 1].time) : ''
        const active = activeChatId === chat.id

        return (
          <div
            key={chat.id}
            className={`chat-row ${active ? 'chat-row-active' : ''}`}
            onClick={() => onOpen(chat.id)}
          >
            <Avatar name={contact?.name} color={contact?.color} size={48} online={contact?.online} />
            <div className="chat-row-main">
              <div className="chat-row-top">
                <span className="chat-name">{contact?.name || 'Unknown'}</span>
                <span className="chat-time">
                  {chat.muted && <MuteIcon size={12} />}
                  {chat.pinned && <PinIcon size={12} />}
                  {time}
                </span>
              </div>
              <div className="chat-row-bottom">
                <span className="chat-preview">
                  {preview.isMe && <CheckIcon size={14} />}
                  {preview.text}
                </span>
                <div className="chat-row-right">
                  {chat.unread > 0 && <span className="unread-badge">{chat.unread}</span>}
                  <div className="chat-menu-wrap">
                    <button
                      className="icon-btn chat-menu-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        setMenuFor(menuFor === chat.id ? null : chat.id)
                      }}
                    >
                      <DotsIcon size={18} />
                    </button>
                    {menuFor === chat.id && (
                      <div className="dropdown chat-dropdown">
                        <button onClick={(e) => { e.stopPropagation(); togglePin(chat.id); setMenuFor(null) }}>
                          {chat.pinned ? 'Unpin' : 'Pin chat'}
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); toggleMute(chat.id); setMenuFor(null) }}>
                          {chat.muted ? 'Unmute' : 'Mute notifications'}
                        </button>
                        <button
                          className="danger"
                          onClick={(e) => { e.stopPropagation(); deleteChat(chat.id); setMenuFor(null) }}
                        >
                          Delete chat
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
