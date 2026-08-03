import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { buildSeedChats, buildSeedStatuses, SEED_CONTACTS, AUTO_REPLIES, makeContact } from '../data/seed.js'
import { uid } from '../utils/helpers.js'

const STORAGE_KEY = 'unqchat-state-v1'

const AppContext = createContext(null)

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    /* ignore */
  }
  return null
}

export function AppProvider({ children }) {
  const saved = loadState()

  const [user, setUser] = useState(
    saved?.user || {
      id: 'me',
      name: 'You',
      status: 'Hello there! I am using UnQChat.',
      color: '#008069',
    },
  )
  const [theme, setTheme] = useState(saved?.theme || 'dark')
  const [contacts, setContacts] = useState(saved?.contacts || SEED_CONTACTS)
  const [chats, setChats] = useState(saved?.chats || buildSeedChats())
  const [statuses, setStatuses] = useState(saved?.statuses || buildSeedStatuses())
  const [activeTab, setActiveTab] = useState(saved?.activeTab || 'chats')
  const [activeChatId, setActiveChatId] = useState(saved?.activeChatId || null)
  const [viewingStatus, setViewingStatus] = useState(null)
  const [onlineSince] = useState(Date.now())

  // Auto-reply timers
  const replyTimers = useRef({})

  // Persist everything
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, theme, contacts, chats, statuses, activeTab, activeChatId }),
      )
    } catch (e) {
      /* storage full - ignore */
    }
  }, [user, theme, contacts, chats, statuses, activeTab, activeChatId])

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Set "online" status for some contacts periodically
  useEffect(() => {
    const t = setInterval(() => {
      setContacts((prev) =>
        prev.map((c) => {
          if (c.online) return c
          // randomly flip a contact to online occasionally
          if (Math.random() < 0.02) {
            return { ...c, online: true }
          }
          return c
        }),
      )
    }, 12000)
    return () => clearInterval(t)
  }, [])

  function contactById(id) {
    return contacts.find((c) => c.id === id) || makeContact('Unknown')
  }

  // Read a chat (clear unread)
  function openChat(chatId) {
    setActiveChatId(chatId)
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c)))
  }

  function sendMessage(chatId, text) {
    const chat = chats.find((c) => c.id === chatId)
    if (!chat || !text.trim()) return

    const msg = { id: uid('m'), from: 'me', text: text.trim(), time: Date.now(), status: 'sent' }
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, messages: [...c.messages, msg] } : c,
      ),
    )

    // Mark as delivered, then read (simulated) then auto-reply
    setTimeout(() => markMessageStatus(chatId, msg.id, 'delivered'), 800)
    setTimeout(() => markMessageStatus(chatId, msg.id, 'read'), 1600)

    scheduleAutoReply(chatId)
  }

  function markMessageStatus(chatId, msgId, status) {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              messages: c.messages.map((m) => (m.id === msgId ? { ...m, status } : m)),
            }
          : c,
      ),
    )
  }

  function scheduleAutoReply(chatId) {
    const chat = chats.find((c) => c.id === chatId)
    if (!chat) return
    // clear existing timer for this chat
    if (replyTimers.current[chatId]) clearTimeout(replyTimers.current[chatId])

    const delay = 2500 + Math.random() * 4000
    replyTimers.current[chatId] = setTimeout(() => {
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)]
      const msg = { id: uid('m'), from: 'them', text: reply, time: Date.now(), status: 'read' }
      setChats((prev) => {
        const target = prev.find((c) => c.id === chatId)
        // only auto reply if this chat is still open/active
        const isActive = activeChatId === chatId
        return prev.map((c) =>
          c.id === chatId
            ? {
                ...c,
                messages: [...c.messages, msg],
                unread: isActive ? 0 : c.unread + 1,
              }
            : c,
        )
      })
      delete replyTimers.current[chatId]
    }, delay)
  }

  // New chat with a contact
  function createChat(contactId) {
    let existing = chats.find((c) => c.contactId === contactId)
    if (existing) {
      openChat(existing.id)
      return existing.id
    }
    const newChat = {
      id: uid('chat'),
      contactId,
      pinned: false,
      unread: 0,
      muted: false,
      messages: [],
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(newChat.id)
    return newChat.id
  }

  function deleteChat(chatId) {
    setChats((prev) => prev.filter((c) => c.id !== chatId))
    if (activeChatId === chatId) setActiveChatId(null)
  }

  function clearChat(chatId) {
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, messages: [] } : c)))
  }

  function togglePin(chatId) {
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, pinned: !c.pinned } : c)))
  }

  function toggleMute(chatId) {
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, muted: !c.muted } : c)))
  }

  function updateUser(partial) {
    setUser((prev) => ({ ...prev, ...partial }))
  }

  function updateContact(contactId, partial) {
    setContacts((prev) => prev.map((c) => (c.id === contactId ? { ...c, ...partial } : c)))
  }

  function addContact(contact) {
    setContacts((prev) => [contact, ...prev])
    return contact.id
  }

  function addStatus(text) {
    const s = { id: uid('s'), contactId: 'me', text, time: Date.now(), viewed: false }
    setStatuses((prev) => [s, ...prev])
    setViewingStatus(s.id)
  }

  function markStatusViewed(statusId) {
    setStatuses((prev) => prev.map((s) => (s.id === statusId ? { ...s, viewed: true } : s)))
  }

  function deleteStatus(statusId) {
    setStatuses((prev) => prev.filter((s) => s.id !== statusId))
    if (viewingStatus === statusId) setViewingStatus(null)
  }

  const sortedChats = useMemo(() => {
    return [...chats].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      const lastA = a.messages[a.messages.length - 1]?.time || 0
      const lastB = b.messages[b.messages.length - 1]?.time || 0
      return lastB - lastA
    })
  }, [chats])

  const value = {
    user,
    theme,
    setTheme,
    contacts,
    chats,
    sortedChats,
    statuses,
    activeTab,
    setActiveTab,
    activeChatId,
    setActiveChatId,
    viewingStatus,
    setViewingStatus,
    onlineSince,
    contactById,
    openChat,
    sendMessage,
    createChat,
    deleteChat,
    clearChat,
    togglePin,
    toggleMute,
    updateUser,
    updateContact,
    addContact,
    addStatus,
    markStatusViewed,
    deleteStatus,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
