import { useState } from 'react'

type TChatBoxProps = {
  onSend: (question: string) => void
}

function ChatBox({ onSend }: TChatBoxProps) {
  const [question, setQuestion] = useState('')

  const handleSend = () => {
    const trimmed = question.trim()
    if (!trimmed) return
    onSend(trimmed)
    setQuestion('')
  }

  return (
    <div className="mt-4 flex items-center gap-2">
      <input
        className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none focus:border-amber-400"
        onChange={(event) => setQuestion(event.target.value)}
        placeholder="输入你的问题..."
        value={question}
      />
      <button
        className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300"
        onClick={handleSend}
        type="button"
      >
        发送
      </button>
    </div>
  )
}

export default ChatBox
