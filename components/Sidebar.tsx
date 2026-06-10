'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Settings, ChevronLeft, ChevronRight } from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'
import { PRIMARY_NAV } from '@/config/nav'

interface SidebarProps {
  onCollapsedChange?: (collapsed: boolean) => void
}

export default function Sidebar({ onCollapsedChange }: SidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('vuka-sidebar')
    if (saved === 'collapsed') {
      setCollapsed(true)
      onCollapsedChange?.(true)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleCollapsed = () => {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem('vuka-sidebar', next ? 'collapsed' : 'expanded')
    onCollapsedChange?.(next)
  }

  return (
    <aside
      style={{
        width: collapsed ? 64 : 220,
        transition: 'width 0.2s ease',
        height: '100vh',
        position: 'sticky',
        top: 0,
        background: 'var(--vk-surface)',
        borderRight: '1px solid var(--vk-border)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 56,
          padding: '0 16px',
          borderBottom: '1px solid var(--vk-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: -0.5,
            fontFamily: 'var(--vk-font)',
            color: 'var(--vk-text-primary)',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ color: 'var(--vk-green)' }}>V</span>
          {!collapsed && 'uka'}
        </span>
        {!collapsed && <ThemeToggle />}
      </div>

      {/* Primary nav */}
      <nav style={{ padding: '12px 8px', flex: 1 }}>
        {PRIMARY_NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              title={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: collapsed ? 0 : 10,
                padding: '8px 12px',
                borderRadius: 2,
                textDecoration: 'none',
                background: active ? 'var(--vk-surface-alt)' : 'transparent',
                color: active ? 'var(--vk-text-primary)' : 'var(--vk-text-secondary)',
                marginBottom: 2,
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                if (!active) (e.currentTarget as HTMLElement).style.background = 'var(--vk-surface-alt)'
              }}
              onMouseLeave={e => {
                if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'
              }}
            >
              <Icon size={16} />
              {!collapsed && <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Utility row */}
      <div
        style={{
          padding: '12px 8px',
          borderTop: '1px solid var(--vk-border)',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <Link
          href="/notifications"
          title="Notifications"
          style={{
            flex: collapsed ? 'none' : 1,
            width: collapsed ? 32 : undefined,
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 8,
            padding: '8px 12px',
            borderRadius: 2,
            background: 'transparent',
            textDecoration: 'none',
            color: 'var(--vk-text-secondary)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--vk-surface-alt)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'transparent'
          }}
        >
          <Bell size={16} color="var(--vk-text-secondary)" />
          {!collapsed && (
            <>
              <span style={{ fontSize: 13, fontWeight: 500 }}>Notifications</span>
              <span
                style={{
                  marginLeft: 'auto',
                  minWidth: 16,
                  height: 16,
                  background: 'var(--vk-green)',
                  borderRadius: 8,
                  fontSize: 9,
                  fontWeight: 600,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                3
              </span>
            </>
          )}
        </Link>

        {!collapsed && (
          <Link
            href="/settings"
            aria-label="Settings"
            style={{
              width: 32,
              height: 32,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'transparent',
              borderRadius: 2,
              cursor: 'pointer',
              color: 'var(--vk-text-tertiary)',
              textDecoration: 'none',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'var(--vk-surface-alt)'
              el.style.color = 'var(--vk-text-secondary)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
              el.style.color = 'var(--vk-text-tertiary)'
            }}
          >
            <Settings size={16} />
          </Link>
        )}
      </div>

      {/* Collapse toggle */}
      <div
        style={{
          borderTop: '1px solid var(--vk-border)',
          padding: 12,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <button
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--vk-text-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 4,
          }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  )
}
