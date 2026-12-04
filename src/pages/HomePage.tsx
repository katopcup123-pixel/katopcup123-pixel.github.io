import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Award,
  Building2,
  ClipboardCheck,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  LayoutGrid,
  Megaphone,
  Network,
  Newspaper,
  PhoneCall,
  PlaySquare,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { motion, MotionConfig } from 'motion/react'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { Dock, DockIcon } from '@/components/ui/dock'
import { MagicCard } from '@/components/ui/magic-card'
import { Marquee } from '@/components/ui/marquee'
import { NumberTicker } from '@/components/ui/number-ticker'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { ShineBorder } from '@/components/ui/shine-border'
import { WordRotate } from '@/components/ui/word-rotate'
import {
  DirectorCard,
  ThaiCalendarWidget,
  ThaiClockWidget,
} from '@/components/SchoolWidgets'
import {
  bannerFallbackUrl,
  campusGallery,
  educationNewsLinks,
  faqKnowledgeBase,
  originalBannerUrl,
  publicRelationsUrl,
  schoolProfile,
  schoolStats,
  schoolYoutubeVideos,
  type CampusPhoto,
} from '@/data/schoolData'
import type { PageId } from '@/lib/router'
import { cn } from '@/lib/utils'

export interface HomePageProps {
  onNavigate: (page: PageId) => void
}

const MOTTO_PHRASES = [
  'เรียนดี',
  'กีฬาเด่น',
  'เน้นคุณธรรม',
  'น้อมนำหลักปรัชญาของเศรษฐกิจพอเพียง',
]

const QUICK_LAUNCH_DOCK_ITEMS: Array<{
  page: PageId
  label: string
  color: string
  glow: string
  icon: typeof Building2
}> = [
  {
    page: 'about',
    label: 'ข้อมูลสถานศึกษา',
    color: 'from-[#2D9CDB] to-[#0D47A1]',
    glow: 'shadow-[#2D9CDB]/40',
    icon: Building2,
  },
  {
    page: 'staff',
    label: 'ครูและบุคลากร',
    color: 'from-[#45B36B] to-[#1B7F46]',
    glow: 'shadow-[#45B36B]/40',
    icon: Users,
  },
  {
    page: 'structure',
    label: 'โครงสร้างบริหาร',
    color: 'from-[#6C5CE7] to-[#3B2DB8]',
    glow: 'shadow-[#6C5CE7]/40',
    icon: Network,
  },
  {
    page: 'news',
    label: 'ประชาสัมพันธ์ & YouTube',
    color: 'from-[#F2994A] to-[#D97706]',
    glow: 'shadow-[#F2994A]/40',
    icon: Newspaper,
  },
  {
    page: 'services',
    label: 'BPP Service',
    color: 'from-[#D85DA1] to-[#9D0059]',
    glow: 'shadow-[#D85DA1]/40',
    icon: LayoutGrid,
  },
  {
    page: 'supervision',
    label: 'นิเทศ 1/2569',
    color: 'from-[#FF9500] to-[#C25E00]',
    glow: 'shadow-[#FF9500]/40',
    icon: ClipboardCheck,
  },
  {
    page: 'contact',
    label: 'ติดต่อสอบถาม',
    color: 'from-[#2BB3B8] to-[#0E7490]',
    glow: 'shadow-[#2BB3B8]/40',
    icon: PhoneCall,
  },
]

