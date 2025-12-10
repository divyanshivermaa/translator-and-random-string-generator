import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Translator from './pages/Translator'
import RandomString from './pages/RandomString'
import '../styles/output.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translator" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
