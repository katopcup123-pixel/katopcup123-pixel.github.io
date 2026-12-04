import { useState, type FormEvent } from 'react'
import {
  Bot,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  RotateCcw,
  Send,
  UserCheck,
  UserCog,
} from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { MagicCard } from '@/components/ui/magic-card'
import {
  adminGroups,
  faqKnowledgeBase,
  schoolProfile,
} from '@/data/schoolData'
import { cn } from '@/lib/utils'

interface ChatMessage {
  id: string
  sender: 'assistant' | 'user'
  text: string
  category?: string
}

const QUICK_PROMPTS = [
  ...faqKnowledgeBase.slice(0, 5).map((entry) => entry.question),
  'ต้องการสอบถามเรื่องการรับนักเรียน / สมัครเรียน',
  'ขอพิกัดแผนที่และการเดินทางไปโรงเรียน',
]

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: `สวัสดีครับ ยินดีต้อนรับสู่ผู้ช่วยตอบคำถามอัตโนมัติของ${schoolProfile.nameTh} (${schoolProfile.nameEn}) สามารถเลือกคำถามด่วนด้านบน หรือพิมพ์คำถามเกี่ยวกับที่อยู่ เบอร์โทร ผู้บริหาร BPP Service ITA 2025 หรือการรับนักเรียนได้เลยครับ`,
  category: 'ผู้ช่วยโรงเรียน',
}

function resolveFaqReply(query: string): { text: string; category: string } {
  const normalized = query.trim().toLowerCase()

  if (
    normalized.includes('สมัครเรียน') ||
    normalized.includes('รับนักเรียน') ||
    normalized.includes('ย้ายเข้า') ||
    normalized.includes('เข้าเรียน')
  ) {
    const academicHead =
      adminGroups.find((group) => group.id === 'academic')?.head ??
      'กลุ่มบริหารงานวิชาการ'
    return {
      category: 'งานรับนักเรียน',
      text: `สามารถติดต่อสอบถามรายละเอียดการรับนักเรียนและเอกสารประกอบการสมัครได้ที่งานรับนักเรียน กลุ่มบริหารงานวิชาการและประกันคุณภาพ (หัวหน้ากลุ่มงาน: ${academicHead}) โทรศัพท์ ${schoolProfile.phone} อีเมล ${schoolProfile.email} หรือติดต่อด้วยตนเองที่ ${schoolProfile.address}`,
    }
  }

  if (
    normalized.includes('แผนที่') ||
    normalized.includes('พิกัด') ||
    normalized.includes('เดินทาง') ||
    normalized.includes('google map')
  ) {
    return {
      category: 'แผนที่และการเดินทาง',
      text: `${schoolProfile.nameTh} ตั้งอยู่ที่ ${schoolProfile.address} สามารถดูแผนที่แบบโต้ตอบทางด้านซ้าย หรือกดปุ่ม "เปิดใน Google Maps" เพื่อนำทางมายังโรงเรียนได้ทันที หากต้องการสอบถามเส้นทางโทร ${schoolProfile.phone}`,
    }
  }

  let bestMatch: (typeof faqKnowledgeBase)[number] | null = null
  let bestScore = 0

  for (const entry of faqKnowledgeBase) {
    let score = 0
    for (const kw of entry.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += 3
      }
    }
    const tokens = normalized.split(/\s+/).filter((t) => t.length >= 2)
    for (const token of tokens) {
      if (
        entry.question.toLowerCase().includes(token) ||
        entry.answer.toLowerCase().includes(token)
      ) {
        score += 1
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = entry
    }
  }

  if (bestMatch && bestScore > 0) {
    return {
      category: bestMatch.category,
      text: bestMatch.answer,
    }
  }

  return {
    category: 'ติดต่อเจ้าหน้าที่',
    text: `ขออภัยครับ ระบบยังไม่พบคำตอบที่ตรงกับ "${query.trim()}" โดยตรง ท่านสามารถติดต่อสอบถามเพิ่มเติมได้ที่โทรศัพท์ ${schoolProfile.phone} อีเมล ${schoolProfile.email} หรือเพจ Facebook โรงเรียนบ้านป่าไผ่ครับ`,
  }
}

