import type { Metadata } from 'next'
import TopNav from '@/components/TopNav'
import './globals.css'

export const metadata: Metadata = {
  title: 'Job Notification Tracker | KodNest Premium',
  description: 'KodNest Premium Job Notification Tracker',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-kodnest-bg font-sans text-gray-900">
        <TopNav />
        {children}
      </body>
    </html>
  )
}
