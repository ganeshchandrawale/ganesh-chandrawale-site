'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'My Thinking', href: '/thinking/' },
  { label: 'Work', href: '/work/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname?.startsWith(href.replace(/\/$/, ''))
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-[#FAF7F2]/95 backdrop-blur-sm shadow-sm border-b border-ink-200/80'
          : 'bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-ink-200/50'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3"
      >
        {/* Site name */}
        <Link
          href="/"
          className="group flex flex-col leading-none py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] rounded-sm"
        >
          <span className="font-display text-lg sm:text-xl font-bold text-[#0F4C5C] tracking-tight">
            Ganesh
          </span>
          <span className="font-sans text-[11px] text-[#B85D0E] tracking-widest uppercase font-medium">
            Chandrawale
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`link-underline font-sans text-sm font-medium transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] rounded-sm ${
                  active ? 'text-[#0F4C5C] font-semibold' : 'text-ink-700 hover:text-[#B85D0E]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center bg-[#0F4C5C] text-white font-sans text-sm font-medium px-4 py-2 min-h-[40px] rounded-sm hover:bg-[#1B7A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4791A]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile actions: direct Writing shortcut + Menu button */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/writing/"
            className="inline-flex items-center justify-center font-sans text-xs font-semibold text-[#0F4C5C] bg-[#FDF9F3] border border-ink-200 px-3 min-h-[44px] rounded-sm hover:border-[#D4791A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
          >
            Writing
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-ink-800 hover:text-[#0F4C5C] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[#FAF7F2] border-t border-ink-200 px-4 sm:px-6 py-4 shadow-md"
        >
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-ink-200/70">
            <span className="font-sans text-xs uppercase tracking-widest text-ink-500 font-medium">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                menuButtonRef.current?.focus()
              }}
              aria-label="Close menu"
              className="inline-flex items-center gap-1 font-sans text-xs font-medium text-ink-700 min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] rounded-sm"
            >
              Close <X size={16} aria-hidden="true" />
            </button>
          </div>
          <ul className="flex flex-col">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center min-h-[44px] font-sans text-base font-medium border-b border-ink-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] ${
                      active ? 'text-[#0F4C5C] font-semibold' : 'text-ink-800 hover:text-[#B85D0E]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
            <li>
              <Link
                href="/writing/ai-future-of-work/"
                onClick={() => setOpen(false)}
                className="flex items-center min-h-[44px] pl-4 font-sans text-sm font-medium text-[#B85D0E] border-b border-ink-100 hover:text-[#0F4C5C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]"
              >
                ↳ AI &amp; Future of Work
              </Link>
            </li>
            <li className="pt-3">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center w-full min-h-[44px] bg-[#0F4C5C] text-white font-sans text-sm font-medium rounded-sm hover:bg-[#1B7A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4791A]"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
