import React, { useState, useMemo } from 'react'
import { Copy, X, Check, Download, Replace } from 'lucide-react'

export const WordSubstitute = () => {
  const [text, setText] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [replaceTerm, setReplaceTerm] = useState('')
  const [caseSensitive, setCaseSensitive] = useState(false)
  const [wholeWord, setWholeWord] = useState(false)
  const [replaceAll, setReplaceAll] = useState(true)
  const [result, setResult] = useState('')
  const [stats, setStats] = useState({ count: 0, replaced: 0 })
  const [copied, setCopied] = useState(false)

  const processText = () => {
    if (!text || !searchTerm) {
      setResult(text)
      setStats({ count: 0, replaced: 0 })
      return
    }

    const flags = caseSensitive ? 'g' : 'gi'
    const escapedSearch = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = wholeWord ? new RegExp(`\\b${escapedSearch}\\b`, flags) : new RegExp(escapedSearch, flags)

    const matches = text.match(regex)
    const count = matches ? matches.length : 0

    const newText = replaceAll
      ? text.replace(regex, replaceTerm)
      : text.replace(new RegExp(regex.source, caseSensitive ? '' : 'i'), replaceTerm)

    const replaced = replaceAll ? count : (matches ? 1 : 0)

    setResult(newText)
    setStats({ count, replaced })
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
    a.download = 'texto-substituido.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setText('')
    setSearchTerm('')
    setReplaceTerm('')
    setResult('')
    setStats({ count: 0, replaced: 0 })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Substituidor de Palavras</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Substitua palavras ou expressões no texto</span>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Localize e substitua palavras, frases ou expressões regulares no seu texto com opções avançadas.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Texto Original</label>
            <textarea
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                processText()
              }}
              placeholder="Cole ou digite seu texto aqui..."
              rows={8}
              className="input font-mono text-base resize-y min-h-[160px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Buscar</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  processText()
                }}
                placeholder="Palavra ou expressão para encontrar..."
                className="input font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Substituir por</label>
              <input
                type="text"
                value={replaceTerm}
                onChange={(e) => {
                  setReplaceTerm(e.target.value)
                  processText()
                }}
                placeholder="Nova palavra ou expressão..."
                className="input font-mono"
              />
            </div>
            <div className="flex items-end gap-2">
              <label className="block text-sm font-medium mb-2">Modo</label>
              <div className="flex gap-2">
                <button
                  onClick={() => { setReplaceAll(true); processText(); }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    replaceAll ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Todas
                </button>
                <button
                  onClick={() => { setReplaceAll(false); processText(); }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    !replaceAll ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Apenas 1ª
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => { setCaseSensitive(e.target.checked); processText(); }}
                className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm">Diferenciar maiúsculas/minúsculas</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={wholeWord}
                onChange={(e) => { setWholeWord(e.target.checked); processText(); }}
                className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm">Palavra inteira apenas</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={clearAll} className="btn-outline">
              <X className="mr-2" size={16} />
              Limpar Tudo
            </button>
          </div>
        </div>

        {(stats.count > 0) && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-green-800 dark:text-green-300 text-sm font-medium">
              <Replace className="inline mr-1" size={16} />
              Encontradas <strong>{stats.count}</strong> ocorrência(s), <strong>{stats.replaced}</strong> substituída(s)
            </p>
          </div>
        )}

        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Texto Modificado</label>
          <div className="relative">
            <textarea
              value={result || text}
              readOnly
              rows={8}
              className="input font-mono text-base resize-y min-h-[160px] pr-12"
            />
            <button
              onClick={copyResult}
              className="absolute right-3 top-3 text-gray-500 hover:text-primary-500"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  <span className="sr-only">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span className="sr-only">Copiar resultado</span>
                </>
              )}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            <button onClick={copyResult} className="btn-primary" disabled={!result}>
              {copied ? (
                <>
                  <Check className="mr-2" size={16} />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2" size={16} />
                  Copiar Texto
                </>
              )}
            </button>
            <button onClick={downloadResult} className="btn-outline" disabled={!result}>
              <Download className="mr-2" size={16} />
              Baixar .txt
            </button>
          </div>
        </div>

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Buscar:</strong> Palavra ou expressão a ser localizada</li>
            <li>• <strong>Substituir por:</strong> Nova palavra ou expressão</li>
            <li>• <strong>Todas:</strong> Substitui todas as ocorrências encontradas</li>
            <li>• <strong>Apenas 1ª:</strong> Substitui apenas a primeira ocorrência</li>
            <li>• <strong>Diferenciar maiúsculas/minúsculas:</strong> Busca exata (A ≠ a)</li>
            <li>• <strong>Palavra inteira:</strong> Busca apenas palavras completas (ex: "casa" não encontra "casamento")</li>
            <li>• Caracteres especiais são escapados automaticamente</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Processamento 100% local no seu navegador. Nenhum dado é enviado para servidores externos.
          </p>
        </div>
      </div>
    </div>
  )
}

export default WordSubstitute