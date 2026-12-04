import { useEffect, useState } from 'react'
import { CalendarDays, Clock, Phone } from 'lucide-react'
import { Meteors } from '@/components/ui/meteors'
import { ShineBorder } from '@/components/ui/shine-border'
import { schoolProfile } from '@/data/schoolData'
import { cn } from '@/lib/utils'

const THAI_MONTHS = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
]

const WEEK_DAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส']

export function ThaiClockWidget({ className }: { className?: string }) {
  const [now, setNow] = useState<Date>(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const timeString = now.toLocaleTimeString('th-TH', { hour12: false })
  const dateString = now.toLocaleDateString('th-TH', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0D47A1] via-[#1976D2] to-[#2BB3B8] p-5 text-white shadow-lg shadow-bpp-royal/25',
        className
      )}
    >
      <Meteors
        number={10}
        className="bg-sky-100/80 shadow-[0_0_6px_1px_rgba(255,255,255,0.4)]"
      />
      {/* Orbiting light ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full border border-white/20 motion-safe:animate-[spin_14s_linear_infinite]"
      >
        <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-bpp-gold shadow-[0_0_10px_2px_rgba(255,179,0,0.85)]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-white/15 blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-semibold text-sky-100">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5 text-bpp-gold" aria-hidden="true" />
          <span>เวลาประเทศไทย</span>
        </span>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
          LIVE
        </span>
      </div>
      <div className="relative z-10 mt-2 font-mono text-3xl font-extrabold tracking-wider tabular-nums sm:text-4xl">
        {timeString}
      </div>
      <p className="relative z-10 mt-1 text-xs font-medium text-sky-100 sm:text-sm">
        {dateString}
      </p>
    </div>
  )
}

export function ThaiCalendarWidget({ className }: { className?: string }) {
  const [today] = useState<Date>(() => new Date())
  const year = today.getFullYear()
  const month = today.getMonth()
  const currentDate = today.getDate()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells: Array<number | null> = []
  for (let i = 0; i < firstDay; i += 1) cells.push(null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d)

  return (
    <div
      className={cn(
        'glass-surface rounded-2xl p-4 sm:p-5',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-xl bg-bpp-electric/15 text-bpp-royal dark:text-bpp-cyan">
            <CalendarDays className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-bpp-navy dark:text-white">
              {THAI_MONTHS[month]}
            </h3>
            <p className="text-[11px] font-medium text-muted-foreground">
              พ.ศ. {year + 543}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-bpp-gold/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-bpp-gold">
          วันนี้ {currentDate}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px]">
        {WEEK_DAYS.map((day) => (
          <span
            key={day}
            className="py-1 font-bold text-bpp-royal/80 dark:text-bpp-cyan/80"
          >
            {day}
          </span>
        ))}
        {cells.map((day, idx) => {
          if (day === null) {
            return <span key={`empty-${idx}`} className="py-1.5" />
          }
          const isToday = day === currentDate
          return (
            <span
              key={`day-${day}`}
              className={cn(
                'flex items-center justify-center rounded-lg py-1.5 font-semibold transition-colors',
                isToday
                  ? 'bg-gradient-to-br from-bpp-royal to-bpp-electric text-white shadow-sm ring-2 ring-bpp-gold/60'
                  : 'text-foreground/85 hover:bg-secondary'
              )}
            >
              {day}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function DirectorCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'glass-surface relative overflow-hidden rounded-2xl p-5',
        className
      )}
    >
      <ShineBorder
        borderWidth={2}
        duration={10}
        shineColor={['#FFB300', '#1E88E5', '#90CAF9']}
      />
      <div className="flex items-start gap-3.5">
        <div className="relative shrink-0">
          <img
            src={schoolProfile.logoUrl}
            alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
            className="size-14 rounded-full bg-white p-0.5 object-contain shadow-sm ring-2 ring-bpp-gold/50"
          />
          <span className="absolute -right-1 -bottom-1 rounded-full bg-bpp-royal px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
            ผอ.
          </span>
        </div>
        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-bpp-gold/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-bpp-gold">
            {schoolProfile.director.position}
          </span>
          <h3 className="mt-1.5 truncate text-base font-bold text-bpp-navy dark:text-white">
            {schoolProfile.director.name}
          </h3>
          {schoolProfile.director.academicStanding && (
            <p className="text-xs font-medium text-muted-foreground">
              วิทยฐานะ {schoolProfile.director.academicStanding}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-border/80 bg-card/80 px-3.5 py-2 text-xs">
        <span className="text-muted-foreground">สายตรงผู้บริหาร</span>
        <a
          href={`tel:${schoolProfile.director.phone}`}
          className="inline-flex items-center gap-1.5 font-bold text-bpp-royal hover:underline dark:text-bpp-cyan"
        >
          <Phone className="size-3.5" aria-hidden="true" />
          <span>{schoolProfile.director.phone}</span>
        </a>
      </div>
    </div>
  )
}
