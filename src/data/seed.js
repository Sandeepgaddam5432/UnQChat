// Seed data for the demo. Everything here can be modified at runtime and is
// persisted to localStorage.

export const PRESET_AVATARS = ['#e91e63', '#9c27b0', '#ff9800', '#00bcd4', '#4caf50', '#f44336', '#3f51b5', '#8bc34a']

export function colorFor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return PRESET_AVATARS[Math.abs(hash) % PRESET_AVATARS.length]
}

export function makeContact(name, extras = {}) {
  return {
    id: 'c_' + name.toLowerCase().replace(/[^a-z0-9]/g, ''),
    name,
    status: 'Hey there! I am using UnQChat.',
    online: false,
    lastSeen: Date.now() - 5 * 60000,
    ...extras,
  }
}

export const SEED_CONTACTS = [
  makeContact('Ravi Teja', { online: true, status: 'Chill aipoyi life enjoy chestha 😎' }),
  makeContact('Sneha Reddy', { online: true, status: 'Coffee = life ☕' }),
  makeContact('Arjun Kumar', { status: 'Emo, edho chetha' }),
  makeContact('Priya Sharma', { online: true, status: 'Available, msg chey 👍' }),
  makeContact('Vikram Patel', { status: 'Busy in meeting', lastSeen: Date.now() - 25 * 60000 }),
  makeContact('Aisha Khan', { status: 'Designing things 🎨' }),
  makeContact('Family Group', { status: 'Family 😍', lastSeen: Date.now() - 2 * 3600000 }),
  makeContact('Team UnQ', { status: 'Code, coffee, repeat 💻' }),
]

export const AUTO_REPLIES = [
  'Sare, message chusa 👍',
  'Ha, emayyindi?',
  'Bagaundi 👌',
  'Konchem time kaavali, tarwatha reply chestha',
  'Ha nijamga!',
  'Nuvvu kuda naa friend ki cheppu 😄',
  'Okay, undi',
  'Classic! 😂',
  'Ee time lo edho pani jarugutondi, tarwatha matladdam',
  'Cool, nenu okappudu ade chesa',
  'Thanks for the update!',
  'Sare, aa plan ki manam ready 🤝',
]

export const EMOJIS = [
  '😀','😁','😂','🤣','😊','😇','🙂','😉','😍','🥰','😘','😜','🤪','😎','🤓','🥳','😏','😅','😢','😭','😤','😡','🤔','🤫','🫡','👍','👎','👌','✌️','🤞','🤙','💪','👏','🙌','👋','🤝','❤️','🧡','💛','💚','💙','💜','🖤','💔','💯','✨','🔥','🎉','🎂','⚽','🏏','🚀','☕','🍕','🍺','🌹','🙏','🕉️','🇮🇳',
]

// Build initial chat history per contact
export function buildSeedChats() {
  const now = Date.now()
  const chats = []

  const ravi = SEED_CONTACTS[0]
  chats.push({
    id: 'chat_ravi',
    contactId: ravi.id,
    pinned: true,
    unread: 2,
    muted: false,
    messages: [
      { id: uid('m'), from: 'them', text: 'Hey, eda oka plan chesa', time: now - 40 * 60000, status: 'read' },
      { id: uid('m'), from: 'me', text: 'Em plan? cheppu 😄', time: now - 38 * 60000, status: 'read' },
      { id: uid('m'), from: 'them', text: 'Oka trip, weekend ki. Nuvvu raavadam final a!', time: now - 35 * 60000, status: 'read' },
      { id: uid('m'), from: 'them', text: 'Aa weather chudandi, super ga undi 🌦️', time: now - 6 * 60000, status: 'read' },
    ],
  })

  const sneha = SEED_CONTACTS[1]
  chats.push({
    id: 'chat_sneha',
    contactId: sneha.id,
    pinned: false,
    unread: 0,
    muted: false,
    messages: [
      { id: uid('m'), from: 'me', text: 'Coffee ki veldama?', time: now - 3 * 3600000, status: 'read' },
      { id: uid('m'), from: 'them', text: 'Ya ya, kachitanga! Naaku oka cold coffee', time: now - 3 * 3600000 + 60000, status: 'read' },
      { id: uid('m'), from: 'me', text: 'Done ☕', time: now - 2.9 * 3600000, status: 'read' },
    ],
  })

  const arjun = SEED_CONTACTS[2]
  chats.push({
    id: 'chat_arjun',
    contactId: arjun.id,
    pinned: false,
    unread: 0,
    muted: false,
    messages: [
      { id: uid('m'), from: 'them', text: 'Project deadline postponed!', time: now - 26 * 3600000, status: 'read' },
      { id: uid('m'), from: 'me', text: 'Finally! relief 🙌', time: now - 25 * 3600000, status: 'read' },
    ],
  })

  const priya = SEED_CONTACTS[3]
  chats.push({
    id: 'chat_priya',
    contactId: priya.id,
    pinned: false,
    unread: 1,
    muted: true,
    messages: [
      { id: uid('m'), from: 'me', text: 'Photos send chey anna 😁', time: now - 20 * 3600000, status: 'read' },
      { id: uid('m'), from: 'them', text: 'Enni sarlu adigithe! chesa, chudu 🎨', time: now - 19 * 3600000, status: 'read' },
    ],
  })

  const family = SEED_CONTACTS[6]
  chats.push({
    id: 'chat_family',
    contactId: family.id,
    pinned: true,
    unread: 0,
    muted: false,
    messages: [
      { id: uid('m'), from: 'them', text: 'Anna, pelli ki vachestunnava? 😅', time: now - 50 * 3600000, status: 'read' },
      { id: uid('m'), from: 'me', text: 'Ha, amma! pakka', time: now - 49 * 3600000, status: 'read' },
      { id: uid('m'), from: 'them', text: 'Bale, anna ki intiki chala rojulu ayindi', time: now - 49 * 3600000 + 120000, status: 'read' },
    ],
  })

  return chats
}

export function buildSeedStatuses() {
  const now = Date.now()
  return [
    { id: uid('s'), contactId: SEED_CONTACTS[0].id, text: 'Weekend trip loading... 🏍️', time: now - 2 * 3600000, viewed: false },
    { id: uid('s'), contactId: SEED_CONTACTS[1].id, text: 'Fresh cold coffee ☕😋', time: now - 5 * 3600000, viewed: false },
    { id: uid('s'), contactId: SEED_CONTACTS[3].id, text: 'Sunset view 🌇', time: now - 8 * 3600000, viewed: true },
    { id: uid('s'), contactId: SEED_CONTACTS[2].id, text: 'Annitiki time untundi, chill', time: now - 24 * 3600000, viewed: true },
  ]
}

function uid(p) {
  return `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}
