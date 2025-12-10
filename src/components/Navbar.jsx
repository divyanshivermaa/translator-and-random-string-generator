import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-slate-800 border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-blue-400">
          Slab 1
        </Link>

        <div className="hidden md:flex gap-6 text-sm text-slate-300">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/translator" className="hover:text-white">Translator</Link>
          <Link to="/random" className="hover:text-white">Random</Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-slate-300 hover:bg-slate-700 rounded"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700 p-4">
          <Link to="/" className="block py-2 text-slate-300 hover:text-white">Home</Link>
          <Link to="/translator" className="block py-2 text-slate-300 hover:text-white">Translator</Link>
          <Link to="/random" className="block py-2 text-slate-300 hover:text-white">Random</Link>
        </div>
      )}
    </nav>
  )
}
