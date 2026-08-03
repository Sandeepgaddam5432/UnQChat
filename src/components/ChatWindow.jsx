import React, { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import MessageBubble from './MessageBubble.jsx'
import MessageInput from './MessageInput.jsx'
import { ArrowBackIcon, MoreIcon, SearchIcon, VideoCallIcon, CallIcon, DeleteIcon, ArchiveIcon } from './Icons.jsx'
import { formatDateHeader, presenceText } from '../utils/helpers.js'

export default function ChatWindow({ onMobileBack }) {
  const {
    chats,
    contacts,
    activeChatId,
    contactById,
    clearChat,
    deleteChat,
    openChat,
  } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollRef = useRef(null)

  const chat = chats.find((c) => c.id === activeChatId)
  const contact = chat ? contactById(chat.contactId) : null

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [activeChatId, chat?.messages.length])

  if (!chat || !contact) {
    return <EmptyState />
  }

  // Build date-separated messages
  const dated = []
  let lastKey = ''
  chat.messages.forEach((m) => {
    const key = new Date(m.time).toDateString()
    if (key !== lastKey) {
      dated.push({ type: 'date', label: formatDateHeader(m.time), key })
      lastKey = key
    }
    dated.push({ type: 'msg', msg: m })
  })

  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-header">
        <button className="icon-btn mobile-back" onClick={onMobileBack}>
          <ArrowBackIcon size={22} />
        </button>
        <Avatar name={contact.name} color={contact.color} size={40} online={contact.online} />
        <div className="chat-header-user">
          <span className="chat-header-name">{contact.name}</span>
          <span className={`chat-header-presence ${contact.online ? 'online' : ''}`}>
            {contact.online ? 'online' : presenceText(contact)}
          </span>
        </div>
        <div className="chat-header-actions">
          <button className="icon-btn" title="Search"><SearchIcon size={20} /></button>
          <button className="icon-btn" title="Video call"><VideoCallIcon size={20} /></button>
          <button className="icon-btn" title="Call"><CallIcon size={20} /></button>
          <div className="menu-wrap">
            <button className="icon-btn" onClick={() => setMenuOpen((v) => !v)}><MoreIcon size={20} /></button>
            {menuOpen && (
              <div className="dropdown" onMouseLeave={() => setMenuOpen(false)}>
                <button onClick={() => { clearChat(chat.id); setMenuOpen(false) }}>Clear chat</button>
                <button className="danger" onClick={() => { deleteChat(chat.id); setMenuOpen(false) }}>Delete chat</button>
                <button onClick={() => setMenuOpen(false)}>
                  <ArchiveIcon size={14} /> Archive
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="messages" ref={scrollRef}>
        <div className="msg-encrypted">
          <span className="lock">🔒</span> Messages are end-to-end encrypted. No one outside of this chat can read them.
        </div>
        {dated.length === 0 && (
          <div className="list-empty">
            <p>No messages here yet.</p>
            <p className="list-empty-sub">Say hello 👋</p>
          </div>
        )}
        {dated.map((item, i) =>
          item.type === 'date' ? (
            <div className="date-sep" key={i}>
              <span>{item.label}</span>
            </div>
          ) : (
            <MessageBubble key={i} msg={item.msg} />
          ),
        )}
      </div>

      {/* Input */}
      <MessageInput chatId={chat.id} />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="chat-window empty-state">
      <div className="empty-inner">
        <img src="/unqchat.svg" alt="UnQChat" width="120" height="120" />
        <h2>UnQChat Web</h2>
        <p>Oka chat select chesi messages chudandi.</p>
        <p className="empty-sub">End-to-end encrypted · Stored locally</p>
      </div>
    </div>
  )
}
