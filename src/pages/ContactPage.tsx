import { useState, type FormEvent } from 'react'
import {
  Bot,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  UserCheck,
  Wrench,
} from 'lucide-react'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { MagicCard } from '@/components/ui/magic-card'
import { ShineBorder } from '@/components/ui/shine-border'
import { faqKnowledgeBase, schoolProfile } from '@/data/schoolData'

interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  text: string
}

const INITIAL_BOT_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: 'สวัสดีค่ะ/ครับ ยินดีต้อนรับสู่ระบบติดต่อสอบถามโรงเรียนบ้านป่าไผ่ เลือกคำถามลัดด้านล่างหรือพิมพ์คำถามที่ต้องการได้เลย',
}

function findBotReply(input: string): string {
  const normalized = input.trim().toLowerCase()
  if (!normalized) return INITIAL_BOT_MESSAGE.text

  let bestScore = 0
  let bestAnswer: string | null = null

  for (const entry of faqKnowledgeBase) {
    let score = 0
    for (const kw of entry.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.length + 2
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestAnswer = entry.answer
    }
  }

  if (bestAnswer) return bestAnswer

  return `ขออภัย ยังไม่พบคำตอบอัตโนมัติสำหรับหัวข้อนี้ คุณสามารถโทรสอบถามโรงเรียนได้ที่ ${schoolProfile.phone} หรือส่งอีเมลไปที่ ${schoolProfile.email}`
}

