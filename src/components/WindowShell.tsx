import { useEffect, useState, type ReactNode } from 'react'
import {
  Building2,
  ClipboardCheck,
  ExternalLink,
  Home,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Newspaper,
  Phone,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react'
import { SchoolMascots } from '@/components/SchoolMascots'
import { Dock, DockIcon } from '@/components/ui/dock'
import { Particles } from '@/components/ui/particles'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { itaOnline2025, schoolProfile } from '@/data/schoolData'
import { PAGE_ROUTES, type PageId } from '@/lib/router'
import { cn } from '@/lib/utils'

export interface WindowShellProps {
  activePage: PageId
  onNavigate: (page: PageId) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  children: ReactNode
}

const PAGE_ICONS: Record<PageId, typeof Home> = {
  home: Home,
  about: Building2,
  staff: Users,
  structure: Network,
  news: Newspaper,
  services: LayoutGrid,
  supervision: ClipboardCheck,
  contact: PhoneCall,
}

export function WindowShell({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  children,
}: WindowShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showMascots, setShowMascots] = useState(true)

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleSelectPage = (page: PageId) => {
    onNavigate(page)
    setMobileOpen(false)
  }

  return (
    <div className="relative min-h-screen px-2.5 pt-3 pb-28 sm:px-5 sm:pt-5 lg:px-8">
      {/* Top Viewport Glowing Scroll Progress */}
      <ScrollProgress className="z-[60] h-[3px] bg-linear-to-r from-[#0D47A1] via-[#1E88E5] to-[#FFB300] shadow-[0_0_12px_rgba(30,136,229,0.65)]" />

      {/* Ambient Interactive Particle Canvas */}
      <Particles
        className="pointer-events-none fixed inset-0 z-0"
        quantity={45}
        ease={80}
        size={0.6}
        color={theme === 'dark' ? '#90CAF9' : '#1E88E5'}
      />

      {/* Desktop Bamboo & School Mascot Decorations */}
      <SchoolMascots showDecorations={showMascots} />

      {/* Main macOS Liquid Glass Window */}
      <div className="macos-window relative z-20 mx-auto max-w-7xl overflow-hidden">
        {/* Top macOS Traffic-Light Bar + Running Welcome Marquee */}
        <div className="flex items-center gap-3 border-b border-border/70 bg-white/55 px-3.5 py-2 backdrop-blur-md sm:px-5 dark:bg-white/5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="size-3 rounded-full bg-[#FF5F57] shadow-xs" />
            <span className="size-3 rounded-full bg-[#FEBC2E] shadow-xs" />
            <span className="size-3 rounded-full bg-[#28C840] shadow-xs" />
          </div>

          <div className="min-w-0 flex-1 overflow-hidden rounded-full border border-white/60 bg-white/65 px-3 py-1 dark:border-white/10 dark:bg-black/25">
            <div className="ticker-strip text-xs font-bold text-bpp-navy dark:text-sky-100">
              <span className="pr-12 whitespace-nowrap">
                ยินดีต้อนรับสู่เว็บไซต์โรงเรียนบ้านป่าไผ่ · {schoolProfile.affiliation} · {schoolProfile.motto} · ก่อตั้ง {schoolProfile.foundedYearTh}
              </span>
              <span className="pr-12 whitespace-nowrap" aria-hidden="true">
                ยินดีต้อนรับสู่เว็บไซต์โรงเรียนบ้านป่าไผ่ · {schoolProfile.affiliation} · {schoolProfile.motto} · ก่อตั้ง {schoolProfile.foundedYearTh}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMascots((prev) => !prev)}
            aria-pressed={showMascots}
            aria-label={
              showMascots
                ? 'ซ่อนตัวการ์ตูนและต้นไผ่ตกแต่ง'
                : 'แสดงตัวการ์ตูนและต้นไผ่ตกแต่ง'
            }
            title={showMascots ? 'ซ่อนการ์ตูนตกแต่ง' : 'แสดงการ์ตูนตกแต่ง'}
            className={cn(
              'hidden size-8 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-ring xl:inline-flex',
              showMascots
                ? 'border-bpp-emerald/45 bg-bpp-emerald/15 text-bpp-emerald hover:bg-bpp-emerald/25'
                : 'border-border bg-card/85 text-muted-foreground hover:border-bpp-electric/45 hover:bg-secondary'
            )}
          >
            <Sparkles className="size-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด'
            }
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card/85 text-bpp-navy transition-colors hover:border-bpp-electric/45 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring dark:text-bpp-cyan"
          >
            {theme === 'dark' ? (
              <Sun className="size-4 text-bpp-gold" />
            ) : (
              <Moon className="size-4 text-bpp-royal" />
            )}
          </button>
        </div>

        {/* School Brand Header & Multi-Page Tab Navigation */}
        <header className="glass-nav px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleSelectPage('home')}
              className="group flex min-w-0 items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-ring"
            >
              <img
                src={schoolProfile.logoUrl}
                alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                className="size-11 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-sm ring-2 ring-bpp-gold/45 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="min-w-0">
                <span className="block truncate text-base font-extrabold tracking-tight text-bpp-navy sm:text-lg dark:text-white">
                  {schoolProfile.nameTh}
                </span>
                <span className="block truncate text-[11px] font-semibold tracking-wider text-bpp-electric uppercase dark:text-bpp-cyan">
                  {schoolProfile.nameEn} · {schoolProfile.schoolGroup}
                </span>
              </span>
            </button>

            <div className="flex items-center gap-2">
              <a
                href={itaOnline2025.mainPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="เปิดศูนย์ข้อมูล ITA Online 2025 (เปิดแท็บใหม่)"
                className="hidden items-center gap-1.5 rounded-full border border-bpp-gold/50 bg-bpp-gold/15 px-3.5 py-1.5 text-xs font-bold text-bpp-navy transition-all hover:bg-bpp-gold/25 focus-visible:outline-2 focus-visible:outline-ring sm:inline-flex dark:text-amber-200"
              >
                <ShieldCheck
                  className="size-3.5 text-amber-600 dark:text-bpp-gold"
                  aria-hidden="true"
                />
                <span>ITA Online 2025</span>
                <ExternalLink className="size-3 opacity-75" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-page-menu"
                aria-label={mobileOpen ? 'ปิดเมนูหน้าเว็บไซต์' : 'เปิดเมนูหน้าเว็บไซต์'}
                className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card/85 text-bpp-navy transition-colors hover:bg-secondary lg:hidden dark:text-white"
              >
                {mobileOpen ? (
                  <X className="size-5" aria-hidden="true" />
                ) : (
                  <Menu className="size-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Page Tabs */}
          <nav
            aria-label="เมนูเปลี่ยนหน้าเว็บไซต์"
            className="mt-3 hidden flex-wrap items-center gap-1.5 lg:flex"
          >
            {PAGE_ROUTES.map((route) => {
              const Icon = PAGE_ICONS[route.id]
              const isActive = activePage === route.id
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => handleSelectPage(route.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-ring',
                    isActive
                      ? 'bg-gradient-to-r from-bpp-royal to-bpp-electric text-white shadow-md shadow-bpp-royal/25'
                      : 'border border-border/70 bg-white/70 text-bpp-navy hover:border-bpp-electric/40 hover:bg-white dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15'
                  )}
                >
                  <Icon
                    className="size-3.5"
                    style={isActive ? undefined : { color: route.color }}
                    aria-hidden="true"
                  />
                  <span>{route.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div
              id="mobile-page-menu"
              className="mt-3 grid grid-cols-2 gap-2 border-t border-border/70 pt-3 sm:grid-cols-4 lg:hidden"
            >
              {PAGE_ROUTES.map((route) => {
                const Icon = PAGE_ICONS[route.id]
                const isActive = activePage === route.id
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => handleSelectPage(route.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors',
                      isActive
                        ? 'bg-bpp-royal text-white shadow-sm'
                        : 'border border-border/70 bg-card/85 text-bpp-navy dark:text-slate-100'
                    )}
                  >
                    <Icon
                      className="size-4 shrink-0"
                      style={isActive ? undefined : { color: route.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{route.shortLabel}</span>
                  </button>
                )
              })}
              <a
                href={itaOnline2025.mainPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl border border-bpp-gold/45 bg-bpp-gold/15 px-3 py-2 text-xs font-bold text-bpp-navy sm:col-span-4 dark:text-amber-200"
              >
                <ShieldCheck className="size-4 text-amber-600 dark:text-bpp-gold" />
                <span>เปิดศูนย์ข้อมูล ITA Online 2025</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
          )}
        </header>

        {/* Active Page Viewport (One Page At A Time) */}
        <main id="main-content" className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>

        {/* Compact Window Footer */}
        <footer className="border-t border-border/70 bg-white/45 px-5 py-5 text-xs text-muted-foreground backdrop-blur-md sm:px-7 dark:bg-black/20">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-bpp-navy dark:text-white">
                <MapPin className="size-3.5 text-bpp-electric" aria-hidden="true" />
                <span>{schoolProfile.address}</span>
              </span>
              <a
                href={`tel:${schoolProfile.phone.replace(/-/g, '')}`}
                className="inline-flex items-center gap-1 font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
              >
                <Phone className="size-3" aria-hidden="true" />
                <span>{schoolProfile.phone}</span>
              </a>
              <a
                href={`mailto:${schoolProfile.email}`}
                className="inline-flex items-center gap-1 font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
              >
                <Mail className="size-3" aria-hidden="true" />
                <span>{schoolProfile.email}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>ผู้ดูแลเว็บไซต์: {schoolProfile.webmaster.name}</span>
              <span>© 2026 {schoolProfile.nameTh}</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Bottom macOS Magic UI Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 hidden justify-center px-4 md:flex">
        <div className="pointer-events-auto">
          <Dock
            iconSize={42}
            iconMagnification={58}
            iconDistance={120}
            className="mt-0 h-[62px] rounded-full border border-white/75 bg-white/72 px-3 shadow-2xl shadow-bpp-royal/20 backdrop-blur-xl dark:border-bpp-cyan/25 dark:bg-[#081A36]/82"
          >
            {PAGE_ROUTES.map((route) => {
              const Icon = PAGE_ICONS[route.id]
              const isActive = activePage === route.id
              return (
                <DockIcon key={route.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => handleSelectPage(route.id)}
                    aria-label={route.label}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative flex size-full items-center justify-center rounded-full text-white shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-ring',
                      isActive && 'ring-2 ring-bpp-gold ring-offset-2 ring-offset-white dark:ring-offset-[#081A36]'
                    )}
                    style={{
                      background: `linear-gradient(135deg, ${route.color}, #0D47A1)`,
                    }}
                  >
                    <Icon className="size-4.5" aria-hidden="true" />
                    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full bg-bpp-navy px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-bpp-royal">
                      {route.label}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-bpp-gold"
                      />
                    )}
                  </button>
                </DockIcon>
              )
            })}
          </Dock>
        </div>
      </div>
    </div>
  )
}

export default WindowShell
