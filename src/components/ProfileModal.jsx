import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import { CloseIcon } from './Icons.jsx'
import { PRESET_AVATARS } from '../data/seed.js'

export default function ProfileModal({ onClose }) {
  const { user, updateUser, theme, setTheme } = useApp()
  const [name, setName] = useState(user.name)
  const [status, setStatus] = useState(user.status)
  const [color, setColor] = useState(user.color)

  const save = () => {
    updateUser({
      name: name.trim() || user.name,
      status: status.trim(),
      color,
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button className="icon-btn" onClick={onClose}><CloseIcon size={22} /></button>
          <span className="modal-title">Profile</span>
        </div>

        <div className="profile-avatar">
          <Avatar name={name || user.name} color={color} size={80} />
          <div className="avatar-picker profile-picker">
            {PRESET_AVATARS.map((c) => (
              <button
                key={c}
                type="button"
                className={`avatar-opt ${color === c ? 'avatar-opt-active' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
                aria-label="color"
              />
            ))}
          </div>
        </div>

        <div className="profile-fields">
          <label className="field">
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
          </label>
          <label className="field">
            <span>About / Status</span>
            <input value={status} onChange={(e) => setStatus(e.target.value)} maxLength={120} />
          </label>
        </div>

        <div className="profile-theme">
          <span className="field-label">Theme</span>
          <div className="theme-toggle">
            <button
              className={`theme-opt ${theme === 'dark' ? 'theme-opt-active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              🌙 Dark
            </button>
            <button
              className={`theme-opt ${theme === 'light' ? 'theme-opt-active' : ''}`}
              onClick={() => setTheme('light')}
            >
              ☀️ Light
            </button>
          </div>
        </div>

        <button className="btn-primary btn-block" onClick={save}>Save</button>
      </div>
    </div>
  )
}
