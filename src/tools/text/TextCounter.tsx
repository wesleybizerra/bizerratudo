import React, { useState, useMemo } from 'react'
import { Copy, Download, X, Check } from 'lucide-react'

export const TextCounter = () => {
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0
    const chars = text.length
    const charsNoSpaces = text.replace(/\s/g, '').length
    const lines = text.split('\n').length
    const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).length : 0
    return { words, chars, charsNoSpaces, lines, paragraphs }
  }, [text])

  const copyStats = () => {
    const statsText = `Palavras: ${stats.words}\nCaracteres: ${stats.chars}\nCaracteres (sem espaços): ${stats.charsNoSpaces}\nLinhas: ${stats.lines}\nParágrafos: ${stats.paragraphs}`
    navigator.clipboard.writeText(statsText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadStats = () => {
    const statsText = `Estatísticas do Texto\n\nPalavras: ${stats.words}\nCaracteres: ${stats.chars}\nCaracteres (sem espaços): ${stats.charsNoSpaces}\nLinhas: ${stats.lines}\nParágrafos: ${stats.paragraphs}`
    const blob = new Blob([statsText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'estatisticas-texto.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Contador de Palavras e Caracteres</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Cole ou digite seu texto abaixo para obter estatísticas em tempo real.
        </p>

        <div className="space-y-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite ou cole seu texto aqui..."
            rows={10}
            className="input font-mono text-base resize-y min-h-[200px]"
          />
          <div className="flex flex-wrap gap-2">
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
              disabled={!text}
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
              disabled={!text}
            >
              <Download className="mr-2" size={16} />
              Baixar
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard title="Palavras" value={stats.words} icon="📝" />
        <StatCard title="Caracteres" value={stats.chars} icon="🔤" />
        <StatCard title="Sem Espaços" value={stats.charsNoSpaces} icon="📏" />
        <StatCard title="Linhas" value={stats.lines} icon="📄" />
        <StatCard title="Parágrafos" value={stats.paragraphs} icon="📚" />
      </div>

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
          Processamento 100% local no seu navegador. Nenhum dado é enviado para servidores.
        </p>
      </div>
    </div>
  )
}

const StatCard = ({ title, value, icon }: { title: string; value: number; icon: string }) => (
  <div className="card p-4 text-center">
    <div className="text-3xl mb-2">{icon}</div>
    <p className="text-3xl font-bold gradient-text">{value.toLocaleString('pt-BR')}</p>
    <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
  </div>
)
export default TextCounter
