import React, { useState, useMemo } from 'react'
import { Copy, Download, X, Check } from 'lucide-react'

const LOREM_IPSUM = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`

const LOREM_WORDS = LOREM_IPSUM.split(' ')

export const LoremIpsumGenerator = () => {
  const [type, setType] = useState<'paragraphs' | 'words' | 'bytes'>('paragraphs')
  const [count, setCount] = useState(3)
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    let text = ''

    switch (type) {
      case 'paragraphs': {
        const paragraphs: string[] = []
        for (let i = 0; i < count; i++) {
          const wordsCount = Math.floor(Math.random() * 50) + 30
          let paragraph = ''
          for (let j = 0; j < wordsCount; j++) {
            paragraph += LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)] + ' '
          }
          paragraphs.push(paragraph.trim() + '.')
        }
        text = paragraphs.join('\n\n')
        break
      }
      case 'words': {
        const words: string[] = []
        for (let i = 0; i < count; i++) {
          words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)])
        }
        text = words.join(' ')
        break
      }
      case 'bytes': {
        let text = ''
        while (text.length < count) {
          text += LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)] + ' '
        }
        text = text.substring(0, count)
        break
      }
    }

    setResult(text)
    setCopied(false)
  }

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadResult = () => {
    if (!result) return
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'lorem-ipsum.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setResult('')
    setCount(3)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Gerador de Lorem Ipsum</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Gere texto placeholder para seus designs e protótipos.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Tipo de Geração</label>
            <div className="grid grid-cols-3 gap-3">
              {([
                { value: 'paragraphs', label: 'Parágrafos', icon: '📄' },
                { value: 'words', label: 'Palavras', icon: '🔤' },
                { value: 'bytes', label: 'Bytes', icon: '💾' }
              ] as const).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setType(opt.value)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    type === opt.value
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-2">{opt.icon}</div>
                  <div className="font-medium">{opt.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Quantidade de {type === 'paragraphs' ? 'parágrafos' : type === 'words' ? 'palavras' : 'bytes'}
            </label>
            <input
              type="number"
              min="1"
              max={type === 'bytes' ? 100000 : 1000}
              value={count}
              onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
              className="input"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={generate}
              className="btn-primary"
              disabled={count < 1}
            >
              Gerar Lorem Ipsum
            </button>
            <button
              onClick={clearAll}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
          </div>

          {result && (
            <div>
              <label className="block text-sm font-medium mb-2">Resultado</label>
              <textarea
                value={result}
                readOnly
                rows={10}
                className="input font-mono text-base resize-y min-h-[200px] bg-gray-50 dark:bg-gray-700"
              />
              <div className="flex flex-wrap gap-2 mt-3">
                <button
                  onClick={copyResult}
                  className="btn-primary"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2" size={16} />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2" size={16} />
                      Copiar
                    </>
                  )}
                </button>
                <button
                  onClick={downloadResult}
                  className="btn-outline"
                >
                  <Download className="mr-2" size={16} />
                  Baixar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default LoremIpsumGenerator
