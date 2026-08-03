import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import Avatar from './Avatar.jsx'
import { CallIcon, VideoCallIcon } from './Icons.jsx'
import { formatChatTime } from '../utils/helpers.js'

const SAMPLE_CALLS = [
  { id: 'call1', contactId: 'cravi', dir: 'in', type: 'video', time: Date.now() - 2 * 3600000 },
  { id: 'call2', contactId: 'csneha', dir: 'out', type: 'audio', time: Date.now() - 6 * 3600000 },
  { id: 'call3', contactId: 'carjun', dir: 'in', type: 'audio', time: Date.now() - 26 * 3600000 },
  { id: 'call4', contactId: 'cpriya', dir: 'missed', type: 'audio', time: Date.now() - 2 * 86400000 },
]

export default function CallsTab({ search }) {
  const { contacts } = useApp()
  const calls = SAMPLE_CALLS.filter((call) => {
    if (!search.trim()) return true
    const contact = contacts.find((c) => c.id === call.contactId)
    return (contact?.name || '').toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="calls-tab">
      <div className="calls-new">
        <button className="btn-primary">
          <VideoCallIcon size={18} /> New call
        </button>
      </div>
      {calls.map((call) => {
        const contact = contacts.find((c) => c.id === call.contactId)
        const missed = call.dir === 'missed'
        return (
          <div className="call-row" key={call.id}>
            <Avatar name={contact?.name} color={contact?.color} size={48} />
            <div className="call-main">
              <span className="call-name">{contact?.name || 'Unknown'}</span>
              <span className={`call-meta ${missed ? 'missed' : ''}`}>
                {missed ? 'Missed ' : call.dir === 'in' ? 'Incoming ' : 'Outgoing '}
                {call.type === 'video' ? 'video call' : 'call'}
                <span className="call-time"> · {formatChatTime(call.time)}</span>
              </span>
            </div>
            {call.type === 'video' ? <VideoCallIcon size={20} /> : <CallIcon size={20} />}
          </div>
        )
      })}
    </div>
  )
}
