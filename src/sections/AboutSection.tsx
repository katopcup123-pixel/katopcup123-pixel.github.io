import { useState } from 'react'
import {
  BookOpen,
  Compass,
  FileEdit,
  Globe,
  History,
  Mail,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { BentoGrid } from '@/components/ui/bento-grid'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { MagicCard } from '@/components/ui/magic-card'
import { schoolProfile, schoolStats } from '@/data/schoolData'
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
    isEditablePlaceholder: true,
    heading: 'วิสัยทัศน์สถานศึกษา (รอเชื่อมข้อมูลล่าสุดจากฐานข้อมูลโรงเรียน)',
    body: 'ส่วนแสดงวิสัยทัศน์ของโรงเรียนบ้านป่าไผ่เตรียมไว้สำหรับเชื่อมข้อความจริงจากระบบ Google Apps Script ของสถานศึกษา เพื่อความถูกต้องตรงตามแผนพัฒนาคุณภาพการศึกษาฉบับล่าสุด',
    detailNote:
      'ช่องข้อมูลสำหรับผู้ดูแลเว็บไซต์: สามารถอัปเดตข้อความวิสัยทัศน์ได้โดยตรงเมื่อดึงข้อมูลจากฐานข้อมูลโรงเรียน',
  },
  {
    id: 'uniqueness',
    label: 'เอกลักษณ์',
    icon: Sparkles,
    isEditablePlaceholder: true,
    heading: 'เอกลักษณ์สถานศึกษา (รอเชื่อมข้อมูลล่าสุดจากฐานข้อมูลโรงเรียน)',
    body: 'ช่องแสดงเอกลักษณ์ประจำโรงเรียนบ้านป่าไผ่ จัดเตรียมเป็นพื้นที่แก้ไขได้เพื่อรอรับข้อความทางการจากรายงานสารสนเทศและแผนปฏิบัติการประจำปีของโรงเรียน',
    detailNote:
      'หลีกเลี่ยงการสมมติข้อความเอง: แสดงสถานะรออัปเดตข้อความจริงจากสถานศึกษา',
  },
  {
    id: 'identity',
    label: 'อัตลักษณ์',
    icon: UserCheck,
    isEditablePlaceholder: true,
    heading: 'อัตลักษณ์ผู้เรียน (รอเชื่อมข้อมูลล่าสุดจากฐานข้อมูลโรงเรียน)',
    body: 'ช่องแสดงอัตลักษณ์ผู้เรียนของโรงเรียนบ้านป่าไผ่ พร้อมเชื่อมโยงกับคุณลักษณะอันพึงประสงค์และคำขวัญประจำโรงเรียนเมื่ออัปเดตข้อความจากฐานข้อมูล Apps Script',
    detailNote:
      'สถานะปัจจุบัน: พื้นที่ข้อมูลรออัปเดตข้อความทางการจากโรงเรียน',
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
    id: 'history',
    label: 'ประวัติสถานศึกษา',
    icon: History,
    isEditablePlaceholder: true,
    heading: 'ประวัติโรงเรียนบ้านป่าไผ่ (รอเชื่อมข้อความประวัติฉบับเต็ม)',
    body: `${schoolProfile.nameTh} (${schoolProfile.nameEn}) ตั้งอยู่ที่ ${schoolProfile.address} สังกัด${schoolProfile.affiliation} (${schoolProfile.schoolGroup}) สำหรับบันทึกประวัติความเป็นมาและลำดับเหตุการณ์สำคัญฉบับเต็ม กำลังรอการอัปเดตจากฐานข้อมูล Google Apps Script ของโรงเรียน`,
    detailNote:
      'แสดงเฉพาะข้อเท็จจริงที่ยืนยันแล้วและระบุส่วนรออัปเดตอย่างตรงไปตรงมา',
  },
]

export function AboutSection() {
  const [activeTabId, setActiveTabId] = useState<AboutTabId>('motto')
  const activeTab =
    ABOUT_TABS.find((tab) => tab.id === activeTabId) ?? ABOUT_TABS[0]
  const ActiveIcon = activeTab.icon

  return (
    <section
      id="about"
      className="relative py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-bpp-electric/25 bg-secondary px-3.5 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
              ABOUT BANPAPHAI SCHOOL
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-bpp-navy sm:text-4xl dark:text-white">
              ข้อมูลพื้นฐานสถานศึกษาและผู้บริหาร
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              ศูนย์กลางข้อมูลองค์กร ผู้บริหารสถานศึกษา ผู้รับผิดชอบระบบสารสนเทศ
              และกรอบอัตลักษณ์การจัดการเรียนรู้ของโรงเรียนบ้านป่าไผ่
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
                      {schoolProfile.schoolGroup}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-bpp-navy dark:text-white">
                    {schoolProfile.nameTh}
                  </h3>
                  <p className="text-sm font-semibold tracking-wide text-bpp-electric dark:text-bpp-cyan">
                    {schoolProfile.nameEn}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {schoolProfile.affiliation}
                  </p>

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

          {/* Card 3: Interactive Identity & Curriculum Tabs */}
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
                      อัตลักษณ์ หลักสูตร และข้อมูลเชิงนโยบาย
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      เลือกหัวข้อเพื่อดูข้อมูลที่ยืนยันแล้วและพื้นที่ข้อความสำหรับเชื่อมฐานข้อมูลโรงเรียน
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
                        <span>ช่องข้อมูลรออัปเดตจาก Apps Script</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-bpp-emerald/35 bg-bpp-emerald/15 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        ข้อมูลยืนยันแล้ว
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                    {activeTab.body}
                  </p>

                  {activeTab.detailNote && (
                    <p className="mt-3 text-xs text-muted-foreground">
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
        </BentoGrid>
      </div>
    </section>
  )
}

export default AboutSection
