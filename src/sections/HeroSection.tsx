import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Building2,
  GraduationCap,
  Info,
  Sparkles,
  Users,
} from 'lucide-react'
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { NumberTicker } from '@/components/ui/number-ticker'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { SparklesText } from '@/components/ui/sparkles-text'
import { schoolProfile, schoolStats } from '@/data/schoolData'
import { cn } from '@/lib/utils'

type SnapshotMode = 'homepage' | 'info'

function scrollToSection(primaryId: string, fallbackId?: string) {
  const target =
    document.getElementById(primaryId) ??
    (fallbackId ? document.getElementById(fallbackId) : null)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function HeroSection() {
  const [snapshotMode, setSnapshotMode] = useState<SnapshotMode>('homepage')

  const currentSnapshot =
    snapshotMode === 'homepage'
      ? schoolStats.homepageDefault
      : schoolStats.infoPageDefault

  const statItems = [
    {
      id: 'students',
      label: 'นักเรียน',
      value: currentSnapshot.students,
      unit: 'คน',
      icon: GraduationCap,
      accent: 'from-bpp-royal to-bpp-electric',
    },
    {
      id: 'teachers',
      label: 'ครูและบุคลากร',
      value: currentSnapshot.teachersAndStaff,
      unit: 'คน',
      icon: Users,
      accent: 'from-bpp-electric to-bpp-cyan',
    },
    {
      id: 'executives',
      label: 'ผู้บริหารสถานศึกษา',
      value: currentSnapshot.executives,
      unit: 'คน',
      icon: Award,
      accent: 'from-amber-500 to-bpp-gold',
    },
  ]

  return (
    <section
      id="hero"
      className="relative overflow-hidden bpp-hero-glow pt-12 pb-16 sm:pt-16 sm:pb-22 lg:pt-20 lg:pb-26"
    >
      {/* Single ambient geometric backdrop */}
      <AnimatedGridPattern
        numSquares={28}
        maxOpacity={0.14}
        duration={3.5}
        repeatDelay={0.8}
        className={cn(
          '[mask-image:radial-gradient(640px_circle_at_center,white,transparent)]',
          'inset-x-0 inset-y-[-18%] h-[136%] skew-y-3 fill-bpp-electric/25 stroke-bpp-royal/15 dark:fill-bpp-cyan/20 dark:stroke-bpp-cyan/15'
        )}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Affiliation Shiny Badge */}
          <BlurFade delay={0.04} inView>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-bpp-electric/30 bg-card/85 px-4 py-1.5 shadow-sm shadow-bpp-royal/10 backdrop-blur-md dark:border-bpp-cyan/25 dark:bg-card/75">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-bpp-emerald shadow-[0_0_8px_var(--bpp-emerald)]"
              />
              <AnimatedShinyText className="max-w-full truncate text-xs font-medium text-bpp-navy sm:text-sm dark:text-slate-200">
                {schoolProfile.affiliation} · {schoolProfile.schoolGroup}
              </AnimatedShinyText>
            </div>
          </BlurFade>

          {/* Main Display Headline */}
          <BlurFade delay={0.12} inView>
            <h1 className="sr-only">
              {schoolProfile.nameTh} ({schoolProfile.nameEn})
            </h1>
            <div className="mt-6 flex flex-col items-center">
              <SparklesText
                sparklesCount={8}
                colors={{ first: '#1E88E5', second: '#FFB300' }}
                className="text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
              >
                <span className="bg-gradient-to-r from-bpp-royal via-bpp-electric to-bpp-royal bg-clip-text text-transparent dark:from-white dark:via-bpp-cyan dark:to-bpp-gold">
                  {schoolProfile.nameTh}
                </span>
              </SparklesText>

              <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.22em] text-bpp-electric uppercase sm:text-base dark:text-bpp-cyan">
                <Building2 className="size-4" aria-hidden="true" />
                <span>{schoolProfile.nameEn}</span>
              </p>
            </div>
          </BlurFade>

          {/* School Motto */}
          <BlurFade delay={0.18} inView>
            <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-bpp-royal/12 bg-card/75 px-5 py-3.5 shadow-sm backdrop-blur-md dark:border-bpp-cyan/20 dark:bg-card/60">
              <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-bpp-gold">
                คำขวัญประจำโรงเรียน
              </p>
              <p className="mt-1 text-base font-medium text-bpp-navy sm:text-lg dark:text-slate-100">
                “{schoolProfile.motto}”
              </p>
            </div>
          </BlurFade>

          {/* Primary & Secondary CTAs */}
          <BlurFade delay={0.24} inView>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
              <ShimmerButton
                type="button"
                onClick={() => scrollToSection('services', 'bpp-service')}
                shimmerColor="#90CAF9"
                background="linear-gradient(135deg, #0D47A1 0%, #1E88E5 100%)"
                className="w-full px-7 py-3.5 text-sm font-semibold shadow-lg shadow-bpp-royal/25 sm:w-auto sm:text-base"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="size-4 text-bpp-gold" aria-hidden="true" />
                  <span>BPP Service &amp; สารสนเทศ</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </ShimmerButton>

              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('about')
                }}
                className="glass-surface inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-bpp-navy transition-all hover:-translate-y-0.5 hover:border-bpp-electric/45 hover:text-bpp-royal focus-visible:outline-2 focus-visible:outline-ring sm:w-auto sm:text-base dark:text-white dark:hover:text-bpp-cyan"
              >
                <span>ข้อมูลสถานศึกษา</span>
              </a>
            </div>
          </BlurFade>
        </div>

        {/* Live Stat Cards */}
        <BlurFade delay={0.32} inView>
          <div className="mx-auto mt-12 max-w-4xl sm:mt-14">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {statItems.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.id}
                    className="glass-surface relative overflow-hidden rounded-2xl p-5 sm:p-6"
                  >
                    <BorderBeam
                      size={90}
                      duration={8}
                      delay={idx * 1.5}
                      colorFrom="#1E88E5"
                      colorTo="#FFB300"
                    />
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
                          {item.label}
                        </p>
                        <div className="mt-2 flex items-baseline gap-1.5">
                          <NumberTicker
                            value={item.value}
                            className="text-3xl font-extrabold text-bpp-navy sm:text-4xl dark:text-white"
                          />
                          <span className="text-sm font-medium text-muted-foreground">
                            {item.unit}
                          </span>
                        </div>
                      </div>
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                          item.accent
                        )}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Honest Snapshot Caption & Toggle */}
            <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card/70 px-4 py-3 text-xs text-muted-foreground backdrop-blur-md sm:flex-row">
              <div className="flex items-start gap-2 text-left">
                <Info
                  className="mt-0.5 size-4 shrink-0 text-bpp-electric dark:text-bpp-cyan"
                  aria-hidden="true"
                />
                <span>
                  {currentSnapshot.sourceNote} · {schoolStats.lastVerifiedNote}
                </span>
              </div>

              <div
                role="group"
                aria-label="เลือกชุดข้อมูลสถิติจากเว็บไซต์เดิม"
                className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-background/80 p-1"
              >
                <button
                  type="button"
                  onClick={() => setSnapshotMode('homepage')}
                  aria-pressed={snapshotMode === 'homepage'}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors',
                    snapshotMode === 'homepage'
                      ? 'bg-bpp-royal text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  หน้าแรก (73/11/1)
                </button>
                <button
                  type="button"
                  onClick={() => setSnapshotMode('info')}
                  aria-pressed={snapshotMode === 'info'}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors',
                    snapshotMode === 'info'
                      ? 'bg-bpp-royal text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  หน้าข้อมูล (63/7/1)
                </button>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

export default HeroSection