export function HomePage({ onNavigate }: HomePageProps) {
  const [bannerSrc, setBannerSrc] = useState<string>(originalBannerUrl)
  const [showPrIframe, setShowPrIframe] = useState<boolean>(true)
  const [zoomPhoto, setZoomPhoto] = useState<CampusPhoto | null>(null)

  const stats = schoolStats.active

  useEffect(() => {
    if (!zoomPhoto) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomPhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomPhoto])

  const statCards = [
    {
      id: 'students',
      label: 'นักเรียน',
      value: stats.students,
      unit: 'คน',
      icon: GraduationCap,
      gradient: 'from-[#0D47A1] to-[#1E88E5]',
      beamFrom: '#1E88E5',
      beamTo: '#FFB300',
    },
    {
      id: 'teachers',
      label: 'ครูและบุคลากร',
      value: stats.teachersAndStaff,
      unit: 'คน',
      icon: Users,
      gradient: 'from-[#2E9F54] to-[#36A852]',
      beamFrom: '#36A852',
      beamTo: '#90CAF9',
    },
    {
      id: 'executives',
      label: 'ผู้บริหาร',
      value: stats.executives,
      unit: 'คน',
      icon: Award,
      gradient: 'from-[#6C5CE7] to-[#1E88E5]',
      beamFrom: '#6C5CE7',
      beamTo: '#FFB300',
    },
  ]

  return (
    <div className="space-y-6">
      {/* 1. Original Hero Banner + Floating Magnetic Quick-Launch Dock */}
      <div>
        <section
          aria-label="แบนเนอร์โรงเรียนบ้านป่าไผ่"
          className="relative aspect-[1600/420] w-full max-h-[420px] overflow-hidden rounded-3xl bg-bpp-navy/10 shadow-xl shadow-bpp-royal/15"
        >
          <img
            src={bannerSrc}
            onError={() => {
              if (bannerSrc !== bannerFallbackUrl) {
                setBannerSrc(bannerFallbackUrl)
              }
            }}
            alt="แบนเนอร์หลักโรงเรียนบ้านป่าไผ่"
            className="size-full object-cover object-center"
          />

          {/* Sleek Diagonal Light Sweep Shimmer Overlay (keeps artwork completely clear) */}
          <MotionConfig reducedMotion="user">
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{
                repeat: Infinity,
                repeatDelay: 4.5,
                duration: 2.2,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
          </MotionConfig>

          <ShineBorder
            borderWidth={2}
            duration={11}
            shineColor={['#1E88E5', '#FFB300', '#90CAF9']}
          />
        </section>

        {/* Floating Magnetic Dock overlapping banner bottom edge */}
        <div
          aria-label="ทางลัดเข้าสู่ระบบงานหลัก"
          className="relative z-10 mx-auto -mt-7 w-fit max-w-full px-2"
        >
          <div className="hidden md:block">
            <Dock
              iconSize={44}
              iconMagnification={62}
              iconDistance={130}
              className="mt-0 h-[62px] gap-2.5 rounded-2xl border-white/75 bg-white/85 px-3.5 shadow-xl shadow-bpp-royal/15 backdrop-blur-xl dark:border-bpp-cyan/25 dark:bg-[#0b1f3d]/85"
            >
              {QUICK_LAUNCH_DOCK_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <DockIcon key={item.page} className="overflow-visible">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      aria-label={item.label}
                      title={item.label}
                      className={cn(
                        'group relative flex size-full items-center justify-center rounded-full bg-gradient-to-br text-white shadow-md transition-transform hover:brightness-110 focus-visible:outline-2 focus-visible:outline-ring',
                        item.color,
                        item.glow
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-bpp-navy/95 px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-card">
                        {item.label}
                      </span>
                    </button>
                  </DockIcon>
                )
              })}
            </Dock>
          </div>

          {/* Responsive Mobile Fallback Grid */}
          <div className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-4 md:hidden">
            {QUICK_LAUNCH_DOCK_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="glass-surface flex items-center gap-2 rounded-2xl p-2.5 text-left shadow-sm transition-transform active:scale-95"
                >
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                      item.color
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="truncate text-[11px] font-bold text-bpp-navy dark:text-white">
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 2. Compact School Identity & Motion Ribbon */}
      <BlurFade delay={0.04}>
        <section
          aria-label="เอกลักษณ์และคำขวัญโรงเรียน"
          className="glass-surface relative overflow-hidden rounded-3xl p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col items-center gap-3.5 text-center sm:flex-row sm:text-left">
              <div className="shrink-0 rounded-full bg-gradient-to-br from-bpp-gold via-bpp-cyan to-bpp-royal p-1 shadow-md">
                <img
                  src={schoolProfile.logoUrl}
                  alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                  className="size-16 rounded-full bg-white object-contain p-0.5 sm:size-18"
                />
              </div>

              <div className="min-w-0">
                <p>
                  <AnimatedShinyText className="mx-0 max-w-none text-[11px] font-bold tracking-wider text-bpp-electric uppercase dark:text-bpp-cyan">
                    {schoolProfile.affiliation} · {schoolProfile.schoolGroup}
                  </AnimatedShinyText>
                </p>
                <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  <AuroraText
                    colors={['#0D47A1', '#1E88E5', '#2BB3B8', '#FFB300']}
                    speed={1.2}
                  >
                    {schoolProfile.nameTh}
                  </AuroraText>
                </h1>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="rounded-full bg-bpp-gold/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-bpp-gold">
                    คำขวัญ
                  </span>
                  <WordRotate
                    words={MOTTO_PHRASES}
                    duration={2400}
                    className="text-sm font-bold text-bpp-navy sm:text-base dark:text-sky-100"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2.5 sm:flex-row lg:shrink-0">
              <RainbowButton
                type="button"
                size="lg"
                onClick={() => onNavigate('services')}
                className="w-full rounded-full font-extrabold sm:w-auto"
              >
                <Sparkles className="size-4" aria-hidden="true" />
                <span>เข้าสู่ BPP Service</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </RainbowButton>

              <ShimmerButton
                type="button"
                onClick={() => onNavigate('about')}
                shimmerColor="#90CAF9"
                background="linear-gradient(135deg, #0D47A1 0%, #1E88E5 100%)"
                className="w-full px-5 py-2.5 text-sm font-bold sm:w-auto"
              >
                <span>ประวัติและภาพอาคาร</span>
              </ShimmerButton>
            </div>
          </div>
        </section>
      </BlurFade>

      {/* 3. 2-Column Portal Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Column (8 cols) */}
        <div className="space-y-5 lg:col-span-8">
          {/* 3 Colorful Stat Cards + Vision Card */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {statCards.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.id}
                  className="relative overflow-hidden rounded-2xl shadow-sm"
                >
                  <MagicCard
                    gradientFrom={stat.beamFrom}
                    gradientTo={stat.beamTo}
                    gradientColor="rgba(30, 136, 229, 0.09)"
                    className="h-full rounded-2xl border border-border bg-card/90"
                  >
                    <div className="flex items-start justify-between gap-2 p-4 sm:p-5">
                      <div>
                        <p className="text-xs font-bold text-muted-foreground">
                          {stat.label}
                        </p>
                        <div className="mt-1.5 flex items-baseline gap-1.5">
                          <NumberTicker
                            value={stat.value}
                            className="text-3xl font-extrabold text-bpp-navy dark:text-white"
                          />
                          <span className="text-xs font-semibold text-muted-foreground">
                            {stat.unit}
                          </span>
                        </div>
                      </div>
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                          stat.gradient
                        )}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                  </MagicCard>
                  <BorderBeam
                    size={85}
                    duration={9}
                    delay={idx * 1.4}
                    colorFrom={stat.beamFrom}
                    colorTo={stat.beamTo}
                  />
                </div>
              )
            })}
          </div>

          <MagicCard
            gradientFrom="#0D47A1"
            gradientTo="#FFB300"
            gradientColor="rgba(30, 136, 229, 0.08)"
            className="rounded-2xl border border-border bg-card shadow-sm"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-bpp-royal/12 px-3 py-1 text-xs font-bold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                  วิสัยทัศน์โรงเรียนบ้านป่าไผ่
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  ก่อตั้ง {schoolProfile.foundedYearTh} · เนื้อที่{' '}
                  {schoolProfile.landArea}
                </span>
              </div>
              <p className="mt-3 text-base leading-relaxed font-semibold text-bpp-navy sm:text-lg dark:text-white">
                “{schoolProfile.vision}”
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-bpp-royal transition-colors hover:bg-bpp-royal hover:text-white dark:text-bpp-cyan"
                >
                  <span>อ่านประวัติสถานศึกษา พ.ศ. 2512 – ปัจจุบัน</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </MagicCard>

          {/* ระบบประชาสัมพันธ์โรงเรียน (Live Embed + Toggle + External Link) */}
          <section className="glass-surface overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F2994A] to-[#D97706] text-white shadow-sm">
                  <Megaphone className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                    ระบบประชาสัมพันธ์โรงเรียน
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    บอร์ดข่าวสารออนไลน์จากระบบ Google Apps Script ของโรงเรียน
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPrIframe((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-bpp-navy transition-colors hover:bg-secondary dark:text-white"
                >
                  {showPrIframe ? (
                    <>
                      <EyeOff className="size-3.5" aria-hidden="true" />
                      <span>ซ่อนหน้าต่าง</span>
                    </>
                  ) : (
                    <>
                      <Eye className="size-3.5" aria-hidden="true" />
                      <span>แสดงหน้าต่าง</span>
                    </>
                  )}
                </button>

                <a
                  href={publicRelationsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-bpp-royal px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-bpp-electric"
                >
                  <span>เปิดเต็มหน้า</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {showPrIframe && (
              <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white shadow-inner">
                <iframe
                  src={publicRelationsUrl}
                  title="ระบบประชาสัมพันธ์โรงเรียนบ้านป่าไผ่"
                  loading="lazy"
                  className="h-[340px] w-full border-0"
                />
              </div>
            )}
          </section>

          {/* ภาพกิจกรรมและอาคารสถานที่จริง */}
          <section className="glass-surface overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                ภาพกิจกรรมและอาคารสถานที่จริง
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-xs font-bold text-bpp-electric hover:underline dark:text-bpp-cyan"
              >
                ดูทั้งหมด 6 ภาพ →
              </button>
            </div>
            <Marquee pauseOnHover className="[--duration:34s] [--gap:0.85rem]">
              {campusGallery.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setZoomPhoto(photo)}
                  className="group relative w-52 shrink-0 overflow-hidden rounded-xl border border-border bg-card text-left shadow-xs"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    className="h-30 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-2.5">
                    <p className="truncate text-xs font-bold text-bpp-navy dark:text-white">
                      {photo.title}
                    </p>
                  </div>
                </button>
              ))}
            </Marquee>
          </section>

          {/* YouTube โรงเรียน (3 คลิป) */}
          <section className="glass-surface rounded-2xl p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#EF4444] to-[#B91C1C] text-white shadow-sm">
                  <PlaySquare className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                    YouTube โรงเรียน
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    วิดีโอแนะนำโรงเรียนและการจัดการเรียนรู้ Active Learning
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="text-xs font-bold text-bpp-electric hover:underline dark:text-bpp-cyan"
              >
                ดูในหน้าข่าว &amp; YouTube →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {schoolYoutubeVideos.map((video) => (
                <div
                  key={video.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-card/90 shadow-xs"
                >
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 p-3">
                    <h3 className="line-clamp-2 text-xs font-bold text-bpp-navy dark:text-white">
                      {video.title}
                    </h3>
                    <a
                      href={video.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:underline dark:text-red-400"
                    >
                      <span>เปิดบน YouTube</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* กระดานถามตอบ (Top 3 FAQs) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <HelpCircle
                  className="size-4 text-bpp-royal dark:text-bpp-cyan"
                  aria-hidden="true"
                />
                <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                  กระดานถามตอบ
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-xs font-bold text-bpp-electric hover:underline dark:text-bpp-cyan"
              >
                ถามคำถามเพิ่มเติม →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {faqKnowledgeBase.slice(0, 3).map((faq) => (
                <MagicCard
                  key={faq.id}
                  gradientFrom="#2BB3B8"
                  gradientTo="#1E88E5"
                  gradientColor="rgba(43, 179, 184, 0.1)"
                  className="h-full rounded-2xl border border-border bg-card/90 shadow-xs"
                >
                  <div className="flex h-full flex-col justify-between p-4">
                    <div>
                      <span className="inline-flex rounded-full bg-bpp-royal/10 px-2.5 py-0.5 text-[10px] font-bold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                        {faq.category}
                      </span>
                      <h3 className="mt-2 text-xs font-extrabold text-bpp-navy sm:text-sm dark:text-white">
                        {faq.question}
                      </h3>
                    </div>
                    <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </MagicCard>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar (4 cols) */}
        <aside className="space-y-4 lg:col-span-4">
          <ThaiClockWidget />
          <ThaiCalendarWidget />
          <DirectorCard />

          {/* ข่าวการศึกษาอัปเดต */}
          <section className="glass-surface rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-xl bg-bpp-electric/15 text-bpp-royal dark:text-bpp-cyan">
                <Newspaper className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-bpp-navy dark:text-white">
                  ข่าวการศึกษาอัปเดต
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  แหล่งข่าวทางการด้านการศึกษาไทย
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {educationNewsLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/85 p-3 transition-all hover:-translate-y-0.5 hover:border-bpp-electric/50 hover:shadow-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-bpp-navy dark:text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {item.source} · {item.dateLabel}
                    </p>
                  </div>
                  <ExternalLink
                    className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-bpp-electric"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>

          {/* ข่าวบน Facebook */}
          <a
            href={schoolProfile.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-surface group flex items-center justify-between gap-3 rounded-2xl border-[#1877F2]/30 bg-gradient-to-br from-[#1877F2]/12 via-card to-bpp-cyan/10 p-4 transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-5"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2Z" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-bold text-[#1877F2] dark:text-sky-300">
                  ข่าวบน Facebook
                </p>
                <p className="text-sm font-extrabold text-bpp-navy dark:text-white">
                  เพจโรงเรียนบ้านป่าไผ่
                </p>
                <p className="text-[11px] text-muted-foreground">
                  ติดตามภาพกิจกรรมล่าสุด
                </p>
              </div>
            </div>
            <ExternalLink
              className="size-4 shrink-0 text-[#1877F2] transition-transform group-hover:translate-x-0.5 dark:text-sky-300"
              aria-hidden="true"
            />
          </a>
        </aside>
      </div>

      {/* Inline Campus Photo Zoom Modal */}
      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomPhoto.title}
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
          >
            <div className="relative">
              <img
                src={zoomPhoto.imageUrl}
                alt={zoomPhoto.title}
                className="max-h-[65vh] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label="ปิดภาพขยาย"
                className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-extrabold text-bpp-navy dark:text-white">
                  {zoomPhoto.title}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                  {zoomPhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setZoomPhoto(null)
                  onNavigate('about')
                }}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-bpp-royal px-4 py-2 text-xs font-bold text-white hover:bg-bpp-electric"
              >
                <span>ดูหน้าข้อมูลสถานศึกษา</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage
