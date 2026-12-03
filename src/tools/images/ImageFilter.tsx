import React, { useState, useRef } from 'react'
import { Download, AlertCircle, Image as ImageIcon, X, RotateCcw } from 'lucide-react'

type FilterType = 'grayscale' | 'sepia' | 'invert' | 'blur' | 'sharpen' | 'emboss' | 'edge-detect' | 'none'

const filters: { id: FilterType; name: string; kernel?: number[] }[] = [
  { id: 'none', name: 'Sem Filtro' },
  { id: 'grayscale', name: 'Escala de Cinza' },
  { id: 'sepia', name: 'Sépia' },
  { id: 'invert', name: 'Inverter Cores' },
  { id: 'blur', name: 'Desfoque', kernel: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
  { id: 'sharpen', name: 'Nitidez', kernel: [0, -1, 0, -1, 5, -1, 0, -1, 0] },
  { id: 'emboss', name: 'Relevo', kernel: [-2, -1, 0, -1, 1, 1, 0, 1, 2] },
  { id: 'edge-detect', name: 'Detecção de Bordas', kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1] },
]

export const ImageFilter = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('none')
  const [intensity, setIntensity] = useState(1)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const file = files[0]
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        const img = new Image()
        img.onload = () => {
          setImage(img)
          setImageUrl(result)
        }
        img.src = result
      }
      reader.readAsDataURL(file)
    }
  }

  const applyFilter = async () => {
    if (!image || !imageUrl) return

    setIsProcessing(true)
    setError('')

    try {
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const ctx = canvas.getContext('2d')

      const img = new Image()
      img.src = imageUrl
      await new Promise<void>((resolve) => { img.onload = () => resolve() })

      ctx.drawImage(img, 0, 0)

      let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

      switch (selectedFilter) {
        case 'grayscale': {
          const data = imageData.data
          for (let i = 0; i < data.length; i += 4) {
            const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
            data[i] = gray
            data[i + 1] = gray
            data[i + 2] = gray
          }
          break
        }
        case 'sepia': {
          const data = imageData.data
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i]
            const g = data[i + 1]
            const b = data[i + 2]
            data[i] = Math.min(255, 0.393 * r + 0.769 * g + 0.189 * b)
            data[i + 1] = Math.min(255, 0.349 * r + 0.686 * g + 0.168 * b)
            data[i + 2] = Math.min(255, 0.272 * r + 0.534 * g + 0.131 * b)
          }
          break
        }
        case 'invert': {
          const data = imageData.data
          for (let i = 0; i < data.length; i += 4) {
            data[i] = 255 - data[i]
            data[i + 1] = 255 - data[i + 1]
            data[i + 2] = 255 - data[i + 2]
          }
          break
        }
        case 'blur':
        case 'sharpen':
        case 'emboss':
        case 'edge-detect': {
          const filter = filters.find(f => f.id === selectedFilter)
          if (filter?.kernel) {
            const kernel = filter.kernel
            const kWidth = 3
            const kHeight = 3
            const newData = new Uint8ClampedArray(imageData.data.length)

            for (let y = 0; y < canvas.height; y++) {
              for (let x = 0; x < canvas.width; x++) {
                for (let c = 0; c < 3; c++) {
                  let sum = 0
                  for (let ky = 0; ky < kHeight; ky++) {
                    for (let kx = 0; kx < kWidth; kx++) {
                      const px = Math.min(Math.max(x + kx - 1, 0), canvas.width - 1)
                      const py = Math.min(Math.max(y + ky - 1, 0), canvas.height - 1)
                      const idx = (py * canvas.width + px) * 4 + c
                      sum += imageData.data[idx] * kernel[ky * kWidth + kx]
                    }
                  }
                  const idx = (y * canvas.width + x) * 4 + c
                  newData[idx] = Math.min(255, Math.max(0, sum * intensity))
                }
                // Copy alpha
                const idx = (y * canvas.width + x) * 4 + 3
                newData[idx] = imageData.data[idx]
              }
            }
            imageData = new ImageData(newData, canvas.width, canvas.height)
          }
          break
        }
      }

      ctx.putImageData(imageData, 0, 0)
      const dataUrl = canvas.toDataURL('image/png')
      setResult(dataUrl)
    } catch (err) {
      setError('Erro ao aplicar filtro: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadResult = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = 'image-filtered.png'
    a.click()
  }

  const clearAll = () => {
    setImage(null)
    setImageUrl(null)
    setSelectedFilter('none')
    setIntensity(1)
    setResult(null)
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Aplicar Filtros</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Filtros de imagem pré-definidos</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Aplique filtros artísticos e efeitos visuais à sua imagem. Selecione um filtro e ajuste a intensidade.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Selecione uma imagem
            </label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                id="image-filter-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-filter-input" className="cursor-pointer">
                <ImageIcon className="mx-auto text-gray-400 mb-2" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  Clique ou arraste uma imagem aqui
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  PNG, JPG, WebP até 10MB
                </p>
              </label>
            </div>

            {error && (
              <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                <AlertCircle size={16} /> {error}
              </p>
            )}
          </div>

          {imageUrl && (
            <div>
              <label className="block text-sm font-medium mb-2">Selecione o filtro</label>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => {
                      setSelectedFilter(filter.id)
                      applyFilter()
                    }}
                    className={`p-3 rounded-lg text-sm text-center transition-colors ${
                      selectedFilter === filter.id
                        ? 'bg-primary-500 text-white ring-2 ring-primary-500'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                    disabled={isProcessing}
                  >
                    {filter.name}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-4">
                <label className="block text-sm font-medium mb-1 flex-1 flex items-center gap-2">
                  Intensidade: {intensity.toFixed(1)}x
                </label>
                <input
                  type="range"
                  min={0.1}
                  max={2}
                  step={0.1}
                  value={intensity}
                  onChange={(e) => {
                    setIntensity(Number(e.target.value))
                    if (selectedFilter !== 'none') applyFilter()
                  }}
                  className="flex-1"
                  disabled={isProcessing || selectedFilter === 'none'}
                />
                <span className="text-sm text-gray-500 dark:text-gray-500 w-16 text-right">
                  {intensity.toFixed(1)}x
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              onClick={applyFilter}
              disabled={!imageUrl || isProcessing || selectedFilter === 'none'}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Aplicando...
                </>
              ) : 'Aplicar Filtro'}
            </button>
            <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
              <RotateCcw className="mr-2" size={16} />
              Limpar Tudo
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold">Resultado</h3>
            <div className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <img
                src={result}
                alt="Imagem com filtro"
                className="max-w-full max-h-96 rounded"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={downloadResult}
                className="btn-primary"
              >
                <Download className="mr-2" size={16} />
                Baixar Imagem
              </button>
              <button
                onClick={clearAll}
                className="btn-outline"
              >
                <X className="mr-2" size={16} />
                Nova Imagem
              </button>
            </div>
          </div>
        )}

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Filtros disponíveis</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Escala de Cinza:</strong> Converte para tons de cinza</li>
            <li>• <strong>Sépia:</strong> Tons marrons envelhecidos</li>
            <li>• <strong>Inverter Cores:</strong> Inverte todos os canais RGB</li>
            <li>• <strong>Desfoque:</strong> Suaviza a imagem (kernel gaussiano)</li>
            <li>• <strong>Nitidez:</strong> Realça detalhes e bordas</li>
            <li>• <strong>Relevo:</strong> Efeito 3D de relevo</li>
            <li>• <strong>Detecção de Bordas:</strong> Realça contornos da imagem</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Filtros de convolução usam kernels 3x3 para processamento de imagem em tempo real.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImageFilter