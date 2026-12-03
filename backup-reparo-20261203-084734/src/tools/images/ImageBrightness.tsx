import React, { useState, useRef } from 'react'
import { Download, AlertCircle, Image as ImageIcon, X, RotateCcw, Sun } from 'lucide-react'

export const ImageBrightness = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [brightness, setBrightness] = useState(0)
  const [contrast, setContrast] = useState(1)
  const [saturation, setSaturation] = useState(1)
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

  const applyAdjustments = async () => {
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

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        // Brightness
        data[i] = data[i] + brightness * 255
        data[i + 1] = data[i + 1] + brightness * 255
        data[i + 2] = data[i + 2] + brightness * 255

        // Contrast
        const factor = (259 * (contrast * 255 + 255)) / (255 * (259 - contrast * 255))
        data[i] = factor * (data[i] - 128) + 128
        data[i + 1] = factor * (data[i + 1] - 128) + 128
        data[i + 2] = factor * (data[i + 2] - 128) + 128

        // Saturation (simple grayscale blend)
        const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
        data[i] = data[i] * saturation + gray * (1 - saturation)
        data[i + 1] = data[i + 1] * saturation + gray * (1 - saturation)
        data[i + 2] = data[i + 2] * saturation + gray * (1 - saturation)

        // Clamp values
        data[i] = Math.max(0, Math.min(255, data[i]))
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1]))
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2]))
      }

      ctx.putImageData(imageData, 0, 0)
      const dataUrl = canvas.toDataURL('image/png')
      setResult(dataUrl)
    } catch (err) {
      setError('Erro ao ajustar brilho/contraste: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const resetAdjustments = () => {
    setBrightness(0)
    setContrast(1)
    setSaturation(1)
    setResult(null)
  }

  const downloadResult = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = 'image-adjusted.png'
    a.click()
  }

  const clearAll = () => {
    setImage(null)
    setImageUrl(null)
    setBrightness(0)
    setContrast(1)
    setSaturation(1)
    setResult(null)
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Ajustar Brilho e Contraste</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Ajuste brilho, contraste e saturação</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Ajuste brilho, contraste e saturação da imagem em tempo real. Visualize o resultado antes de baixar.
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
                id="image-brightness-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-brightness-input" className="cursor-pointer">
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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                  <Sun className="w-4 h-4" />
                  Brilho: {brightness > 0 ? '+' : ''}{brightness.toFixed(1)}
                </label>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.05}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                  Contraste: {contrast.toFixed(2)}x
                </label>
                <input
                  type="range"
                  min={0.1}
                  max={3}
                  step={0.05}
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                  Saturação: {saturation.toFixed(2)}x
                </label>
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={0.05}
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={resetAdjustments}
                  className="btn-outline w-full"
                  disabled={isProcessing}
                >
                  <RotateCcw className="mr-2" size={16} />
                  Resetar
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              onClick={applyAdjustments}
              disabled={!imageUrl || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Aplicando...
                </>
              ) : 'Aplicar Ajustes'}
            </button>
            <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
              <X className="mr-2" size={16} />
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
                alt="Imagem ajustada"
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
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Brilho:</strong> -1 a +1 (escurecer/clara)</li>
            <li>• <strong>Contraste:</strong> 0.1x a 3x (baixo/alto contraste)</li>
            <li>• <strong>Saturação:</strong> 0 a 3x (preto e branco / cores vibrantes)</li>
            <li>• <strong>Pré-visualização:</strong> Ajustes aplicados em tempo real</li>
            <li>• <strong>Processamento local:</strong> 100% no navegador, sem envio de dados</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Os ajustes são aplicados pixel a pixel usando manipulação de canvas HTML5.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImageBrightness