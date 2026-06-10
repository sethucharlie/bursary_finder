'use client'
import { useState, useEffect } from 'react'
import LeftNav from './LeftNav'
import RightPanel from './RightPanel'
import BottomNav from './BottomNav'

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const [navCollapsed, setNavCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('vuka-nav')
    if (saved === 'collapsed') setNavCollapsed(true)
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--vk-bg)' }}>

      <div
        className="hidden md:block"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: navCollapsed ? 52 : 200,
          height: '100vh',
          zIndex: 40,
          transition: 'width 0.2s ease',
          overflow: 'visible',
        }}
      >
        <LeftNav onCollapsedChange={setNavCollapsed} />
      </div>

      <div
        className="md:mr-[320px] pb-[60px] md:pb-0"
        style={{
          minHeight: '100vh',
          marginLeft: navCollapsed ? 52 : 200,
          transition: 'margin-left 0.2s ease',
        }}
      >
        {children}
      </div>

      <div
        className="hidden md:block"
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          width: 320,
          height: '100vh',
          zIndex: 40,
        }}
      >
        <RightPanel />
      </div>

      <div className="md:hidden">
        <BottomNav />
      </div>

    </div>
  )
}
