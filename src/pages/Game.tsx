import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ChatBox from '../components/ChatBox'
import Message from '../components/Message'
import { STORIES } from '../data/stories'

type TChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

function Game() {
  const [searchParams] = useSearchParams()
  const [messages, setMessages] = useState<TChatMessage[]>([])
  const storyId = searchParams.get('storyId')

  const currentStory = useMemo(
    () => STORIES.find((story) => story.id === storyId) ?? STORIES[0],
    [storyId],
  )

  const handleAskQuestion = (question: string) => {
    const userMessage: TChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: question,
    }

    // MVP阶段先使用固定规则模拟AI回复，后续替换为API调用。
    const assistantMessage: TChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: ['是', '否', '无关'][Math.floor(Math.random() * 3)],
    }

    setMessages((prev) => [...prev, userMessage, assistantMessage])
  }

  return (
    <section className="rounded-lg border border-slate-700 bg-slate-800 p-5 shadow-lg">
      <h2 className="mb-3 text-2xl font-bold text-amber-400">{currentStory.title}</h2>
      <p className="mb-4 rounded-lg bg-slate-900 p-3 text-slate-200">
        汤面：{currentStory.surface}
      </p>
      <div className="mb-4 space-y-2 rounded-lg border border-slate-700 bg-slate-900 p-3">
        {messages.length === 0 && (
          <p className="text-sm text-slate-400">开始提问吧，AI 只会回答：是 / 否 / 无关。</p>
        )}
        {messages.map((item) => (
          <Message key={item.id} content={item.content} role={item.role} />
        ))}
      </div>
      <ChatBox onSend={handleAskQuestion} />
      <div className="mt-4 flex gap-3">
        <Link
          className="rounded-lg border border-slate-500 px-3 py-2 text-sm hover:bg-slate-700"
          to="/"
        >
          结束游戏
        </Link>
        <Link
          className="rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300"
          to="/result"
        >
          查看汤底
        </Link>
      </div>
    </section>
  )
}

export default Game
