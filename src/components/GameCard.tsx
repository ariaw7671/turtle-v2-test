import { Link } from 'react-router-dom'
import type { TStory } from '../types/story'

type TGameCardProps = {
  story: TStory
}

const DIFFICULTY_LABELS: Record<TStory['difficulty'], string> = {
  easy: '简单',
  medium: '中等',
  hard: '困难',
}

function GameCard({ story }: TGameCardProps) {
  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4 shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-amber-400">{story.title}</h3>
        <span className="rounded-full bg-slate-700 px-2 py-0.5 text-xs text-slate-200">
          {DIFFICULTY_LABELS[story.difficulty]}
        </span>
      </div>
      <p className="mb-4 text-sm text-slate-300">{story.surface}</p>
      <Link
        className="inline-flex rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300"
        to={`/game?storyId=${story.id}`}
      >
        开始游戏
      </Link>
    </article>
  )
}

export default GameCard
