import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import EmojiPicker from './EmojiPicker.jsx'
import { EmojiIcon, AttachIcon, MicIcon, SendIcon, CloseIcon } from './Icons.jsx'

export default function MessageInput({ chatId }) {
  const { sendMessage } = useApp()
  const [text, setText] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)
  const [showAttach, setShowAttach] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    sendMessage(chatId, text)
    setText('')
    setShowEmoji(false)
    setShowAttach(false)
  }

  return (
    <div className="input-area">
      {showEmoji && <EmojiPicker onPick={(em) => setText((t) => t + em)} onClose={() => setShowEmoji(false)} />}
      {showAttach && (
        <div className="attach-menu">
          <div className="attach-option">
            <span className="attach-emoji">🖼️</span> Image
          </div>
          <div className="attach-option">
            <span className="attach-emoji">📎</span> Document
          </div>
          <div className="attach-option">
            <span className="attach-emoji">🎧</span> Audio
          </div>
          <div className="attach-option">
            <span className="attach-emoji">📍</span> Location
          </div>
          <div className="attach-option">
            <span className="attach-emoji">👤</span> Contact
          </div>
        </div>
      )}

      <form className="input-bar" onSubmit={submit}>
        <button
          type="button"
          className="icon-btn"
          onClick={() => { setShowEmoji((v) => !v); setShowAttach(false) }}
          title="Emoji"
        >
          {showEmoji ? <CloseIcon size={22} /> : <EmojiIcon size={22} />}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => { setShowAttach((v) => !v); setShowEmoji(false) }}
          title="Attach"
        >
          <AttachIcon size={22} />
        </button>
        <input
          className="msg-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          autoFocus
        />
        {text.trim() ? (
          <button type="submit" className="send-btn" title="Send">
            <SendIcon size={20} />
          </button>
        ) : (
          <button type="button" className="icon-btn" title="Voice message">
            <MicIcon size={22} />
          </button>
        )}
      </form>
    </div>
  )
}
