'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Layers, CheckSquare, User, Bell, Settings, ChevronLeft, ChevronRight } from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'

const NAV_ITEMS = [
  { label: 'Opportunities', href: '/',        icon: Layers      },
  { label: 'Tracker',       href: '/tracker', icon: CheckSquare },
  { label: 'Profile',       href: '/profile', icon: User        },
]

interface LeftNavProps {
  onCollapsedChange?: (collapsed: boolean) => void
}

function Tooltip({ label }: { label: string }) {
  return (
    <div style={{
      position: 'absolute',
      left: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%)',
      background: '#1A1A17',
      color: '#ffffff',
      fontSize: 11,
      fontWeight: 500,
      padding: '4px 10px',
      borderRadius: 4,
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
      zIndex: 100,
    }}>
      <div style={{
        position: 'absolute',
        right: '100%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 0,
        height: 0,
        border: '4px solid transparent',
        borderRightColor: '#1A1A17',
      }} />
      {label}
    </div>
  )
}

export default function LeftNav({ onCollapsedChange }: LeftNavProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('vuka-nav')
    const isCollapsed = saved === 'collapsed'
    setCollapsed(isCollapsed)
    onCollapsedChange?.(isCollapsed)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggle = () => {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem('vuka-nav', next ? 'collapsed' : 'expanded')
    onCollapsedChange?.(next)
    setHoveredItem(null)
  }

  return (
    <div style={{
      width: collapsed ? 52 : 200,
      height: '100vh',
      background: 'var(--vk-surface)',
      borderRight: '1px solid var(--vk-border)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.2s ease',
      position: 'relative',
      overflow: 'visible',
      flexShrink: 0,
    }}>

      {/* Logo area */}
      <div style={{
        height: 48,
        flexShrink: 0,
        borderBottom: '1px solid var(--vk-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        padding: collapsed ? 0 : '0 16px',
        overflow: 'hidden',
      }}>
        {collapsed ? (
          <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--vk-green)' }}>V</span>
        ) : (
          <span style={{ fontSize: 16, fontWeight: 500, letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>
            <span style={{ color: 'var(--vk-green)' }}>V</span>
            <span style={{ color: 'var(--vk-text-primary)' }}>uka</span>
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav style={{
        padding: '8px 0',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: collapsed ? 'center' : 'stretch',
        gap: 2,
      }}>
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href
          return (
            <div
              key={href}
              style={{ position: 'relative', display: 'flex', padding: collapsed ? 0 : '0 8px' }}
              onMouseEnter={() => setHoveredItem(label)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link href={href} style={{ textDecoration: 'none', width: '100%' }}>
                {collapsed ? (
                  <div style={{
                    width: 36,
                    height: 32,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 2,
                    cursor: 'pointer',
                    background: active ? 'var(--vk-surface-alt)' : 'transparent',
                    color: active ? 'var(--vk-text-primary)' : 'var(--vk-text-tertiary)',
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--vk-surface-alt)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = active ? 'var(--vk-surface-alt)' : 'transparent' }}
                  >
                    <Icon size={16} />
                  </div>
                ) : (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '7px 10px',
                    borderRadius: 2,
                    cursor: 'pointer',
                    background: active ? 'var(--vk-surface-alt)' : 'transparent',
                    color: active ? 'var(--vk-text-primary)' : 'var(--vk-text-secondary)',
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--vk-surface-alt)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = active ? 'var(--vk-surface-alt)' : 'transparent' }}
                  >
                    <Icon size={15} />
                    <span style={{ fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden' }}>{label}</span>
                  </div>
                )}
              </Link>
              {collapsed && hoveredItem === label && <Tooltip label={label} />}
            </div>
          )
        })}
      </nav>

      {/* Utility row */}
      <div style={{
        padding: '8px 0',
        borderTop: '1px solid var(--vk-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: collapsed ? 'center' : 'stretch',
        gap: collapsed ? 10 : 2,
      }}>
        <ThemeToggle />

        {/* Notifications */}
        <div
          style={{ position: 'relative', display: 'flex', padding: collapsed ? 0 : '0 8px' }}
          onMouseEnter={() => setHoveredItem('Notifications')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <Link href="/notifications" style={{ textDecoration: 'none', width: '100%' }}>
            {collapsed ? (
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 32 }}>
                <Bell size={16} color="var(--vk-text-secondary)" />
                <span style={{
                  position: 'absolute',
                  top: 3,
                  right: 3,
                  minWidth: 12,
                  height: 12,
                  background: 'var(--vk-green)',
                  borderRadius: 6,
                  fontSize: 8,
                  fontWeight: 500,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>3</span>
              </div>
            ) : (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '7px 10px',
                borderRadius: 2,
                cursor: 'pointer',
                color: 'var(--vk-text-secondary)',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--vk-surface-alt)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
              >
                <Bell size={15} />
                <span style={{ fontSize: 12, fontWeight: 500, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>Notifications</span>
                <span style={{
                  minWidth: 18,
                  height: 18,
                  background: 'var(--vk-green)',
                  borderRadius: 9,
                  fontSize: 9,
                  fontWeight: 500,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                  flexShrink: 0,
                }}>3</span>
              </div>
            )}
          </Link>
          {collapsed && hoveredItem === 'Notifications' && <Tooltip label="Notifications" />}
        </div>

        {/* Settings */}
        <div
          style={{ position: 'relative', display: 'flex', padding: collapsed ? 0 : '0 8px' }}
          onMouseEnter={() => setHoveredItem('Settings')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <Link href="/settings" style={{ textDecoration: 'none', width: '100%' }}>
            {collapsed ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 32 }}>
                <Settings size={14} color="var(--vk-text-tertiary)" />
              </div>
            ) : (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '7px 10px',
                borderRadius: 2,
                cursor: 'pointer',
                color: 'var(--vk-text-secondary)',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--vk-surface-alt)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
              >
                <Settings size={15} />
                <span style={{ fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden' }}>Settings</span>
              </div>
            )}
          </Link>
          {collapsed && hoveredItem === 'Settings' && <Tooltip label="Settings" />}
        </div>
      </div>

      {/* Edge tab */}
      <div
        onClick={toggle}
        style={{
          position: 'absolute',
          right: -12,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 12,
          height: 32,
          background: 'var(--vk-surface)',
          border: '0.5px solid var(--vk-border)',
          borderLeft: 'none',
          borderRadius: '0 4px 4px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 50,
        }}
      >
        {collapsed
          ? <ChevronRight size={10} color="var(--vk-text-tertiary)" />
          : <ChevronLeft size={10} color="var(--vk-text-tertiary)" />
        }
      </div>
    </div>
  )
}
