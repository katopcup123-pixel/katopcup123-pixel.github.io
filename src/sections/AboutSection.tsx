import { useEffect, useState } from 'react'
import {
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileEdit,
  Globe,
  History,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Quote,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react'
import { BentoGrid } from '@/components/ui/bento-grid'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { MagicCard } from '@/components/ui/magic-card'
import {
  campusGallery,
  schoolHistoryTimeline,
  schoolProfile,
  schoolStats,
} from '@/data/schoolData'
import { cn } from '@/lib/utils'

type AboutTabId =
  | 'vision'
  | 'uniqueness'
  | 'identity'
  | 'motto'
  | 'curriculum'
  | 'history'

interface AboutTabItem {
  id: AboutTabId
  label: string
  icon: typeof Compass
  isEditablePlaceholder: boolean
  heading: string
  body: string
  detailNote?: string
}

const ABOUT_TABS: AboutTabItem[] = [
  {
    id: 'vision',
    label: 'วิสัยทัศน์',
    icon: Compass,
    isEditablePlaceholder: false,
    heading: 'วิสัยทัศน์โรงเรียนบ้านป่าไผ่',
    body: schoolProfile.vision,
    detailNote: 'วิสัยทัศน์อย่างเป็นทางการของโรงเรียนบ้านป่าไผ่',
  },
  {
    id: 'history',
    label: 'ประวัติสถานศึกษา',
    icon: History,
    isEditablePlaceholder: false,
    heading: 'ประวัติโรงเรียนบ้านป่าไผ่ (พ.ศ. 2512 – ปัจจุบัน)',
    body: `ก่อตั้งเมื่อ ${schoolProfile.foundedYearTh} บนที่ดินกองการสัตว์ทหารบก เนื้อที่ ${schoolProfile.landArea} ปัจจุบันบริหารงานโดย ${schoolProfile.director.name} ผู้อำนวยการสถานศึกษา`,
    detailNote: 'ลำดับเหตุการณ์สำคัญตั้งแต่ก่อตั้งจนถึงปัจจุบัน',
  },
  {
    id: 'motto',
    label: 'คำขวัญ',
    icon: Quote,
    isEditablePlaceholder: false,
    heading: 'คำขวัญประจำโรงเรียนบ้านป่าไผ่',
    body: `“${schoolProfile.motto}”`,
    detailNote: 'ข้อมูลยืนยันจากหน้าแรกและข้อมูลพื้นฐานของโรงเรียนบ้านป่าไผ่',
  },
  {
    id: 'curriculum',
    label: 'หลักสูตร',
    icon: BookOpen,
    isEditablePlaceholder: false,
    heading: 'โครงสร้างการจัดการเรียนรู้และกลุ่มสาระ',
    body: `จัดการเรียนการสอนครอบคลุม ${schoolStats.learningAreasCount} กลุ่มสาระการเรียนรู้ ตั้งแต่ระดับปฐมวัย ภาษาไทย คณิตศาสตร์ วิทยาศาสตร์และเทคโนโลยี สังคมศึกษาฯ ภาษาต่างประเทศ การงานอาชีพ สุขศึกษาและพลศึกษา ศิลปะ และกิจกรรมพัฒนาผู้เรียน`,
    detailNote: `บริหารจัดการหลักสูตรและประกันคุณภาพภายใต้กลุ่มบริหารงานวิชาการ (${schoolStats.adminGroupsCount} กลุ่มงานหลัก)`,
  },
  {
    id: 'uniqueness',
    label: 'เอกลักษณ์',
    icon: Sparkles,
    isEditablePlaceholder: true,
    heading: 'เอกลักษณ์สถานศึกษา (รออัปเดตข้อความล่าสุด)',
    body: 'ช่องแสดงเอกลักษณ์ประจำโรงเรียนบ้านป่าไผ่ จัดเตรียมไว้สำหรับใส่ข้อความทางการจากแผนพัฒนาคุณภาพการศึกษาและสารสนเทศของโรงเรียน',
    detailNote: 'สามารถเพิ่มข้อความจริงได้ที่ src/data/schoolData.ts',
  },
  {
    id: 'identity',
    label: 'อัตลักษณ์',
    icon: UserCheck,
    isEditablePlaceholder: true,
    heading: 'อัตลักษณ์ผู้เรียน (รออัปเดตข้อความล่าสุด)',
    body: 'ช่องแสดงอัตลักษณ์ผู้เรียนของโรงเรียนบ้านป่าไผ่ พร้อมเชื่อมโยงกับคุณลักษณะอันพึงประสงค์และวิสัยทัศน์ของสถานศึกษา',
    detailNote: 'สามารถเพิ่มข้อความจริงได้ที่ src/data/schoolData.ts',
  },
]

export function AboutSection() {
  const [activeTabId, setActiveTabId] = useState<AboutTabId>('vision')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const activeTab =
    ABOUT_TABS.find((tab) => tab.id === activeTabId) ?? ABOUT_TABS[0]
  const ActiveIcon = activeTab.icon

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % campusGallery.length
        )
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + campusGallery.length) % campusGallery.length
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex])

  const activePhoto =
    lightboxIndex !== null ? campusGallery[lightboxIndex] : null

  return (
    <section id="about" className="relative py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-bpp-electric/25 bg-secondary px-3.5 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
              ABOUT BANPAPHAI SCHOOL
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-bpp-navy sm:text-4xl dark:text-white">
              ข้อมูลสถานศึกษา วิสัยทัศน์ ประวัติ และอาคารสถานที่
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              ศูนย์กลางข้อมูลองค์กร ผู้บริหารสถานศึกษา ประวัติความเป็นมาตั้งแต่ พ.ศ. 2512
              และภาพบรรยากาศจริงของโรงเรียนบ้านป่าไผ่
            </p>
          </div>
        </BlurFade>

        {/* Bento Layout */}
        <BentoGrid className="mt-10 auto-rows-auto grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* Card 1: School Profile & Quick Facts */}
          <BlurFade delay={0.1} inView className="md:col-span-6 lg:col-span-7">
            <MagicCard
              gradientFrom="#0D47A1"
              gradientTo="#1E88E5"
              gradientColor="rgba(30, 136, 229, 0.08)"
              className="h-full rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-bpp-royal/10 px-3 py-1 text-xs font-semibold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                      ข้อมูลจำเพาะสถานศึกษา
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      ก่อตั้ง {schoolProfile.foundedYearTh} · เนื้อที่ {schoolProfile.landArea}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <img
                      src={schoolProfile.logoUrl}
                      alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                      className="size-16 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-sm ring-1 ring-bpp-gold/45"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-bpp-navy dark:text-white">
                        {schoolProfile.nameTh}
                      </h3>
                      <p className="text-sm font-semibold tracking-wide text-bpp-electric dark:text-bpp-cyan">
                        {schoolProfile.nameEn}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                        {schoolProfile.affiliation} · {schoolProfile.schoolGroup}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3.5 text-sm sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-secondary/45 p-3.5 sm:col-span-2">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold text-muted-foreground">
                          ที่ตั้งสถานศึกษา
                        </dt>
                        <dd className="mt-0.5 font-medium text-foreground">
                          {schoolProfile.address}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-secondary/45 p-3.5">
                      <Phone
                        className="mt-0.5 size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold text-muted-foreground">
                          โทรศัพท์โรงเรียน
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={`tel:${schoolProfile.phone.replace(/-/g, '')}`}
                            className="font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                          >
                            {schoolProfile.phone}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-secondary/45 p-3.5">
                      <Mail
                        className="mt-0.5 size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <dt className="text-xs font-semibold text-muted-foreground">
                          อีเมลทางการ
                        </dt>
                        <dd className="mt-0.5 truncate">
                          <a
                            href={`mailto:${schoolProfile.email}`}
                            className="font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                          >
                            {schoolProfile.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4 text-xs text-muted-foreground">
                  <span>
                    โครงสร้าง: {schoolStats.adminGroupsCount} กลุ่มงานบริหาร ·{' '}
                    {schoolStats.learningAreasCount} กลุ่มสาระ ·{' '}
                    {schoolStats.itaTotalPagesCount} หน้าข้อมูล ITA
                  </span>
                  <a
                    href={schoolProfile.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                  >
                    <Globe className="size-3.5" aria-hidden="true" />
                    <span>Facebook โรงเรียน</span>
                  </a>
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          {/* Card 2: Director & Webmaster Profiles */}
          <BlurFade delay={0.16} inView className="md:col-span-6 lg:col-span-5">
            <div className="flex h-full flex-col gap-5">
              {/* Director Card */}
              <div className="glass-surface relative flex-1 overflow-hidden rounded-3xl p-6">
                <BorderBeam
                  size={110}
                  duration={10}
                  colorFrom="#FFB300"
                  colorTo="#1E88E5"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-bpp-gold/20 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-bpp-gold">
                      {schoolProfile.director.position}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-bpp-navy dark:text-white">
                      {schoolProfile.director.name}
                    </h3>
                    {schoolProfile.director.academicStanding && (
                      <p className="mt-1 text-sm font-medium text-muted-foreground">
                        วิทยฐานะ {schoolProfile.director.academicStanding}
                      </p>
                    )}
                  </div>
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bpp-royal to-bpp-electric text-sm font-bold text-white shadow-md">
                    ผอ.
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-border/80 bg-card/75 px-4 py-2.5 text-sm">
                  <span className="text-muted-foreground">ติดต่อสายตรง</span>
                  <a
                    href={`tel:${schoolProfile.director.phone}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                  >
                    <Phone className="size-3.5" aria-hidden="true" />
                    <span>{schoolProfile.director.phone}</span>
                  </a>
                </div>
              </div>

              {/* Webmaster Teacher Card */}
              <MagicCard
                gradientFrom="#1E88E5"
                gradientTo="#90CAF9"
                gradientColor="rgba(30, 136, 229, 0.08)"
                className="flex-1 rounded-3xl border border-border bg-card shadow-sm"
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-bpp-electric/15 px-3 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                        {schoolProfile.webmaster.role}
                      </span>
                      <h3 className="mt-3 text-lg font-bold text-bpp-navy dark:text-white">
                        {schoolProfile.webmaster.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        หัวหน้ากลุ่มบริหารทั่วไป · กลุ่มสาระวิทยาศาสตร์และเทคโนโลยี
                      </p>
                    </div>
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xs font-bold text-bpp-royal dark:text-bpp-cyan">
                      WEB
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-border/80 bg-secondary/45 px-4 py-2.5 text-sm">
                    <span className="text-muted-foreground">เบอร์ติดต่อ</span>
                    <a
                      href={`tel:${schoolProfile.webmaster.phone}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                    >
                      <Phone className="size-3.5" aria-hidden="true" />
                      <span>{schoolProfile.webmaster.phone}</span>
                    </a>
                  </div>
                </div>
              </MagicCard>
            </div>
          </BlurFade>

          {/* Card 3: Interactive Vision, History Timeline & Policy Tabs */}
          <BlurFade delay={0.22} inView className="md:col-span-6 lg:col-span-12">
            <MagicCard
              gradientFrom="#0D47A1"
              gradientTo="#FFB300"
              gradientColor="rgba(144, 202, 249, 0.08)"
              className="rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="p-6 sm:p-7">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-bpp-navy sm:text-xl dark:text-white">
                      วิสัยทัศน์ ประวัติสถานศึกษา และกรอบอัตลักษณ์
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      เลือกหัวข้อเพื่ออ่านวิสัยทัศน์ ประวัติความเป็นมาตั้งแต่ พ.ศ. 2512 และหลักสูตรโรงเรียน
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="หมวดข้อมูลสถานศึกษา"
                    className="flex flex-wrap gap-2"
                  >
                    {ABOUT_TABS.map((tab) => {
                      const TabIcon = tab.icon
                      const isActive = tab.id === activeTabId
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`about-panel-${tab.id}`}
                          id={`about-tab-${tab.id}`}
                          onClick={() => setActiveTabId(tab.id)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ring sm:text-sm',
                            isActive
                              ? 'border-bpp-royal bg-bpp-royal text-white shadow-sm shadow-bpp-royal/25'
                              : 'border-border bg-secondary/60 text-bpp-navy hover:border-bpp-electric/45 hover:bg-secondary dark:text-slate-200'
                          )}
                        >
                          <TabIcon className="size-3.5" aria-hidden="true" />
                          <span>{tab.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div
                  role="tabpanel"
                  id={`about-panel-${activeTab.id}`}
                  aria-labelledby={`about-tab-${activeTab.id}`}
                  className="mt-6 rounded-2xl border border-border/80 bg-secondary/40 p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-bpp-royal text-white">
                        <ActiveIcon className="size-4" aria-hidden="true" />
                      </span>
                      <h4 className="text-base font-bold text-bpp-navy sm:text-lg dark:text-white">
                        {activeTab.heading}
                      </h4>
                    </div>

                    {activeTab.isEditablePlaceholder ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-bpp-gold/15 px-3 py-1 text-[11px] font-semibold text-amber-700 dark:text-bpp-gold">
                        <FileEdit className="size-3" aria-hidden="true" />
                        <span>พื้นที่ข้อมูลรออัปเดต</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-bpp-emerald/35 bg-bpp-emerald/15 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        ข้อมูลทางการยืนยันแล้ว
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                    {activeTab.body}
                  </p>

                  {activeTab.id === 'history' && (
                    <ol className="relative mt-6 space-y-4 border-s-2 border-bpp-electric/35 ps-5 sm:ps-6">
                      {schoolHistoryTimeline.map((milestone) => (
                        <li key={milestone.year} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -start-[27px] top-1.5 size-3 rounded-full border-2 border-white bg-bpp-electric shadow-sm sm:-start-[31px] dark:border-[#08172E] dark:bg-bpp-cyan"
                          />
                          <div className="rounded-2xl border border-border/80 bg-card/85 p-4 shadow-xs">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex rounded-full bg-bpp-royal/12 px-2.5 py-0.5 text-xs font-bold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                                {milestone.year}
                              </span>
                              <h5 className="text-sm font-bold text-bpp-navy dark:text-white">
                                {milestone.title}
                              </h5>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                              {milestone.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}

                  {activeTab.detailNote && (
                    <p className="mt-4 text-xs text-muted-foreground">
                      {activeTab.detailNote}
                    </p>
                  )}

                  {activeTab.id === 'curriculum' && (
                    <div className="mt-4">
                      <a
                        href="#learning-areas"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-bpp-royal hover:underline sm:text-sm dark:text-bpp-cyan"
                      >
                        <span>ดูรายชื่อหัวหน้า 10 กลุ่มสาระการเรียนรู้</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          {/* Card 4: Campus Gallery (6 Real School Photos) */}
          <BlurFade
            delay={0.28}
            inView
            className="md:col-span-6 lg:col-span-12"
          >
            <div
              id="campus-gallery"
              className="rounded-3xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-md sm:p-7"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bpp-royal to-bpp-electric text-white">
                    <Camera className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-bpp-navy sm:text-xl dark:text-white">
                      ภาพอาคารและสถานที่โรงเรียนบ้านป่าไผ่
                    </h3>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      ภาพถ่ายสถานที่จริงภายในบริเวณโรงเรียนทั้ง 6 จุด คลิกเพื่อขยายดูภาพขนาดเต็ม
                    </p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-bpp-electric/30 bg-secondary px-3 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                  ทั้งหมด {campusGallery.length} ภาพ
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {campusGallery.map((photo, index) => (
                  <MagicCard
                    key={photo.id}
                    gradientFrom="#0D47A1"
                    gradientTo="#1E88E5"
                    gradientColor="rgba(30, 136, 229, 0.08)"
                    className="group overflow-hidden rounded-2xl border border-border bg-background/80 shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`เปิดดูภาพขนาดเต็ม: ${photo.title}`}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                        <img
                          src={photo.imageUrl}
                          alt={photo.title}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-bpp-navy/70 text-white opacity-90 backdrop-blur-sm transition-transform group-hover:scale-110">
                          <Maximize2 className="size-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="p-4">
                        <h4 className="text-sm font-bold text-bpp-navy sm:text-base dark:text-white">
                          {photo.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  </MagicCard>
                ))}
              </div>
            </div>
          </BlurFade>
        </BentoGrid>
      </div>

      {/* Campus Photo Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`ดูภาพขยาย: ${activePhoto.title}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
              <div className="min-w-0">
                <h4 className="truncate text-base font-bold text-bpp-navy dark:text-white">
                  {activePhoto.title}
                </h4>
                <p className="truncate text-xs text-muted-foreground">
                  ภาพที่ {lightboxIndex + 1} จาก {campusGallery.length} · {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="ปิดหน้าต่างดูภาพขยาย"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-foreground transition-colors hover:bg-bpp-royal hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[70vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + campusGallery.length) %
                      campusGallery.length
                  )
                }
                aria-label="ดูภาพก่อนหน้า"
                className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-bpp-royal"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % campusGallery.length)
                }
                aria-label="ดูภาพถัดไป"
                className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-bpp-royal"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default AboutSection