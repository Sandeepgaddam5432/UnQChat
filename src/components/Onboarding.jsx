import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { PRESET_AVATARS } from '../data/seed.js'

export default function Onboarding() {
  const { updateUser } = useApp()
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [color, setColor] = useState('#008069')

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    updateUser({
      name: name.trim(),
      status: status.trim() || 'Hello there! I am using UnQChat.',
      color,
      setupDone: true,
    })
  }

  return (
    <div className="onboarding">
      <div className="onboarding-card">
        <div className="onboarding-logo">
          <img src="/unqchat.svg" alt="UnQChat" width="72" height="72" />
        </div>
        <h1>Welcome to UnQChat</h1>
        <p className="onboarding-sub">Your profile details enter chey - ee info mee profile lo kanipisthundi.</p>

        <form onSubmit={submit}>
          <div className="avatar-picker">
            {PRESET_AVATARS.map((c) => (
              <button
                type="button"
                key={c}
                className={`avatar-opt ${color === c ? 'avatar-opt-active' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
                aria-label="choose color"
              />
            ))}
          </div>

          <label className="field">
            <span>Your Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g. Ravi"
              maxLength={40}
              autoFocus
            />
          </label>

          <label className="field">
            <span>Status (optional)</span>
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="E.g. Hello there! I am using UnQChat."
              maxLength={120}
            />
          </label>

          <button type="submit" className="btn-primary btn-block" disabled={!name.trim()}>
            Start Chatting →
          </button>
        </form>

        <p className="onboarding-hint">Everything is stored locally in your browser.</p>
      </div>
    </div>
  )
}
