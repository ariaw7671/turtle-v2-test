import GameCard from '../components/GameCard'
import { STORIES } from '../data/stories'

function Home() {
  return (
    <section>
      <h2 className="mb-2 text-2xl font-bold text-amber-400">游戏大厅</h2>
      <p className="mb-6 text-sm text-slate-300">
        选择一个海龟汤故事，和 AI 主持人进行推理对话。
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STORIES.map((story) => (
          <GameCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  )
}

export default Home
