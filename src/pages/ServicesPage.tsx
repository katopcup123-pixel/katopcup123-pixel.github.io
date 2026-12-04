import {
  Award,
  BookOpen,
  ExternalLink,
  FileText,
  HeartHandshake,
  Home,
  Lock,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { Meteors } from '@/components/ui/meteors'
import { ShineBorder } from '@/components/ui/shine-border'
import { bppServices, type BppServiceSystem } from '@/data/schoolData'
import { cn } from '@/lib/utils'

const SERVICE_META: Record<
  string,
  { icon: typeof FileText; color: string; category: string }
> = {
  bdms: { icon: FileText, color: '#22C7F4', category: 'งานเอกสาร' },
  'home-visit': { icon: Home, color: '#39D56F', category: 'งานนักเรียน' },
  lunch: {
    icon: UtensilsCrossed,
    color: '#FFE019',
    category: 'งานสวัสดิการ',
  },
  certificates: {
    icon: Award,
    color: '#EC1B93',
    category: 'ผลงานและเกียรติบัตร',
  },
  'classroom-admin': {
    icon: BookOpen,
    color: '#8D77FF',
    category: 'งานชั้นเรียน',
  },
  'student-care': {
    icon: HeartHandshake,
    color: '#FF8A35',
    category: 'ดูแลช่วยเหลือ',
  },
}

function getPlatformBadge(type: BppServiceSystem['platformType']) {
  if (type === 'apps_script') return 'Google Apps Script'
  if (type === 'google_sites_redirect') return 'พอร์ทัลโรงเรียน'
  return 'กำลังเตรียมระบบ'
}

export function ServicesPage() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#230633] via-[#0B1F4E] to-[#083B7E] p-5 text-white shadow-2xl sm:p-8">
      {/* Neon Aurora Orbs (Inspired by Original BPP Service Portal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 size-72 rounded-full bg-[#9D0059]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-20 size-80 rounded-full bg-[#1B64D8]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Meteors
          number={16}
          className="bg-[#22C7F4]/80 shadow-[0_0_8px_#22C7F4]"
        />
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <BlurFade delay={0.03}>
          <div className="flex flex-col gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22C7F4]/40 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#22C7F4] backdrop-blur-md">
                <span>BANPAPHAI SCHOOL PORTAL</span>
              </span>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                <AuroraText
                  colors={['#22C7F4', '#90CAF9', '#EC1B93', '#FFE019']}
                  className="py-0.5 leading-snug"
                >
                  BPP Service
                </AuroraText>{' '}
                · ระบบงานภายในโรงเรียน
              </h1>
              <p className="mt-1.5 max-w-2xl text-xs text-sky-100/85 sm:text-sm">
                ศูนย์รวมทางเข้าสู่ระบบงานธุรการ เยี่ยมบ้านนักเรียน อาหารกลางวัน เกียรติบัตร และการดูแลช่วยเหลือนักเรียนในหน้าเดียว
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-xs text-emerald-100 backdrop-blur-md">
              <ShieldCheck
                className="mt-0.5 size-4 shrink-0 text-emerald-300"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-white">ปรับปรุงความปลอดภัยแล้ว</p>
                <p className="mt-0.5 text-[11px] text-emerald-100/90">
                  ไม่ฝังรหัสผ่านไว้ในหน้าเว็บ การยืนยันตัวตนทำผ่านบัญชี Google ของแต่ละระบบโดยตรง
                </p>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* 6 Neon Glass Service Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {bppServices.map((service, idx) => {
            const meta = SERVICE_META[service.id] ?? {
              icon: FileText,
              color: '#22C7F4',
              category: 'ระบบงาน',
            }
            const Icon = meta.icon
            const isActive = service.status === 'active' && Boolean(service.url)

            return (
              <BlurFade key={service.id} delay={0.04 * idx}>
                <div
                  className={cn(
                    'relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl transition-all',
                    isActive
                      ? 'hover:-translate-y-1 hover:border-white/40 hover:bg-white/15'
                      : 'opacity-80'
                  )}
                >
                  {isActive && (
                    <ShineBorder
                      borderWidth={1.5}
                      duration={10 + idx}
                      shineColor={[meta.color, '#22C7F4', '#FFE019']}
                    />
                  )}

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="flex size-12 items-center justify-center rounded-2xl shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${meta.color}, #0D47A1)`,
                        }}
                      >
                        <Icon className="size-6 text-white" aria-hidden="true" />
                      </span>

                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-[11px] font-bold',
                          isActive
                            ? 'bg-emerald-400/20 text-emerald-200'
                            : 'bg-amber-400/20 text-amber-200'
                        )}
                      >
                        {isActive ? 'พร้อมใช้งาน' : 'เร็วๆ นี้ / กำลังพัฒนา'}
                      </span>
                    </div>

                    <p className="mt-4 text-[11px] font-bold text-[#90CAF9]">
                      {meta.category} · {getPlatformBadge(service.platformType)}
                    </p>
                    <h2 className="mt-1 text-lg font-extrabold text-white">
                      {service.name}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-sky-100/80">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3">
                    {isActive && service.url ? (
                      <a
                        href={service.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#0E2D52]"
                      >
                        <span>เปิดใช้งานระบบ</span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-xs font-bold text-white/65"
                      >
                        <Lock className="size-3.5" aria-hidden="true" />
                        <span>กำลังพัฒนา (ยังไม่เปิดใช้งาน)</span>
                      </button>
                    )}
                  </div>
                </div>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ServicesPage
