import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import ChatList from './ChatList.jsx'
import StatusTab from './StatusTab.jsx'
import CallsTab from './CallsTab.jsx'
import ProfileModal from './ProfileModal.jsx'
import NewChatModal from './NewChatModal.jsx'
import { SearchIcon, ChatIcon, StatusIcon, CallsIcon, MoreIcon } from './Icons.jsx'
import { formatChatTime, presenceText } from '../utils/helpers.js'

export default function Sidebar({ onMobileOpen }) {
  const {
    user,
    contacts,
    chats,
    sortedChats,
    activeTab,
    setActiveTab,
    activeChatId,
    openChat,
    theme,
    setTheme,
  } = useApp()

  const [search, setSearch] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const [showNewChat, setShowNewChat] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const filtered = sortedChats.filter((chat) => {
    if (!search.trim()) return true
    const contact = contacts.find((c) => c.id === chat.contactId)
    const name = contact?.name || ''
    const lastMsg = chat.messages[chat.messages.length - 1]?.text || ''
    return name.toLowerCase().includes(search.toLowerCase()) || lastMsg.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="sidebar">
      {/* Sidebar header */}
      <div className="sidebar-header">
        <button className="icon-btn avatar-btn" onClick={() => setShowProfile(true)} title="Profile">
          <Avatar name={user.name} color={user.color} size={36} />
        </button>
        <div className="sidebar-header-actions">
          <button className="icon-btn" onClick={() => setShowNewChat(true)} title="New chat">
            <ChatIcon size={22} />
          </button>
          <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle theme">
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
          <div className="menu-wrap">
            <button className="icon-btn" onClick={() => setMenuOpen((v) => !v)} title="Menu">
              <MoreIcon size={22} />
            </button>
            {menuOpen && (
              <div className="dropdown" onMouseLeave={() => setMenuOpen(false)}>
                <button onClick={() => { setMenuOpen(false); setShowProfile(true) }}>Profile settings</button>
                <button onClick={() => { setMenuOpen(false); setShowNewChat(true) }}>New chat</button>
                <button onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); setMenuOpen(false) }}>
                  {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <div className="search-box">
          <SearchIcon size={18} />
          <input
            type="text"
            placeholder={activeTab === 'chats' ? 'Search or start a new chat' : 'Search'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>×</button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab ${activeTab === 'chats' ? 'tab-active' : ''}`} onClick={() => setActiveTab('chats')}>
          <ChatIcon size={20} />
          <span>Chats</span>
        </button>
        <button className={`tab ${activeTab === 'status' ? 'tab-active' : ''}`} onClick={() => setActiveTab('status')}>
          <StatusIcon size={20} />
          <span>Status</span>
        </button>
        <button className={`tab ${activeTab === 'calls' ? 'tab-active' : ''}`} onClick={() => setActiveTab('calls')}>
          <CallsIcon size={20} />
          <span>Calls</span>
        </button>
      </div>

      {/* Content */}
      <div className="sidebar-content">
        {activeTab === 'chats' && <ChatList chats={filtered} onOpen={(id) => { openChat(id); onMobileOpen && onMobileOpen() }} />}
        {activeTab === 'status' && <StatusTab />}
        {activeTab === 'calls' && <CallsTab search={search} />}
      </div>

      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      {showNewChat && <NewChatModal onClose={() => setShowNewChat(false)} />}
    </div>
  )
}
