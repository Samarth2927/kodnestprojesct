'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/saved', label: 'Saved' },
  { href: '/digest', label: 'Digest' },
  { href: '/settings', label: 'Settings' },
  { href: '/proof', label: 'Proof' },
] as const

export default function TopNav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-kodnest-bg border-b border-kodnest-red/10">
      <nav className="mx-auto max-w-5xl px-6 py-5" aria-label="Main navigation">
        {/* Desktop */}
        <div className="hidden md:flex md:items-center md:justify-between md:gap-8">
          <div className="flex flex-1 items-center justify-center gap-10">
            {NAV_ITEMS.map(({ href, label }) => {
              const isActive = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative font-serif text-lg tracking-wide text-gray-800 transition-colors hover:text-kodnest-red ${
                    isActive ? 'text-kodnest-red' : ''
                  }`}
                >
                  {label}
                  {isActive && (
                    <span
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-kodnest-red"
                      aria-hidden
                    />
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Mobile: hamburger + toggle */}
        <div className="flex items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded text-gray-800 hover:bg-kodnest-red/5 hover:text-kodnest-red"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile: dropdown menu */}
        {mobileOpen && (
          <div className="mt-4 flex flex-col gap-1 border-t border-kodnest-red/10 pt-4 md:hidden">
            {NAV_ITEMS.map(({ href, label }) => {
              const isActive = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded px-4 py-3 font-serif text-lg ${
                    isActive
                      ? 'bg-kodnest-red/10 text-kodnest-red'
                      : 'text-gray-800 hover:bg-kodnest-red/5 hover:text-kodnest-red'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </div>
        )}
      </nav>
    </header>
  )
}
