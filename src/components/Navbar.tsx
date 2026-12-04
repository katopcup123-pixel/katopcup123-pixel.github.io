import { useEffect, useState, type MouseEvent } from 'react'
import { ExternalLink, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react'
import { itaOnline2025, mainNavigation, schoolProfile } from '@/data/schoolData'
import { cn } from '@/lib/utils'

export interface NavbarProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const SECTION_FALLBACKS: Record<string, string> = {
  announcements: 'news-ita',
  'ita-online': 'news-ita',
  'bpp-service': 'services',
  supervision: 'services',
  'learning-areas': 'structure',
}

function scrollToTarget(href: string) {
  if (!href.startsWith('#')) return
  const rawId = href.slice(1)
  const target =
    document.getElementById(rawId) ??
    (SECTION_FALLBACKS[rawId]
      ? document.getElementById(SECTION_FALLBACKS[rawId])
      : null)

  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', href)
  }
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('#')) {
      event.preventDefault()
      scrollToTarget(href)
      setMobileOpen(false)
    }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full glass-nav transition-shadow duration-300',
        scrolled && 'shadow-md shadow-bpp-royal/10 dark:shadow-black/35'
      )}
    >
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-bpp-royal via-bpp-electric to-bpp-gold"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* School Crest & Identity */}
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, '#hero')}
          className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-bpp-royal via-bpp-electric to-bpp-cyan text-white shadow-sm shadow-bpp-royal/30 ring-1 ring-white/40 transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              className="size-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 3L26 7.5V15.5C26 21.8 21.7 26.9 16 29C10.3 26.9 6 21.8 6 15.5V7.5L16 3Z"
                stroke="currentColor"
                strokeWidth="1.8"
                fill="rgba(255,255,255,0.12)"
              />
              <path
                d="M16 8V24M16 14C13.5 14 11.5 12.2 11.5 9.8C13.9 9.8 16 11.6 16 14ZM16 17.5C18.5 17.5 20.5 15.7 20.5 13.3C18.1 13.3 16 15.1 16 17.5Z"
                stroke="#FFB300"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-bold tracking-tight text-bpp-navy sm:text-base dark:text-white">
              {schoolProfile.nameTh}
            </span>
            <span className="truncate text-[11px] font-medium tracking-wider text-bpp-electric uppercase dark:text-bpp-cyan">
              {schoolProfile.nameEn}
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {mainNavigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="rounded-lg px-2 py-1.5 text-xs font-medium whitespace-nowrap text-bpp-navy/85 transition-colors hover:bg-bpp-electric/10 hover:text-bpp-royal focus-visible:outline-2 focus-visible:outline-ring xl:px-2.5 xl:text-[13px] dark:text-slate-200 dark:hover:bg-bpp-cyan/10 dark:hover:text-bpp-cyan"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: ITA Quick Link, Theme Toggle, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={itaOnline2025.mainPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="เปิดศูนย์ข้อมูล ITA Online 2025 (เปิดแท็บใหม่)"
            className="hidden items-center gap-1.5 rounded-full border border-bpp-gold/45 bg-bpp-gold/15 px-3 py-1.5 text-xs font-semibold text-bpp-navy transition-all hover:bg-bpp-gold/25 focus-visible:outline-2 focus-visible:outline-ring sm:inline-flex dark:border-bpp-gold/40 dark:bg-bpp-gold/20 dark:text-amber-200 dark:hover:bg-bpp-gold/30"
          >
            <ShieldCheck className="size-3.5 text-amber-600 dark:text-bpp-gold" />
            <span>ITA 2025</span>
            <ExternalLink className="size-3 opacity-75" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด'
            }
            className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card/80 text-bpp-navy transition-colors hover:border-bpp-electric/45 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring dark:text-bpp-cyan"
          >
            {theme === 'dark' ? (
              <Sun className="size-4 text-bpp-gold" />
            ) : (
              <Moon className="size-4 text-bpp-royal" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card/80 text-bpp-navy transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring lg:hidden dark:text-white"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Responsive Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-card/95 px-4 pt-3 pb-5 backdrop-blur-xl lg:hidden dark:bg-[#061428]/95"
        >
          <nav aria-label="เมนูนำทางมือถือ" className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {mainNavigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-bpp-navy transition-colors hover:bg-secondary hover:text-bpp-royal focus-visible:outline-2 focus-visible:outline-ring dark:text-slate-100 dark:hover:bg-bpp-electric/15 dark:hover:text-bpp-cyan"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-border pt-3">
            <a
              href={itaOnline2025.mainPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-bpp-gold/45 bg-bpp-gold/15 px-4 py-2.5 text-sm font-semibold text-bpp-navy transition-colors hover:bg-bpp-gold/25 dark:text-amber-200"
            >
              <ShieldCheck className="size-4 text-amber-600 dark:text-bpp-gold" />
              <span>เปิดศูนย์ข้อมูล ITA Online 2025</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
