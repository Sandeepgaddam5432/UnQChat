import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import { CloseIcon, SearchIcon } from './Icons.jsx'
import { makeContact } from '../data/seed.js'

export default function NewChatModal({ onClose }) {
  const { contacts, createChat, addContact, openChat } = useApp()
  const [q, setQ] = useState('')

  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()))

  const startWith = (contactId) => {
    const chatId = createChat(contactId)
    openChat(chatId)
    onClose()
  }

  const createNew = () => {
    const id = addContact(makeContact(q.trim()))
    const chatId = createChat(id)
    openChat(chatId)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal newchat-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button className="icon-btn" onClick={onClose}><CloseIcon size={22} /></button>
          <span className="modal-title">New chat</span>
        </div>
        <div className="modal-search">
          <SearchIcon size={18} />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search contacts or enter a new name"
          />
        </div>
        {q.trim() && !contacts.some((c) => c.name.toLowerCase() === q.trim().toLowerCase()) && (
          <button className="new-contact-row" onClick={createNew}>
            <Avatar name={q.trim()} color="#008069" size={40} />
            <span>Create & chat with "{q.trim()}"</span>
          </button>
        )}
        <div className="modal-list">
          {filtered.map((c) => (
            <div className="new-chat-row" key={c.id} onClick={() => startWith(c.id)}>
              <Avatar name={c.name} color={c.color} size={42} online={c.online} />
              <div className="new-chat-info">
                <span className="new-chat-name">{c.name}</span>
                <span className="new-chat-status">{c.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
