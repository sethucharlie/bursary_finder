import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import LayoutShell from '@/components/LayoutShell'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Vuka',
  description: 'Find bursaries, internships and graduate programmes in South Africa.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={geistSans.variable}>
      <body className="antialiased" style={{ background: 'var(--vk-bg)' }}>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  )
}
