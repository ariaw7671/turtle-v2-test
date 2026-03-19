import { Link } from 'react-router-dom'
import StoryReveal from '../components/StoryReveal'
import { STORIES } from '../data/stories'

function Result() {
  const demoStory = STORIES[0]

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-amber-400">汤底揭晓</h2>
      <StoryReveal bottom={demoStory.bottom} title={demoStory.title} />
      <div className="mt-4">
        <Link
          className="inline-flex rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300"
          to="/"
        >
          再来一局
        </Link>
      </div>
    </section>
  )
}

export default Result
