import React from 'react'
import { useState } from 'react'

export const UsernameGenerator = () => {
  const [username, setUsername] = useState('')
  const [baseName, setBaseName] = useState('')
  const [style, setStyle] = useState('random')
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSpecial, setIncludeSpecial] = useState(false)
  const [length, setLength] = useState(12)

  const generateUsername = () => {
    const adjectives = ['cool', 'smart', 'fast', 'swift', 'bright', 'clever', 'sharp', 'keen', 'wise', 'bold']
    const nouns = ['eagle', 'tiger', 'lion', 'wolf', 'fox', 'hawk', 'bear', 'shark', 'dragon', 'phoenix']
    const prefixes = ['mr', 'ms', 'dr', 'pro', 'dev', 'dev', 'sys', 'web', 'app', 'code']

    let result = ''

    switch (style) {
      case 'random':
        result = adjectives[Math.floor(Math.random() * adjectives.length)] +
                 nouns[Math.floor(Math.random() * nouns.length)]
        break
      case 'professional':
        result = prefixes[Math.floor(Math.random() * prefixes.length)] + '_' +
                 adjectives[Math.floor(Math.random() * adjectives.length)] +
                 nouns[Math.floor(Math.random() * nouns.length)]
        break
      case 'gamer':
        const gamerPrefixes = ['xX', 'Xx', 'Pro', 'Elite', 'Master', 'Legend', 'King', 'Queen']
        result = gamerPrefixes[Math.floor(Math.random() * gamerPrefixes.length)] +
                 adjectives[Math.floor(Math.random() * adjectives.length)].toUpperCase() +
                 nouns[Math.floor(Math.random() * nouns.length)].toUpperCase()
        break
      case 'custom':
        if (baseName) {
          result = baseName
        } else {
          result = adjectives[Math.floor(Math.random() * adjectives.length)] +
                   nouns[Math.floor(Math.random() * nouns.length)]
        }
        break
    }

    if (includeNumbers) {
      result += Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    }

    if (includeSpecial) {
      const specials = ['_', '-', '.', '@', '#', '$']
      result += specials[Math.floor(Math.random() * specials.length)]
    }

    // Truncate to desired length
    if (result.length > length) {
      result = result.substring(0, length)
    }

    setUsername(result)
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Gerador de Nomes de Usuário</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Estilo</label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="input w-full"
          >
            <option value="random">Aleatório</option>
            <option value="professional">Profissional</option>
            <option value="gamer">Gamer</option>
            <option value="custom">Personalizado</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Base (para estilo personalizado)</label>
            <input
              type="text"
              value={baseName}
              onChange={(e) => setBaseName(e.target.value)}
              className="input font-mono text-base w-full"
              placeholder="Digite uma base..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Comprimento máximo</label>
            <input
              type="number"
              value={length}
              onChange={(e) => setLength(Math.max(4, Math.min(30, Number(e.target.value))))}
              className="input w-full"
              min={4}
              max={30}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm">Incluir números</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSpecial}
              onChange={(e) => setIncludeSpecial(e.target.checked)}
              className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm">Incluir caracteres especiais</span>
          </label>
        </div>

        <button
          onClick={generateUsername}
          className="btn-primary w-full"
        >
          Gerar Username
        </button>

        {username && (
          <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-900 rounded">
            <div className="flex items-center justify-between">
              <span className="text-sm">Username gerado:</span>
              <span className="font-mono">{username}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UsernameGenerator