export function ContactChatSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE])
  const [inputValue, setInputValue] = useState('')

  const encodedQuery = encodeURIComponent(schoolProfile.mapQuery)
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`
  const mapExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`

  const sendQuestion = (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return

    const reply = resolveFaqReply(trimmed)
    const timestamp = Date.now()

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${timestamp}`,
        sender: 'user',
        text: trimmed,
      },
      {
        id: `bot-${timestamp + 1}`,
        sender: 'assistant',
        text: reply.text,
        category: reply.category,
      },
    ])
    setInputValue('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendQuestion(inputValue)
  }

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE])
    setInputValue('')
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 md:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BlurFade inView>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-bpp-electric/25 bg-bpp-electric/10 px-3.5 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
              <MapPin className="size-3.5" aria-hidden="true" />
              <span>ติดต่อสอบถาม &amp; ผู้ช่วยข้อมูลโรงเรียน</span>
            </div>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              ติดต่อ{schoolProfile.nameTh} ({schoolProfile.nameEn})
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              ข้อมูลการติดต่ออย่างเป็นทางการ แผนที่การเดินทาง และระบบผู้ช่วยตอบคำถามอัตโนมัติ
            </p>
          </div>
        </BlurFade>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Card, Director & Webmaster, Embedded Google Maps */}
          <div className="space-y-6 lg:col-span-6">
            <BlurFade delay={0.05} inView>
              <MagicCard
                gradientFrom="#0D47A1"
                gradientTo="#90CAF9"
                gradientColor="rgba(30, 136, 229, 0.12)"
                className="relative rounded-3xl"
              >
                <BorderBeam
                  size={150}
                  duration={11}
                  colorFrom="#1E88E5"
                  colorTo="#FFB300"
                />
                <div className="space-y-5 p-6 sm:p-7">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-bpp-electric">
                      {schoolProfile.affiliation}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-foreground">
                      {schoolProfile.nameTh} · {schoolProfile.nameEn}
                    </h3>
                  </div>

                  <ul className="space-y-3.5 text-sm">
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-bpp-electric"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed text-foreground">
                        {schoolProfile.address}
                      </span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone
                        className="size-4 shrink-0 text-bpp-electric"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${schoolProfile.phone.replace(/-/g, '')}`}
                        className="font-semibold text-bpp-royal underline-offset-4 hover:underline dark:text-bpp-cyan"
                      >
                        {schoolProfile.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail
                        className="size-4 shrink-0 text-bpp-electric"
                        aria-hidden="true"
                      />
                      <a
                        href={`mailto:${schoolProfile.email}`}
                        className="font-medium text-bpp-royal underline-offset-4 hover:underline dark:text-bpp-cyan"
                      >
                        {schoolProfile.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg
                        className="size-4 shrink-0 text-bpp-electric"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                      <a
                        href={schoolProfile.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-bpp-royal underline-offset-4 hover:underline dark:text-bpp-cyan"
                      >
                        <span>Facebook: โรงเรียนบ้านป่าไผ่</span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </MagicCard>
            </BlurFade>

            {/* Director & Webmaster Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <BlurFade delay={0.1} inView>
                <div className="glass-surface h-full rounded-2xl p-5">
                  <div className="flex items-center gap-2.5 text-bpp-royal dark:text-bpp-cyan">
                    <UserCheck className="size-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold">
                      {schoolProfile.director.position}
                    </span>
                  </div>
                  <p className="mt-2.5 text-base font-bold text-foreground">
                    {schoolProfile.director.name}
                  </p>
                  {schoolProfile.director.academicStanding && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      วิทยฐานะ {schoolProfile.director.academicStanding}
                    </p>
                  )}
                  <a
                    href={`tel:${schoolProfile.director.phone}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                  >
                    <Phone className="size-3.5" aria-hidden="true" />
                    <span>{schoolProfile.director.phone}</span>
                  </a>
                </div>
              </BlurFade>

              <BlurFade delay={0.14} inView>
                <div className="glass-surface h-full rounded-2xl p-5">
                  <div className="flex items-center gap-2.5 text-bpp-royal dark:text-bpp-cyan">
                    <UserCog className="size-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold">
                      {schoolProfile.webmaster.role}
                    </span>
                  </div>
                  <p className="mt-2.5 text-base font-bold text-foreground">
                    {schoolProfile.webmaster.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    ผู้ดูแลระบบสารสนเทศและเว็บไซต์
                  </p>
                  <a
                    href={`tel:${schoolProfile.webmaster.phone}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-bpp-royal hover:underline dark:text-bpp-cyan"
                  >
                    <Phone className="size-3.5" aria-hidden="true" />
                    <span>{schoolProfile.webmaster.phone}</span>
                  </a>
                </div>
              </BlurFade>
            </div>

            {/* Embedded Google Maps */}
            <BlurFade delay={0.18} inView>
              <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-md">
                <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <MapPin
                      className="size-4 text-bpp-electric"
                      aria-hidden="true"
                    />
                    <span>แผนที่โรงเรียนบ้านป่าไผ่ อ.ปากช่อง จ.นครราชสีมา</span>
                  </div>
                  <a
                    href={mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-bpp-royal px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-bpp-electric"
                  >
                    <span>เปิดใน Google Maps</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="aspect-video w-full bg-muted">
                  <iframe
                    src={mapEmbedUrl}
                    title="แผนที่โรงเรียนบ้านป่าไผ่บน Google Maps"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="size-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Right Column: Interactive Thai School FAQ Assistant */}
          <div className="lg:col-span-6">
            <BlurFade delay={0.1} inView>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-bpp-electric/25 bg-card/85 shadow-xl backdrop-blur-xl">
                {/* Chat Header */}
                <div className="flex items-center justify-between border-b border-border bg-linear-to-r from-bpp-royal/10 via-bpp-electric/10 to-bpp-gold/10 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-bpp-royal text-white shadow-sm">
                      <Bot className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        ผู้ช่วยตอบคำถามโรงเรียนบ้านป่าไผ่
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        ฐานข้อมูล FAQ โรงเรียน · ตอบคำถามทันทีด้วยคีย์เวิร์ดภาษาไทย
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="เริ่มบทสนทนาใหม่"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    <span>รีเซ็ต</span>
                  </button>
                </div>

                {/* Quick-question pill buttons */}
                <div className="border-b border-border/70 bg-background/40 px-5 py-3.5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <MessageSquareText
                      className="size-3.5 text-bpp-electric"
                      aria-hidden="true"
                    />
                    <span>คำถามยอดนิยม (คลิกเพื่อถามทันที)</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => sendQuestion(question)}
                        className="rounded-full border border-bpp-electric/25 bg-card px-3 py-1 text-left text-xs font-medium text-foreground transition-colors hover:border-bpp-electric hover:bg-bpp-electric/10 hover:text-bpp-royal dark:hover:text-bpp-cyan"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Transcript */}
                <div
                  className="flex-1 space-y-4 overflow-y-auto p-5"
                  style={{ minHeight: '320px', maxHeight: '420px' }}
                  aria-live="polite"
                  aria-label="ประวัติการสนทนาผู้ช่วยตอบคำถามโรงเรียน"
                >
                  {messages.map((msg) => {
                    const isUser = msg.sender === 'user'
                    return (
                      <div
                        key={msg.id}
                        className={cn(
                          'flex flex-col',
                          isUser ? 'items-end' : 'items-start'
                        )}
                      >
                        {!isUser && msg.category && (
                          <span className="mb-1 ml-1 text-[11px] font-semibold text-bpp-electric">
                            {msg.category}
                          </span>
                        )}
                        <div
                          className={cn(
                            'max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs',
                            isUser
                              ? 'rounded-br-sm bg-bpp-royal text-white'
                              : 'rounded-bl-sm border border-border bg-background text-foreground'
                          )}
                        >
                          {msg.text}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Live Input Bar */}
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2.5 border-t border-border bg-background/70 p-4"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    placeholder="พิมพ์คำถาม เช่น ที่อยู่, เบอร์โทร, ผู้อำนวยการ, BPP Service, สมัครเรียน..."
                    aria-label="พิมพ์คำถามถึงผู้ช่วยโรงเรียนบ้านป่าไผ่"
                    className="flex-1 rounded-xl border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-bpp-electric focus:ring-2 focus:ring-bpp-electric/25 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    aria-label="ส่งคำถาม"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-bpp-royal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-bpp-electric disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="size-4" aria-hidden="true" />
                    <span className="hidden sm:inline">ส่ง</span>
                  </button>
                </form>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactChatSection
