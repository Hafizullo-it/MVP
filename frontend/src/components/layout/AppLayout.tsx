import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import ChatWidget from '../ai/ChatWidget'

type Props = {
  children: ReactNode
}

export default function AppLayout({ children }: Props) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar />
      <main className="relative flex-1 ml-0 md:ml-64 px-4 md:px-8 py-6 transition-all">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
        <ChatWidget />
      </main>
    </div>
  )
}
