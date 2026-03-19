import { Link, Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="border-b border-slate-700/60 bg-slate-950/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-amber-400">AI海龟汤</h1>
          <nav className="flex items-center gap-3 text-sm">
            <Link className="rounded-lg px-3 py-1.5 hover:bg-slate-800" to="/">
              游戏大厅
            </Link>
            <Link className="rounded-lg px-3 py-1.5 hover:bg-slate-800" to="/game">
              游戏中
            </Link>
            <Link className="rounded-lg px-3 py-1.5 hover:bg-slate-800" to="/result">
              汤底揭晓
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default App
