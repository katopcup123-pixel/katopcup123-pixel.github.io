import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MessageCircleHeart, RotateCcw, Send, Sparkles, X } from 'lucide-react'
import { faqKnowledgeBase, schoolProfile, type FaqEntry } from '@/data/schoolData'
import { cn } from '@/lib/utils'

export interface FloatingSupportChatProps {
  className?: string
}

interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `สวัสดีครับ ยินดีต้อนรับสู่${schoolProfile.nameTh} สอบถามข้อมูลโรงเรียน บุคลากร BPP Service หรือ ITA 2025 ได้เลยครับ`,
}

function findFaqAnswer(query: string): string {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return WELCOME_MESSAGE.text

  let bestEntry: FaqEntry | null = null
  let bestScore = 0

  for (const entry of faqKnowledgeBase) {
    let score = 0
    for (const kw of entry.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += 3
      }
    }
    if (entry.question.toLowerCase().includes(normalized)) {
      score += 4
    }
    if (entry.category.toLowerCase().includes(normalized)) {
      score += 2
    }
    if (score > bestScore) {
      bestScore = score
      bestEntry = entry
    }
  }

  if (bestEntry && bestScore > 0) {
    return bestEntry.answer
  }

  return `ขออภัยครับ ยังไม่พบข้อมูลที่ตรงกับคำถามนี้โดยตรง สามารถเลือกหัวข้อด่วนด้านบน หรือติดต่อ${schoolProfile.nameTh} โทร. ${schoolProfile.phone} อีเมล ${schoolProfile.email} ครับ`
}

export function FloatingSupportChat({ className }: FloatingSupportChatProps) {
  const [open, setOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE])
  const scrollEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  const sendQuestion = (questionText: string, presetAnswer?: string) => {
    const trimmed = questionText.trim()
    if (!trimmed) return

    const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const userMsg: ChatMessage = {
      id: `user-${nowId}`,
      role: 'user',
      text: trimmed,
    }
    const botMsg: ChatMessage = {
      id: `bot-${nowId}`,
      role: 'assistant',
      text: presetAnswer ?? findFaqAnswer(trimmed),
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInputValue('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendQuestion(inputValue)
  }

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE])
    setInputValue('')
    inputRef.current?.focus()
  }

  return (
    <>
      {open && (
        <section
          id="support-chat-popover"
          role="dialog"
          aria-label="ผู้ช่วยตอบคำถามโรงเรียนบ้านป่าไผ่"
          className="glass-surface fixed right-4 bottom-36 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl shadow-2xl shadow-bpp-royal/25 md:bottom-22"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#FB923C] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">ผู้ช่วยข้อมูลโรงเรียน</h2>
                <p className="truncate text-[11px] text-white/90">
                  {schoolProfile.nameTh} · ถาม-ตอบทันที
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="เริ่มบทสนทนาใหม่"
                title="เริ่มใหม่"
                className="inline-flex size-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="ปิดหน้าต่างแชทช่วยเหลือ"
                title="ปิด (Esc)"
                className="inline-flex size-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Quick-Question Pills */}
          <div className="flex flex-wrap gap-1.5 border-b border-border/70 bg-white/50 px-3 py-2.5 dark:bg-black/20">
            {faqKnowledgeBase.slice(0, 4).map((faq) => (
              <button
                key={faq.id}
                type="button"
                onClick={() => sendQuestion(faq.question, faq.answer)}
                className="max-w-full truncate rounded-full border border-rose-300/60 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-bpp-navy transition-colors hover:border-rose-400 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-ring dark:border-rose-400/30 dark:bg-white/10 dark:text-sky-100 dark:hover:bg-white/15"
              >
                {faq.question}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex max-h-64 min-h-44 flex-col gap-2.5 overflow-y-auto px-3.5 py-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'max-w-[88%] rounded-2xl px-3.5 py-2 leading-relaxed shadow-xs',
                  msg.role === 'user'
                    ? 'self-end rounded-br-sm bg-gradient-to-br from-bpp-royal to-bpp-electric text-white'
                    : 'self-start rounded-bl-sm border border-border/70 bg-card/95 text-foreground'
                )}
              >
                {msg.text}
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border/70 bg-white/60 px-3 py-2.5 dark:bg-black/25"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="พิมพ์คำถาม เช่น ที่อยู่, ผอ., ITA, BPP..."
              aria-label="พิมพ์คำถามถึงผู้ช่วยโรงเรียน"
              className="min-w-0 flex-1 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-bpp-electric focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="ส่งคำถาม"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] to-[#FB923C] text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Send className="size-3.5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="support-chat-popover"
        aria-label={open ? 'ปิดแชทช่วยเหลือ' : 'เปิดแชทช่วยเหลือโรงเรียนบ้านป่าไผ่'}
        className={cn(
          'fixed right-4 bottom-20 z-50 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#EC4899] via-[#F43F5E] to-[#FB923C] px-4 py-3 text-xs font-bold text-white shadow-xl shadow-rose-500/35 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-ring md:bottom-6',
          className
        )}
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <MessageCircleHeart className="size-5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{open ? 'ปิดแชท' : 'สอบถามข้อมูล'}</span>
      </button>
    </>
  )
}

export default FloatingSupportChat
