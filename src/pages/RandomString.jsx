import { useState, useCallback, useEffect } from 'react'

export default function RandomString() {
  const [randomString, setRandomString] = useState('')
  const [copied, setCopied] = useState(false)

  // Generate random string
  const generateRandomString = useCallback(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
    const length = 32
    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setRandomString(result)
    setCopied(false)
  }, [])

  // Generate string on mount
  useEffect(() => {
    generateRandomString()
  }, [generateRandomString])

  // Copy to clipboard
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(randomString)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [randomString])

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-8">Random String Generator</h1>

          {/* Display Random String */}
          <div className="mb-6 p-6 rounded-lg bg-slate-800 border border-slate-700">
            <p className="text-slate-400 text-sm mb-3">Generated String:</p>
            <p className="text-white font-mono text-lg break-all">{randomString}</p>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={generateRandomString}
              className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition"
            >
              Generate New String
            </button>

            <button
              onClick={handleCopy}
              className={`w-full py-3 px-4 font-semibold rounded-lg transition ${
                copied
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-700 hover:bg-slate-600 text-white'
              }`}
            >
              {copied ? '✓ Copied!' : 'Copy to Clipboard'}
            </button>
          </div>

          {/* Info */}
          <p className="text-slate-400 text-sm mt-6">
            Generates a 32-character random string with letters, numbers, and symbols.
          </p>
        </div>
      </div>
    </div>
  )
}
