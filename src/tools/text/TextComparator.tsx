import React, { useState, useMemo } from 'react'
import { Copy, X, Check } from 'lucide-react'

type DiffType = 'added' | 'removed' | 'unchanged'

interface DiffLine {
  type: DiffType
  content: string
}

export const TextComparator = () => {
  const [text1, setText1] = useState('')
  const [text2, setText2] = useState('')
  const [diff, setDiff] = useState<DiffLine[]>([])
  const [stats, setStats] = useState({ added: 0, removed: 0, unchanged: 0 })

  const compare = () => {
    const lines1 = text1.split('\n')
    const lines2 = text2.split('\n')
    const maxLen = Math.max(lines1.length, lines2.length)
    const diffLines: DiffLine[] = []
    let added = 0, removed = 0, unchanged = 0

    for (let i = 0; i < maxLen; i++) {
      const line1 = lines1[i] || ''
      const line2 = lines2[i] || ''

      if (line1 === line2) {
        diffLines.push({ type: 'unchanged', content: line1 })
        unchanged++
      } else if (line1 && !line2) {
        diffLines.push({ type: 'removed', content: line1 })
        removed++
      } else if (!line1 && line2) {
        diffLines.push({ type: 'added', content: line2 })
        added++
      } else {
        diffLines.push({ type: 'removed', content: line1 })
        diffLines.push({ type: 'added', content: line2 })
        removed++
        added++
      }
    }

    setDiff(diffLines)
    setStats({ added, removed, unchanged })
  }

  const copyDiff = () => {
    if (diff.length === 0) return
    const diffText = diff.map(d => {
      const prefix = d.type === 'added' ? '+' : d.type === 'removed' ? '-' : ' '
      return `${prefix} ${d.content}`
    }).join('\n')
    navigator.clipboard.writeText(diffText)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Comparador de Textos</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Compare dois textos lado a lado e veja as diferenças destacadas.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Texto Original</label>
            <textarea
              value={text1}
              onChange={(e) => setText1(e.target.value)}
              placeholder="Cole o texto original..."
              rows={10}
              className="input font-mono text-base resize-y min-h-[200px]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Texto Modificado</label>
            <textarea
              value={text2}
              onChange={(e) => setText2(e.target.value)}
              placeholder="Cole o texto modificado..."
              rows={10}
              className="input font-mono text-base resize-y min-h-[200px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={compare}
            className="btn-primary"
            disabled={!text1 || !text2}
          >
            Comparar
          </button>
          <button
            onClick={() => {
              setText1('')
              setText2('')
              setDiff([])
              setStats({ added: 0, removed: 0, unchanged: 0 })
            }}
            className="btn-outline"
          >
            <X className="mr-2" size={16} />
            Limpar
          </button>
          <button
            onClick={copyDiff}
            className="btn-outline"
            disabled={diff.length === 0}
          >
            <Copy className="mr-2" size={16} />
            Copiar Diff
          </button>
        </div>

        {diff.length > 0 && (
          <div className="mt-6">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <StatBox title="Adicionadas" value={stats.added} color="green" />
              <StatBox title="Removidas" value={stats.removed} color="red" />
              <StatBox title="Iguais" value={stats.unchanged} color="blue" />
            </div>
            <div className="max-h-96 overflow-y-auto bg-gray-50 dark:bg-gray-800 rounded-lg p-4 font-mono text-sm">
              {diff.map((line, index) => (
                <div
                  key={index}
                  className={`py-1 px-2 rounded ${
                    line.type === 'added' ? 'bg-green-100 dark:bg-green-900/30' :
                    line.type === 'removed' ? 'bg-red-100 dark:bg-red-900/30' :
                    'bg-transparent'
                  }`}
                >
                  <span className={line.type === 'added' ? 'text-green-600 dark:text-green-400' :
                    line.type === 'removed' ? 'text-red-600 dark:text-red-400' :
                    'text-gray-500 dark:text-gray-400'}>
                    {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
                  </span>
                  <span className="ml-2">{line.content || '(vazio)'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const StatBox = ({ title, value, color }: { title: string; value: number; color: string }) => (
  <div className={`bg-${color}-100 dark:bg-${color}-900/30 rounded-lg p-4 text-center`}>
    <p className="text-3xl font-bold text-${color}-600 dark:text-${color}-400">{value}</p>
    <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
  </div>
)
export default TextComparator
