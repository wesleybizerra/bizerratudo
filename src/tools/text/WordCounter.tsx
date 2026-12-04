import React, { useState, useMemo } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

type WordStats = {
  words: number
  characters: number
  charactersWithoutSpaces: number
  lines: number
  paragraphs: number
}

export const WordCounter = () => {
  const [text, setText] = useState('')
  const [stats, setStats] = useState<WordStats | null>(null)
  const [copied, setCopied] = useState(false)

  const calculateStats = () => {
    const words = text.trim().split(/\s+/).length
    const characters = text.length
    const charactersWithoutSpaces = text.replace(/\s/g, '').length
    const lines = text.split('\n').length
    const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).length : 0

    setStats({ words, characters, charactersWithoutSpaces, lines, paragraphs })
  }

  const copyStats = () => {
    if (!stats) return
    const statsText = `Contagem de Palavras\nPalavras: ${stats.words}\nCaracteres: ${stats.characters}\nCaracteres sem espaços: ${stats.charactersWithoutSpaces}\nLinhas: ${stats.lines}\nParágrafos: ${stats.paragraphs}`
    navigator.clipboard.writeText(statsText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadStats = () => {
    if (!stats) return
    const statsText = `Contagem de Palavras\nPalavras: ${stats.words}\nCaracteres: ${stats.characters}\nCaracteres sem espaços: ${stats.charactersWithoutSpaces}\nLinhas: ${stats.lines}\nParágrafos: ${stats.paragraphs}`
    const blob = new Blob([statsText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'contagem-texto.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Contador de Palavras</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Conte sua quantidade de palavras, caracteres e outras métricas em tempo real.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Texto</label>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              calculateStats()
            }}
            placeholder="Digite seu texto aqui..."
            rows={10}
            className="input font-mono text-base resize-y min-h-[200px]"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={() => setText('')}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
            <button
              onClick={copyStats}
              className="btn-primary"
              disabled={!stats}
            >
              {copied ? (
                <>
                  <Check className="mr-2" size={16} />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2" size={16} />
                  Copiar Estatísticas
                </>
              )}
            </button>
            <button
              onClick={downloadStats}
              className="btn-outline"
              disabled={!stats}
            >
              <Download className="mr-2" size={16} />
              Baixar
            </button>
          </div>
        </div>

        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
            <StatCard title="Palavras" value={stats.words} icon="📝" />
            <StatCard title="Caracteres" value={stats.characters} icon="🔤" />
            <StatCard title="Sem Espaços" value={stats.charactersWithoutSpaces} icon="📏" />
            <StatCard title="Linhas" value={stats.lines} icon="📄" />
            <StatCard title="Parágrafos" value={stats.paragraphs} icon="📚" />
          </div>
        )}

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Palavras:</strong> Contadas por separação de espaços em branco</li>
            <li>• <strong>Caracteres:</strong> Total incluindo espaços e quebras de linha</li>
            <li>• <strong>Sem espaços:</strong> Caracteres excluindo espaços, tabs e quebras</li>
            <li>• <strong>Linhas:</strong> Número de linhas (quebras de linha + 1)</li>
            <li>• <strong>Parágrafos:</strong> Blocos de texto separados por linha em branco</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Processamento 100% local no seu navegador. Nenhum dado é enviado para servidores externos.
          </p>
        </div>
      </div>
    </div>
  )
}

const StatCard = ({ title, value, icon }: { title: string; value: number; icon: string }) => (
  <div className="text-center py-2">
    <div className="text-3xl font-bold mb-1">{icon}</div>
    <p className="text-3xl font-bold">{value.toLocaleString('pt-BR')}</p>
    <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
  </div>
)
export default WordCounter
