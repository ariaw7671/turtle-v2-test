type TMessageProps = {
  role: 'user' | 'assistant'
  content: string
}

function Message({ role, content }: TMessageProps) {
  const isUser = role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow-lg ${
          isUser ? 'bg-amber-400 text-slate-900' : 'bg-slate-700 text-slate-100'
        }`}
      >
        {content}
      </div>
    </div>
  )
}

export default Message
