"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layers, CheckSquare, User, Bell } from 'lucide-react';

const MOBILE_NAV = [
  { label: 'Opportunities', href: '/',          icon: Layers      },
  { label: 'Tracker', href: '/tracker',       icon: CheckSquare },
  { label: 'Profile', href: '/profile',       icon: User        },
  { label: 'Alerts',  href: '/notifications', icon: Bell        },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        background: 'var(--vk-surface)',
        borderTop: '1px solid var(--vk-border)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}
    >
      {MOBILE_NAV.map(({ label, href, icon: Icon }) => {
        const active = pathname === href;
        const isNotifications = href === '/notifications';

        return (
          <Link
            key={href}
            href={href}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              textDecoration: 'none',
              color: active ? 'var(--vk-green)' : 'var(--vk-text-tertiary)',
            }}
          >
            <span style={{ position: 'relative' }}>
              <Icon size={20} />
              {isNotifications && (
                <span
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -6,
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    background: 'var(--vk-green)',
                    fontSize: 8,
                    fontWeight: 600,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  3
                </span>
              )}
            </span>
            <span
              style={{
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
