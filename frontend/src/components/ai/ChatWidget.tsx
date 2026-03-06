import { useState } from 'react'
import { api } from '../../lib/api'

type Message = {
  id: number
  from: 'user' | 'ai'
  text: string
}

let nextId = 1

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    const userMessage: Message = { id: nextId++, from: 'user', text }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const res = await api.post<{ reply: string }>('/api/chat/message', {
        message: text,
      })
      const aiMessage: Message = { id: nextId++, from: 'ai', text: res.data.reply }
      setMessages((prev) => [...prev, aiMessage])
    } catch (e) {
      const aiMessage: Message = {
        id: nextId++,
        from: 'ai',
        text: 'Не удалось получить ответ от AI-ассистента.',
      }
      setMessages((prev) => [...prev, aiMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div className="mb-3 w-80 rounded-2xl border border-slate-800 bg-slate-900/95 p-3 shadow-xl shadow-slate-950/60">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div>
              <div className="text-sm font-semibold text-white">AI Assistant</div>
              <div className="text-[11px] text-slate-400">
                Вопросы по обучению и курсам
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMessages([])}
              className="text-[11px] text-slate-500 hover:text-slate-300"
            >
              Очистить
            </button>
          </div>

          <div className="mb-2 max-h-64 space-y-1 overflow-y-auto text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.from === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-xl px-3 py-1.5 ${
                    m.from === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-800 text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <p className="text-[11px] text-slate-500">
                Спросите, какой курс начать, где найти документ или как пройти тест.
              </p>
            )}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Задайте вопрос по обучению..."
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-primary-600 hover:bg-primary-700 disabled:opacity-60 px-3 py-1.5 text-[11px] font-semibold text-white"
            >
              {loading ? '...' : 'Send'}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-primary-600 hover:bg-primary-700 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary-900/60"
      >
        <span>AI Assistant</span>
      </button>
    </div>
  )
}

