import React from 'react'

// Map algorithm names to Web Crypto API names
const ALGORITHM_MAP: Record<string, string> = {
  'md5': 'MD5',
  'sha1': 'SHA-1',
  'sha256': 'SHA-256',
  'sha512': 'SHA-512',
  'sha3-256': 'SHA3-256',
  'sha3-512': 'SHA3-512',
  'sha3-73728': 'SHA3-256', // Web Crypto doesn't support SHA-3-73728 directly
  'sha3-1024': 'SHA3-512', // Web Crypto doesn't support SHA-3-1024 directly
}

export const HashGenerator = () => {
  const [input, setInput] = React.useState('')
  const [algorithm, setAlgorithm] = React.useState('sha256')
  const [result, setResult] = React.useState('')
  const [error, setError] = React.useState('')

  const generateHash = async () => {
    if (!input) {
      setResult('')
      setError('')
      return
    }

    try {
      setError('')
      const cryptoAlgorithm = ALGORITHM_MAP[algorithm]
      if (!cryptoAlgorithm) {
        throw new Error(`Algoritmo não suportado: ${algorithm}`)
      }

      // Encode input as UTF-8
      const encoder = new TextEncoder()
      const data = encoder.encode(input)

      // Generate hash using Web Crypto API
      const hashBuffer = await crypto.subtle.digest(cryptoAlgorithm, data)
      const hashArray = new Uint8Array(hashBuffer)
      const hashHex = Array.from(hashArray).map(b => b.toString(16).padStart(2, '0')).join('')

      setResult(hashHex)
    } catch (err) {
      setError('Erro ao gerar hash: ' + (err as Error).message)
      setResult('')
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Gerador de Hashes</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Texto para Hash</label>
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setResult('')
                setError('')
              }}
              className="input font-mono text-base w-full"
              placeholder="Digite o texto aqui..."
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="block text-sm font-medium">Algoritmo:</label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              className="input w-48"
            >
              <option value="md5">MD5</option>
              <option value="sha1">SHA-1</option>
              <option value="sha256">SHA-256</option>
              <option value="sha512">SHA-512</option>
              <option value="sha3-256">SHA-3-256</option>
              <option value="sha3-512">SHA-3-512</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <button
              onClick={generateHash}
              className="btn-primary w-full"
            >
              Gerar Hash
            </button>
            <button
              onClick={() => { setResult(''); setError(''); }}
              className="btn-outline"
            >
              Limpar
            </button>
          </div>
        </div>
        {error && (
          <div className="mt-2 text-red-600 text-sm">
            {error}
          </div>
        )}
        {result && !error && (
          <div className="mt-2 text-green-600">
            <span className="text-sm">Hash ({algorithm.toUpperCase()}):</span>
            <div className="font-mono text-sm break-all mt-1">{result}</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HashGenerator