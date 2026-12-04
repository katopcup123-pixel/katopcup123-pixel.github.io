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

function scrollToSection(primaryId: string, fallbackId?: string) {
  const target =
    document.getElementById(primaryId) ??
    (fallbackId ? document.getElementById(fallbackId) : null)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function HeroSection() {
  const currentSnapshot = schoolStats.active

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
      className="relative overflow-hidden bpp-hero-glow pt-10 pb-16 sm:pt-14 sm:pb-22 lg:pt-16 lg:pb-26"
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

          {/* Official School Crest & Main Display Headline */}
          <BlurFade delay={0.12} inView>
            <h1 className="sr-only">
              {schoolProfile.nameTh} ({schoolProfile.nameEn})
            </h1>
            <div className="mt-6 flex flex-col items-center">
              <div className="mb-4 rounded-full bg-gradient-to-br from-bpp-gold/75 via-bpp-electric/45 to-bpp-royal/75 p-1 shadow-lg shadow-bpp-royal/20 ring-4 ring-white/55 dark:ring-bpp-cyan/20">
                <img
                  src={schoolProfile.logoUrl}
                  alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                  className="size-20 rounded-full bg-white p-1 object-contain sm:size-24"
                />
              </div>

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

          {/* School Vision & Motto */}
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
                <span>ข้อมูลสถานศึกษาและภาพอาคาร</span>
              </a>
            </div>
          </BlurFade>
        </div>

        {/* Futuristic Campus Showcase Banner + Live Stat Cards */}
        <BlurFade delay={0.3} inView>
          <div className="mx-auto mt-10 max-w-5xl space-y-6 sm:mt-12">
            <div className="glass-surface relative overflow-hidden rounded-3xl p-2 shadow-lg shadow-bpp-royal/15">
              <BorderBeam
                size={160}
                duration={12}
                colorFrom="#1E88E5"
                colorTo="#FFB300"
              />
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={schoolProfile.heroCampusImageUrl}
                  alt="อาคารเรียนหลัก 2 ชั้นและลานหน้าเสาธง โรงเรียนบ้านป่าไผ่"
                  className="h-56 w-full object-cover sm:h-72 lg:h-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-bpp-navy/80 via-bpp-navy/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-white sm:flex-row sm:items-end sm:justify-between sm:p-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-bpp-gold uppercase">
                      บรรยากาศสถานศึกษาจริง · อำเภอปากช่อง จังหวัดนครราชสีมา
                    </p>
                    <p className="mt-1 text-base font-bold sm:text-lg">
                      อาคารเรียนหลัก 2 ชั้น และลานกิจกรรมหน้าเสาธงโรงเรียนบ้านป่าไผ่
                    </p>
                  </div>
                  <a
                    href="#campus-gallery"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection('campus-gallery', 'about')
                    }}
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                  >
                    <span>ชมภาพอาคารทั้งหมด 6 ภาพ</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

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

            {/* Verified Info Strip */}
            <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-border/80 bg-card/70 px-4 py-3 text-xs text-muted-foreground backdrop-blur-md sm:flex-row">
              <div className="flex items-center gap-2 text-left">
                <Info
                  className="size-4 shrink-0 text-bpp-electric dark:text-bpp-cyan"
                  aria-hidden="true"
                />
                <span>
                  ก่อตั้ง {schoolProfile.foundedYearTh} · เนื้อที่ {schoolProfile.landArea} ·{' '}
                  {currentSnapshot.sourceNote}
                </span>
              </div>
              <span className="shrink-0 font-medium text-bpp-royal dark:text-bpp-cyan">
                สพป.นครราชสีมา เขต 4
              </span>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

export default HeroSection
