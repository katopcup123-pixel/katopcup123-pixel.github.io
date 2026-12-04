import { useState } from 'react'
import {
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Folder,
  FolderOpen,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { ShineBorder } from '@/components/ui/shine-border'
import { supervisionParts, supervisionSemester } from '@/data/schoolData'
import { cn } from '@/lib/utils'

const FOLDER_THEMES: Record<number, { from: string; to: string }> = {
  1: { from: '#FF9500', to: '#FF6B00' },
  2: { from: '#007AFF', to: '#5AC8FA' },
  3: { from: '#34C759', to: '#0D9488' },
  4: { from: '#AF52DE', to: '#5856D6' },
}

const LEGACY_ASSESS_URL =
  'https://script.google.com/macros/s/AKfycbyTLm5ppry4KVW6jeHIRJJCvbJp1bcZvbQ24Zi6NPU62ozwtt8D1kvrUEzphLgWBH_sgg/exec'

export function SupervisionPage() {
  const [selectedPartNumber, setSelectedPartNumber] = useState<number>(2)

  const activePart =
    supervisionParts.find((p) => p.partNumber === selectedPartNumber) ??
    supervisionParts[0]

  const theme = FOLDER_THEMES[activePart.partNumber] ?? FOLDER_THEMES[1]

  return (
    <div className="space-y-6">
      {/* macOS Header Bar */}
      <BlurFade delay={0.03}>
        <div className="glass-surface relative overflow-hidden rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 px-3 py-1 text-xs font-bold text-orange-600 dark:text-bpp-gold">
                <ClipboardCheck className="size-3.5" aria-hidden="true" />
                <span>macOS Folder Explorer · งานนิเทศการศึกษา</span>
              </span>
              <h1 className="mt-2 text-2xl font-extrabold text-bpp-navy sm:text-3xl dark:text-white">
                <AuroraText
                  colors={['#FF9500', '#1E88E5', '#22C7F4', '#0D47A1']}
                  className="py-0.5 leading-snug"
                >
                  {supervisionSemester}
                </AuroraText>
              </h1>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                โครงสร้างโฟลเดอร์รายงานการนิเทศทั้ง 4 ตอน คลิกเลือกโฟลเดอร์เพื่อดูหัวข้อประเมิน
              </p>
            </div>

            <a
              href={LEGACY_ASSESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-bpp-electric/35 bg-secondary px-4 py-2 text-xs font-bold text-bpp-royal transition-colors hover:bg-bpp-royal hover:text-white dark:text-bpp-cyan"
            >
              <span>เปิดระบบนิเทศฉบับเต็ม (Apps Script)</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </BlurFade>

      {/* macOS Desktop 4-Folder Explorer Grid */}
      <BlurFade delay={0.08}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: 4 macOS Folders */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {supervisionParts.map((part) => {
              const isSelected = part.partNumber === selectedPartNumber
              const fTheme = FOLDER_THEMES[part.partNumber] ?? FOLDER_THEMES[1]
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartNumber(part.partNumber)}
                  aria-pressed={isSelected}
                  className={cn(
                    'group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all',
                    isSelected
                      ? 'border-bpp-electric bg-card shadow-lg ring-2 ring-bpp-electric/25'
                      : 'border-border bg-card/75 hover:-translate-y-0.5 hover:bg-card'
                  )}
                >
                  {isSelected && (
                    <ShineBorder
                      borderWidth={1.5}
                      duration={10}
                      shineColor={[fTheme.from, fTheme.to, '#FFB300']}
                    />
                  )}
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md transition-transform group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${fTheme.from}, ${fTheme.to})`,
                  }}
                >
                  {isSelected ? (
                    <FolderOpen className="size-6" aria-hidden="true" />
                  ) : (
                    <Folder className="size-6" aria-hidden="true" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-muted-foreground">
                    โฟลเดอร์ที่ {part.partNumber}
                  </p>
                  <h2 className="truncate text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                    {part.title}
                  </h2>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {part.highlights.length} หมวดย่อย
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right: Active macOS Folder Window */}
        <div className="glass-surface relative overflow-hidden rounded-3xl p-5 sm:p-6 lg:col-span-7">
          <BorderBeam
            size={140}
            duration={11}
            colorFrom={theme.from}
            colorTo={theme.to}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
            <div className="flex items-center gap-3">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                style={{
                  background: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
                }}
              >
                <Layers className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-muted-foreground">
                  กำลังเปิดโฟลเดอร์ตอนที่ {activePart.partNumber}
                </p>
                <h2 className="text-lg font-extrabold text-bpp-navy sm:text-xl dark:text-white">
                  {activePart.title}
                </h2>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-bpp-emerald/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>โครงสร้างสมบูรณ์</span>
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-foreground">
            {activePart.summary}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activePart.highlights.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-secondary/45 p-4"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="size-4 shrink-0"
                    style={{ color: theme.from }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-bold text-bpp-navy dark:text-white">
                    {metric.label}
                  </span>
                </div>
                {metric.topicCount !== undefined && (
                  <span className="shrink-0 rounded-full bg-card px-2.5 py-0.5 text-xs font-extrabold text-bpp-royal shadow-xs dark:text-bpp-cyan">
                    {metric.topicCount} หัวข้อ
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 rounded-2xl border border-border/70 bg-card/70 px-4 py-3 text-xs text-muted-foreground">
            หมายเหตุ: รูปภาพหลักฐานและไฟล์เสียงพากย์ประกอบสไลด์โชว์เก็บอยู่ใน Google Drive ของระบบนิเทศ Apps Script
          </p>
        </div>
      </div>
      </BlurFade>
    </div>
  )
}

export default SupervisionPage
