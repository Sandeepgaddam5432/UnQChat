const base = (size) => ({
  width: size || 24,
  height: size || 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
})

const filled = (size) => ({
  width: size || 24,
  height: size || 24,
  viewBox: '0 0 24 24',
  fill: 'currentColor',
})

export const SearchIcon = ({ size }) => (
  <svg {...base(size)}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)

export const ChatIcon = ({ size }) => (
  <svg {...filled(size)}>
    <path d="M12 3C6.48 3 2 6.94 2 11.8c0 2.7 1.31 5.11 3.41 6.76-.1.94-.6 2.34-1.6 3.34 1.6-.22 3.14-1.04 4.11-1.9 1.28.44 2.64.68 4.08.68 5.52 0 10-3.94 10-8.8S17.52 3 12 3z" />
  </svg>
)

export const StatusIcon = ({ size }) => (
  <svg {...filled(size)}>
    <path d="M4.36 3.12A9.8 9.8 0 0 1 12 1a9.8 9.8 0 0 1 7.64 2.12A9.8 9.8 0 0 1 22 9c0 5.2-4.48 9.42-10 9.42-.57 0-1.12-.04-1.66-.13L4 22v-4.54A8.77 8.77 0 0 1 2 9a9.8 9.8 0 0 1 2.36-5.88z" />
  </svg>
)

export const CallsIcon = ({ size }) => (
  <svg {...filled(size)}>
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
)

export const VideoCallIcon = ({ size }) => (
  <svg {...base(size)}>
    <rect x="2" y="6" width="13" height="12" rx="2" />
    <polygon points="22,8 17,12 22,16 22,8" />
  </svg>
)

export const CallIcon = ({ size }) => (
  <svg {...base(size)}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.79.65 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.45a2 2 0 0 1 2.11-.45c.84.31 1.73.53 2.63.65A2 2 0 0 1 22 16.92z" />
  </svg>
)

export const MoreIcon = ({ size }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="19" r="1" />
  </svg>
)

export const EmojiIcon = ({ size }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
)

export const AttachIcon = ({ size }) => (
  <svg {...base(size)}>
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
)

export const MicIcon = ({ size }) => (
  <svg {...base(size)}>
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
)

export const SendIcon = ({ size }) => (
  <svg {...filled(size)}>
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
)

export const PinIcon = ({ size }) => (
  <svg {...base(size)}>
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1z" />
  </svg>
)

export const MuteIcon = ({ size }) => (
  <svg {...base(size)}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
)

export const DeleteIcon = ({ size }) => (
  <svg {...base(size)}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
)

export const ArchiveIcon = ({ size }) => (
  <svg {...base(size)}>
    <polyline points="21 8 21 21 3 21 3 8" />
    <rect x="1" y="3" width="22" height="5" />
    <line x1="10" y1="12" x2="14" y2="12" />
  </svg>
)

export const ArrowBackIcon = ({ size }) => (
  <svg {...base(size)}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
)

export const CloseIcon = ({ size }) => (
  <svg {...base(size)}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export const AddIcon = ({ size }) => (
  <svg {...base(size)}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

export const EditIcon = ({ size }) => (
  <svg {...base(size)}>
    <path d="M17 3a2.83 2.83 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z" />
  </svg>
)

export const CheckIcon = ({ size }) => (
  <svg {...base(size)}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export const DotsIcon = ({ size }) => (
  <svg {...filled(size)}>
    <circle cx="5" cy="12" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="19" cy="12" r="1.6" />
  </svg>
)

export const ChevronIcon = ({ size }) => (
  <svg {...base(size)}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

export const MoonIcon = ({ size }) => (
  <svg {...base(size)}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

export const SunIcon = ({ size }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="4" />
    <line x1="12" y1="20" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
    <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="4" y2="12" />
    <line x1="20" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
    <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
  </svg>
)
