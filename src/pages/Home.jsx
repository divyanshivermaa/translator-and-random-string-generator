import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-white mb-4">Slab 1 Tools</h1>
        <p className="text-slate-300 mb-12">Choose a tool to get started</p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            to="/translator"
            className="p-6 bg-blue-600 hover:bg-blue-700 rounded-lg text-white"
          >
            <h2 className="text-xl font-bold mb-2">Translator</h2>
            <p className="text-sm text-blue-100">Translate text</p>
          </Link>

          <Link
            to="/random"
            className="p-6 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
          >
            <h2 className="text-xl font-bold mb-2">Random String</h2>
            <p className="text-sm text-purple-100">Generate strings</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