export function ContactPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_BOT_MESSAGE])
  const [inputValue, setInputValue] = useState('')

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    schoolProfile.mapQuery
  )}&output=embed`
  const mapExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    schoolProfile.mapQuery
  )}`

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim()
    if (!trimmed) return
    const reply = findBotReply(trimmed)
    const now = Date.now()
    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, sender: 'user', text: trimmed },
      { id: `b-${now + 1}`, sender: 'bot', text: reply },
    ])
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!inputValue.trim()) return
    askQuestion(inputValue)
    setInputValue('')
  }

  return (
    <div className="space-y-6">
      <BlurFade delay={0.03}>
        <div className="glass-surface rounded-3xl p-5 sm:p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2BB3B8]/15 px-3 py-1 text-xs font-bold text-teal-700 dark:text-teal-300">
            <MapPin className="size-3.5" aria-hidden="true" />
            <span>ช่องทางติดต่อและแผนที่</span>
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-bpp-navy sm:text-3xl dark:text-white">
            ติดต่อสอบถาม{' '}
            <AuroraText
              colors={['#1E88E5', '#2BB3B8', '#22C7F4', '#0EA5E9']}
              className="py-0.5 leading-snug"
            >
              โรงเรียนบ้านป่าไผ่
            </AuroraText>
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            {schoolProfile.affiliation} · {schoolProfile.address}
          </p>
        </div>
      </BlurFade>

      <BlurFade delay={0.08}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Contact Cards & Map */}
          <div className="space-y-4 lg:col-span-7">
            <MagicCard
              gradientFrom="#1E88E5"
              gradientTo="#2BB3B8"
              gradientColor="rgba(30, 136, 229, 0.08)"
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-xs"
            >
              <ShineBorder
                borderWidth={1.5}
                duration={12}
                shineColor={['#1E88E5', '#2BB3B8', '#FFB300']}
              />
            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-bpp-royal text-white">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-bpp-navy dark:text-white">
                    {schoolProfile.nameTh} ({schoolProfile.nameEn})
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {schoolProfile.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${schoolProfile.phone.replace(/-/g, '')}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/45 p-3.5 transition-colors hover:border-bpp-electric"
                >
                  <Phone className="size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan" />
                  <div>
                    <p className="text-[11px] font-bold text-muted-foreground">
                      โทรศัพท์โรงเรียน
                    </p>
                    <p className="text-sm font-extrabold text-bpp-navy dark:text-white">
                      {schoolProfile.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${schoolProfile.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/45 p-3.5 transition-colors hover:border-bpp-electric"
                >
                  <Mail className="size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-muted-foreground">
                      อีเมลโรงเรียน
                    </p>
                    <p className="truncate text-sm font-extrabold text-bpp-navy dark:text-white">
                      {schoolProfile.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${schoolProfile.director.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/45 p-3.5 transition-colors hover:border-bpp-electric"
                >
                  <UserCheck className="size-4 shrink-0 text-amber-600 dark:text-bpp-gold" />
                  <div>
                    <p className="text-[11px] font-bold text-muted-foreground">
                      {schoolProfile.director.position}
                    </p>
                    <p className="text-xs font-extrabold text-bpp-navy dark:text-white">
                      {schoolProfile.director.name}
                    </p>
                    <p className="text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                      โทร. {schoolProfile.director.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${schoolProfile.webmaster.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/45 p-3.5 transition-colors hover:border-bpp-electric"
                >
                  <Wrench className="size-4 shrink-0 text-bpp-electric dark:text-bpp-cyan" />
                  <div>
                    <p className="text-[11px] font-bold text-muted-foreground">
                      {schoolProfile.webmaster.role}
                    </p>
                    <p className="text-xs font-extrabold text-bpp-navy dark:text-white">
                      {schoolProfile.webmaster.name}
                    </p>
                    <p className="text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                      โทร. {schoolProfile.webmaster.phone}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </MagicCard>

          {/* Google Maps Embed */}
          <div className="glass-surface overflow-hidden rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                แผนที่ตั้งโรงเรียนบ้านป่าไผ่
              </h2>
              <a
                href={mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-bpp-royal px-3.5 py-1.5 text-xs font-bold text-white hover:bg-bpp-electric"
              >
                <span>เปิดใน Google Maps</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="แผนที่โรงเรียนบ้านป่าไผ่ Google Maps"
                src={mapEmbedUrl}
                loading="lazy"
                className="h-64 w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Right: Interactive FAQ Assistant */}
        <div className="glass-surface relative flex flex-col overflow-hidden rounded-3xl p-5 lg:col-span-5">
          <BorderBeam
            size={120}
            duration={11}
            colorFrom="#2BB3B8"
            colorTo="#1E88E5"
          />
          <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-bpp-royal to-[#2BB3B8] text-white">
                <Bot className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-bpp-navy dark:text-white">
                  ผู้ช่วยตอบคำถามโรงเรียนบ้านป่าไผ่
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  ตอบข้อมูลจากฐานข้อมูลจริงทันที
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMessages([INITIAL_BOT_MESSAGE])}
              aria-label="เริ่มสนทนาใหม่"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              <span>เริ่มใหม่</span>
            </button>
          </div>

          <div
            aria-live="polite"
            className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-1"
            style={{ maxHeight: '300px', minHeight: '220px' }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.sender === 'user'
                    ? 'ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-bpp-royal px-3.5 py-2.5 text-xs leading-relaxed text-white sm:text-sm'
                    : 'mr-auto max-w-[90%] rounded-2xl rounded-tl-sm border border-border bg-card px-3.5 py-2.5 text-xs leading-relaxed text-foreground sm:text-sm'
                }
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Quick-Question Pills */}
          <div className="mt-4 border-t border-border/80 pt-3">
            <p className="mb-2 text-[11px] font-bold text-muted-foreground">
              คำถามลัดยอดนิยม
            </p>
            <div className="flex flex-wrap gap-1.5">
              {faqKnowledgeBase.slice(0, 5).map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => askQuestion(faq.question)}
                  className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] font-semibold text-bpp-navy transition-colors hover:border-bpp-electric hover:bg-bpp-electric/15 dark:text-slate-100"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="พิมพ์คำถาม เช่น วิสัยทัศน์ เบอร์โทร ผอ. ..."
              aria-label="พิมพ์คำถามถึงผู้ช่วยตอบคำถาม"
              className="flex-1 rounded-full border border-border bg-card px-4 py-2 text-xs text-foreground outline-none focus:border-bpp-electric focus:ring-2 focus:ring-bpp-electric/25 sm:text-sm"
            />
            <button
              type="submit"
              aria-label="ส่งคำถาม"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-bpp-royal text-white transition-colors hover:bg-bpp-electric"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
      </BlurFade>
    </div>
  )
}

export default ContactPage
