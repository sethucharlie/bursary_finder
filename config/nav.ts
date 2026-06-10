import { Layers, CheckSquare, User, Bell, Settings } from 'lucide-react'

export const PRIMARY_NAV = [
  { label: 'Opportunities', href: '/',   icon: Layers      },
  { label: 'Tracker', href: '/tracker', icon: CheckSquare },
  { label: 'Profile', href: '/profile', icon: User        },
]

export const UTILITY_NAV = [
  { label: 'Notifications', href: '/notifications', icon: Bell     },
  { label: 'Settings',      href: '/settings',      icon: Settings },
]
