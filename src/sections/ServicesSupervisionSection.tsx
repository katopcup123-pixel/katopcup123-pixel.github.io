import { useState, type ComponentType } from 'react'
import {
  Award,
  BookOpenCheck,
  Building2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartHandshake,
  Home,
  Layers,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Utensils,
} from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { Dock, DockIcon } from '@/components/ui/dock'
import { MagicCard } from '@/components/ui/magic-card'
import {
  bppServices,
  supervisionParts,
  supervisionSemester,
  type BppServiceSystem,
} from '@/data/schoolData'
import { cn } from '@/lib/utils'

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  bdms: FileText,
  'home-visit': Home,
  lunch: Utensils,
  certificate: Award,
  'class-admin': BookOpenCheck,
  'student-care': HeartHandshake,
}

const PLATFORM_LABELS: Record<BppServiceSystem['platformType'], string> = {
  google_sites_redirect: 'Google Sites Portal',
  apps_script: 'Google Apps Script',
  pending: 'กำลังพัฒนา',
}

const PART_ICONS: Record<number, ComponentType<{ className?: string }>> = {
  1: Building2,
  2: Sparkles,
  3: ShieldCheck,
  4: GraduationCap,
}

export function ServicesSupervisionSection() {
  const [activePartNumber, setActivePartNumber] = useState<number>(
    supervisionParts[0]?.partNumber ?? 1
  )

  const activePart =
    supervisionParts.find((part) => part.partNumber === activePartNumber) ??
    supervisionParts[0]

  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 md:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: BPP Service พอร์ทัลระบบงานภายในโรงเรียน */}
        <div id="bpp-service" className="scroll-mt-24">
          <BlurFade inView>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-bpp-electric/25 bg-bpp-electric/10 px-3.5 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                  <Layers className="size-3.5" aria-hidden="true" />
                  <span>BPP Service · พอร์ทัลระบบงานภายใน</span>
                </div>
                <h2
                  id="services-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  ศูนย์รวมระบบสารสนเทศโรงเรียนบ้านป่าไผ่
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  เข้าถึง 6 ระบบงานหลักสำหรับครูและบุคลากรผ่านทางเข้าเดียวที่ทันสมัยและปลอดภัย
                </p>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-bpp-emerald/30 bg-bpp-emerald/10 px-4 py-3 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200 lg:max-w-sm">
                <LockKeyhole
                  className="mt-0.5 size-4 shrink-0 text-bpp-emerald"
                  aria-hidden="true"
                />
                <span>
                  เพื่อความปลอดภัย ระบบเว็บพอร์ทัลไม่มีการเก็บรหัสผ่านในฝั่งเบราว์เซอร์
                  การยืนยันตัวตนจะดำเนินการโดยตรงบนบัญชี Google / Apps Script ของแต่ละระบบ
                </span>
              </div>
            </div>
          </BlurFade>

          {/* Futuristic macOS-inspired Dock Launcher */}
          <BlurFade delay={0.08} inView>
            <div className="mt-8 flex flex-col items-center">
              <Dock
                iconSize={44}
                iconMagnification={64}
                iconDistance={120}
                className="mt-0 border-bpp-electric/25 bg-card/80 px-4 shadow-lg"
                aria-label="ทางลัดระบบงาน BPP Service"
              >
                {bppServices.map((service) => {
                  const Icon = SERVICE_ICONS[service.id] ?? FileText
                  const isActive =
                    service.status === 'active' && Boolean(service.url)

                  return (
                    <DockIcon
                      key={service.id}
                      className={cn(
                        'group relative rounded-2xl transition-colors',
                        isActive
                          ? 'bg-bpp-electric/12 text-bpp-royal hover:bg-bpp-royal hover:text-white dark:bg-bpp-cyan/15 dark:text-bpp-cyan dark:hover:bg-bpp-electric dark:hover:text-white'
                          : 'cursor-not-allowed bg-muted/80 text-muted-foreground opacity-65'
                      )}
                    >
                      {isActive && service.url ? (
                        <a
                          href={service.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`เปิดระบบ${service.name}`}
                          title={service.name}
                          className="flex size-full items-center justify-center"
                        >
                          <Icon className="size-5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          aria-label={`${service.name} (เร็วๆ นี้ / กำลังพัฒนา)`}
                          aria-disabled="true"
                          title={`${service.name} — เร็วๆ นี้ / กำลังพัฒนา`}
                          className="flex size-full items-center justify-center"
                        >
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                      )}
                    </DockIcon>
                  )
                })}
              </Dock>
              <p className="mt-3 text-xs text-muted-foreground">
                เลื่อนเมาส์บนแถบ Dock เพื่อเลือกเปิดระบบงาน หรือเลือกจากการ์ดด้านล่าง
              </p>
            </div>
          </BlurFade>

          {/* Accessible BPP Service Card Grid */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bppServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] ?? FileText
              const isActive =
                service.status === 'active' && Boolean(service.url)

              return (
                <BlurFade key={service.id} delay={0.05 * idx} inView>
                  <MagicCard
                    gradientFrom={isActive ? '#0D47A1' : '#64748b'}
                    gradientTo={isActive ? '#90CAF9' : '#94a3b8'}
                    gradientColor="rgba(30, 136, 229, 0.12)"
                    className="relative h-full rounded-2xl"
                  >
                    {isActive && idx === 2 && (
                      <BorderBeam
                        size={120}
                        duration={10}
                        colorFrom="#1E88E5"
                        colorTo="#FFB300"
                      />
                    )}
                    <div className="flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={cn(
                              'flex size-12 items-center justify-center rounded-2xl border',
                              isActive
                                ? 'border-bpp-electric/25 bg-bpp-electric/12 text-bpp-royal dark:text-bpp-cyan'
                                : 'border-border bg-muted text-muted-foreground'
                            )}
                          >
                            <Icon className="size-6" aria-hidden="true" />
                          </div>

                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                              isActive
                                ? 'bg-bpp-emerald/15 text-emerald-800 dark:text-bpp-emerald'
                                : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            )}
                          >
                            {!isActive && (
                              <Clock className="size-3" aria-hidden="true" />
                            )}
                            {isActive ? 'พร้อมใช้งาน' : 'เร็วๆ นี้ / กำลังพัฒนา'}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-bold text-foreground">
                          {service.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                        <span className="text-xs font-medium text-muted-foreground">
                          {PLATFORM_LABELS[service.platformType]}
                        </span>

                        {isActive && service.url ? (
                          <a
                            href={service.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-bpp-royal px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-bpp-electric"
                          >
                            <span>เข้าใช้งานระบบ</span>
                            <ExternalLink
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-border bg-muted px-3.5 py-2 text-xs font-semibold text-muted-foreground opacity-80"
                          >
                            <Clock className="size-3.5" aria-hidden="true" />
                            <span>เร็วๆ นี้</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </MagicCard>
                </BlurFade>
              )
            })}
          </div>
        </div>

        {/* Part B: ระบบรายงานการนิเทศภาคเรียนที่ 1/2569 */}
        <div
          id="supervision"
          className="mt-24 scroll-mt-24 rounded-3xl border border-bpp-electric/20 bg-card/75 p-6 shadow-lg backdrop-blur-xl sm:p-8 lg:p-10"
        >
          <BlurFade inView>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-bpp-gold/40 bg-bpp-gold/15 px-3.5 py-1 text-xs font-semibold text-amber-900 dark:text-bpp-gold">
                  <ClipboardCheck className="size-3.5" aria-hidden="true" />
                  <span>ระบบรายงานการนิเทศ • {supervisionSemester}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  กรอบการนิเทศการศึกษา {supervisionSemester}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  สรุปโครงสร้างการรายงานผลการนิเทศทั้ง 4 ตอน ครอบคลุมข้อมูลพื้นฐาน
                  นโยบาย 3 ดี นโยบาย 4 สร้าง และจุดเน้นของ สพฐ.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-border bg-background/80 px-4 py-2 text-xs font-semibold text-foreground md:self-auto">
                <span>จำนวนทั้งหมด</span>
                <span className="rounded-lg bg-bpp-royal px-2 py-0.5 text-white">
                  {supervisionParts.length} ตอน
                </span>
              </div>
            </div>
          </BlurFade>

          {/* Futuristic Dashboard Tabs */}
          <div
            className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label="ตอนของรายงานการนิเทศภาคเรียนที่ 1/2569"
          >
            {supervisionParts.map((part) => {
              const Icon = PART_ICONS[part.partNumber] ?? ClipboardCheck
              const isSelected = part.partNumber === activePart?.partNumber

              return (
                <button
                  key={part.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePartNumber(part.partNumber)}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border p-4 text-left transition-all',
                    isSelected
                      ? 'border-bpp-electric bg-bpp-royal text-white shadow-md'
                      : 'border-border bg-background/80 text-foreground hover:border-bpp-electric/45 hover:bg-secondary/60'
                  )}
                >
                  <div
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-xl',
                      isSelected
                        ? 'bg-white/15 text-white'
                        : 'bg-bpp-electric/12 text-bpp-royal dark:text-bpp-cyan'
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={cn(
                        'text-[11px] font-semibold uppercase tracking-wider',
                        isSelected ? 'text-bpp-cyan' : 'text-bpp-electric'
                      )}
                    >
                      Part 0{part.partNumber}
                    </div>
                    <div className="truncate text-sm font-bold">
                      {part.title}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Supervision Tab Panel */}
          {activePart && (
            <div
              role="tabpanel"
              aria-label={activePart.title}
              className="relative mt-6 overflow-hidden rounded-2xl border border-bpp-electric/25 bg-background/90 p-6 sm:p-8"
            >
              <BorderBeam
                size={150}
                duration={12}
                colorFrom="#0D47A1"
                colorTo="#90CAF9"
              />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-bpp-electric">
                      รายงานการนิเทศ {supervisionSemester}
                    </span>
                    <h4 className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
                      {activePart.title}
                    </h4>
                  </div>
                  <span className="rounded-full border border-bpp-electric/25 bg-bpp-electric/10 px-3 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                    {activePart.highlights.length} ตัวชี้วัด / ประเด็นหลัก
                  </span>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {activePart.summary}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {activePart.highlights.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-border bg-card/90 p-4 shadow-xs"
                    >
                      <div className="text-xs font-medium text-muted-foreground">
                        ประเด็นการนิเทศ
                      </div>
                      <div className="mt-1 text-base font-bold text-foreground">
                        {metric.label}
                      </div>
                      {typeof metric.topicCount === 'number' ? (
                        <div className="mt-3 flex items-baseline gap-1.5">
                          <span className="text-2xl font-extrabold text-bpp-royal dark:text-bpp-cyan">
                            {metric.topicCount}
                          </span>
                          <span className="text-xs font-medium text-muted-foreground">
                            หัวข้อประเมิน
                          </span>
                        </div>
                      ) : (
                        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-bpp-emerald">
                          <span className="size-2 rounded-full bg-bpp-emerald" />
                          <span>ครอบคลุมในรายงานนิเทศ</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ServicesSupervisionSection
