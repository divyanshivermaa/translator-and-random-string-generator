import { useState } from 'react'

export default function Translator() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('es')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const translations = {
    es: { hello: 'hola', hi: 'hola', goodbye: 'adiós', 'thank you': 'gracias', dance: 'bailar', shop: 'tienda', food: 'comida', water: 'agua', love: 'amor', cat: 'gato', dog: 'perro', house: 'casa', car: 'coche', book: 'libro', money: 'dinero', time: 'tiempo', day: 'día', night: 'noche', happy: 'feliz', sad: 'triste', good: 'bueno', bad: 'malo', beautiful: 'hermoso', eat: 'comer', drink: 'beber', sleep: 'dormir', work: 'trabajar', play: 'jugar' },
    fr: { hello: 'bonjour', hi: 'salut', goodbye: 'au revoir', 'thank you': 'merci', dance: 'danser', shop: 'boutique', food: 'nourriture', water: 'eau', love: 'amour', cat: 'chat', dog: 'chien', house: 'maison', car: 'voiture', book: 'livre', money: 'argent', time: 'temps', day: 'jour', night: 'nuit', happy: 'heureux', sad: 'triste', good: 'bon', bad: 'mauvais', beautiful: 'beau', eat: 'manger', drink: 'boire', sleep: 'dormir', work: 'travailler', play: 'jouer' },
    de: { hello: 'hallo', hi: 'hallo', goodbye: 'auf wiedersehen', 'thank you': 'danke', dance: 'tanzen', shop: 'shop', food: 'essen', water: 'wasser', love: 'liebe', cat: 'katze', dog: 'hund', house: 'haus', car: 'auto', book: 'buch', money: 'geld', time: 'zeit', day: 'tag', night: 'nacht', happy: 'glücklich', sad: 'traurig', good: 'gut', bad: 'schlecht', beautiful: 'schön', eat: 'essen', drink: 'trinken', sleep: 'schlafen', work: 'arbeiten', play: 'spielen' },
    it: { hello: 'ciao', hi: 'ciao', goodbye: 'arrivederci', 'thank you': 'grazie', dance: 'ballare', shop: 'negozio', food: 'cibo', water: 'acqua', love: 'amore', cat: 'gatto', dog: 'cane', house: 'casa', car: 'auto', book: 'libro', money: 'denaro', time: 'tempo', day: 'giorno', night: 'notte', happy: 'felice', sad: 'triste', good: 'buono', bad: 'cattivo', beautiful: 'bello', eat: 'mangiare', drink: 'bere', sleep: 'dormire', work: 'lavorare', play: 'giocare' },
    pt: { hello: 'olá', hi: 'oi', goodbye: 'adeus', 'thank you': 'obrigado', dance: 'dançar', shop: 'loja', food: 'comida', water: 'água', love: 'amor', cat: 'gato', dog: 'cachorro', house: 'casa', car: 'carro', book: 'livro', money: 'dinheiro', time: 'tempo', day: 'dia', night: 'noite', happy: 'feliz', sad: 'triste', good: 'bom', bad: 'mau', beautiful: 'bonito', eat: 'comer', drink: 'beber', sleep: 'dormir', work: 'trabalhar', play: 'jogar' },
    ja: { hello: 'こんにちは', hi: 'こんにちは', goodbye: 'さようなら', 'thank you': 'ありがとう', dance: '踊る', shop: '店', food: '食べ物', water: '水', love: '愛', cat: '猫', dog: '犬', house: '家', car: '車', book: '本', money: 'お金', time: '時間', day: '日', night: '夜', happy: '幸せ', sad: '悲しい', good: 'いい', bad: '悪い', beautiful: '美しい', eat: '食べる', drink: '飲む', sleep: '寝る', work: '働く', play: '遊ぶ' },
    zh: { hello: '你好', hi: '嗨', goodbye: '再見', 'thank you': '謝謝', dance: '跳舞', shop: '商店', food: '食物', water: '水', love: '愛', cat: '貓', dog: '狗', house: '房子', car: '汽車', book: '書', money: '錢', time: '時間', day: '天', night: '夜晚', happy: '開心', sad: '傷心', good: '好', bad: '壞', beautiful: '美麗', eat: '吃', drink: '喝', sleep: '睡覺', work: '工作', play: '玩' },
    ar: { hello: 'مرحبا', hi: 'مرحبا', goodbye: 'وداعا', 'thank you': 'شكرا', dance: 'رقص', shop: 'متجر', food: 'طعام', water: 'ماء', love: 'حب', cat: 'قطة', dog: 'كلب', house: 'بيت', car: 'سيارة', book: 'كتاب', money: 'المال', time: 'الوقت', day: 'يوم', night: 'ليل', happy: 'سعيد', sad: 'حزين', good: 'جيد', bad: 'سيء', beautiful: 'جميل', eat: 'يأكل', drink: 'شرب', sleep: 'نم', work: 'عمل', play: 'لعب' }
  }

  const languages = [
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' }
  ]

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError('Please enter text')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      await new Promise(resolve => setTimeout(resolve, 600))
      const translated = translations[language][text.toLowerCase()]
      setResult(translated || `[Mock: "${text}"]`)
    } catch {
      setError('Translation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Translator</h1>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-slate-300">Text</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text..."
              className="w-full p-3 rounded bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-blue-500 h-32"
            />
          </div>

          <div>
            <label className="text-sm text-slate-300">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-3 rounded bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-blue-500"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleTranslate}
            disabled={loading}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white rounded font-semibold"
          >
            {loading ? 'Translating...' : 'Translate'}
          </button>

          {error && <div className="p-3 bg-red-900 text-red-200 rounded">{error}</div>}

          {result && (
            <div>
              <label className="text-sm text-slate-300">Result</label>
              <div className="p-3 rounded bg-green-900/20 border border-green-700 text-white">{result}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
