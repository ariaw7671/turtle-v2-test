type TStoryRevealProps = {
  title: string
  bottom: string
}

function StoryReveal({ title, bottom }: TStoryRevealProps) {
  return (
    <section className="rounded-lg border border-amber-400/30 bg-slate-800 p-5 shadow-lg">
      <h2 className="mb-3 text-xl font-bold text-amber-400">{title}</h2>
      <p className="leading-7 text-slate-200">{bottom}</p>
    </section>
  )
}

export default StoryReveal
