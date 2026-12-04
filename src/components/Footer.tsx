import type { MouseEvent } from 'react'
import {
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { itaOnline2025, mainNavigation, schoolProfile } from '@/data/schoolData'

const SECTION_FALLBACKS: Record<string, string> = {
  announcements: 'news-ita',
  'ita-online': 'news-ita',
  'bpp-service': 'services',
  supervision: 'services',
  'learning-areas': 'structure',
}

function handleFooterScroll(
  event: MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (!href.startsWith('#')) return
  const rawId = href.slice(1)
  const target =
    document.getElementById(rawId) ??
    (SECTION_FALLBACKS[rawId]
      ? document.getElementById(SECTION_FALLBACKS[rawId])
      : null)

  if (target) {
    event.preventDefault()
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', href)
  }
}

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/85 text-foreground backdrop-blur-md dark:bg-[#051022]">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-bpp-royal via-bpp-electric to-bpp-gold"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* School Identity & Address */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={schoolProfile.logoUrl}
                alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                className="size-12 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-sm ring-1 ring-bpp-gold/45"
              />
              <div>
                <p className="text-xs font-semibold tracking-wider text-bpp-electric uppercase dark:text-bpp-cyan">
                  {schoolProfile.nameEn}
                </p>
                <h2 className="mt-0.5 text-xl font-bold text-bpp-navy dark:text-white">
                  {schoolProfile.nameTh}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {schoolProfile.affiliation} · {schoolProfile.schoolGroup}
                </p>
              </div>
            </div>

            <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <MapPin
                className="mt-1 size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan"
                aria-hidden="true"
              />
              <span>{schoolProfile.address}</span>
            </p>

            <div className="flex flex-wrap gap-3 pt-1 text-sm">
              <a
                href={`tel:${schoolProfile.phone.replace(/-/g, '')}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 font-medium text-bpp-navy transition-colors hover:border-bpp-electric/45 hover:text-bpp-royal dark:text-slate-100 dark:hover:text-bpp-cyan"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                <span>{schoolProfile.phone}</span>
              </a>

              <a
                href={`mailto:${schoolProfile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 font-medium text-bpp-navy transition-colors hover:border-bpp-electric/45 hover:text-bpp-royal dark:text-slate-100 dark:hover:text-bpp-cyan"
              >
                <Mail className="size-3.5" aria-hidden="true" />
                <span>{schoolProfile.email}</span>
              </a>
            </div>
          </div>

          {/* Quick Section Links */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-bpp-navy dark:text-white">
              เมนูลัดภายในเว็บไซต์
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {mainNavigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterScroll(e, item.href)}
                    className="text-muted-foreground transition-colors hover:text-bpp-royal dark:hover:text-bpp-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* External Portals: ITA 2025 & Facebook */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-bold text-bpp-navy dark:text-white">
              ช่องทางอย่างเป็นทางการ
            </h3>

            <a
              href={itaOnline2025.mainPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-2xl border border-bpp-gold/40 bg-bpp-gold/15 px-4 py-3 text-sm font-semibold text-bpp-navy transition-colors hover:bg-bpp-gold/25 dark:text-amber-200"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-amber-600 dark:text-bpp-gold" aria-hidden="true" />
                <span>ITA Online 2025</span>
              </span>
              <ExternalLink className="size-3.5 opacity-80" aria-hidden="true" />
            </a>

            <a
              href={schoolProfile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-secondary/60 px-4 py-3 text-sm font-semibold text-bpp-navy transition-colors hover:border-bpp-electric/45 hover:text-bpp-royal dark:text-slate-100 dark:hover:text-bpp-cyan"
            >
              <span className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 text-bpp-electric"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Facebook โรงเรียนบ้านป่าไผ่</span>
              </span>
              <ExternalLink className="size-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 โรงเรียนบ้านป่าไผ่ (Banpaphai School)</p>
          <p>
            ผู้รับผิดชอบเว็บไซต์: {schoolProfile.webmaster.name} (โทร.{' '}
            {schoolProfile.webmaster.phone})
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
