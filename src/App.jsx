import React, { useState } from 'react'
import { useApp } from './context/AppContext.jsx'
import Onboarding from './components/Onboarding.jsx'
import Sidebar from './components/Sidebar.jsx'
import ChatWindow from './components/ChatWindow.jsx'

export default function App() {
  const { user, activeChatId } = useApp()
  const [mobileChat, setMobileChat] = useState(false)

  if (!user?.setupDone) {
    return <Onboarding />
  }

  return (
    <div className="app-shell">
      <div className={`app ${mobileChat ? 'app-mobile-chat' : ''}`}>
        <Sidebar onMobileOpen={() => setMobileChat(true)} />
        <ChatWindow
          onMobileBack={() => setMobileChat(false)}
          key={activeChatId}
        />
      </div>
    </div>
  )
}
