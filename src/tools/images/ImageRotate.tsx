import React, { useState, useRef } from 'react'
import { Download, FileImage, RotateCcw, AlertCircle, X, Image as ImageIcon } from 'lucide-react'

export const ImageRotate = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [angle, setAngle] = useState(0)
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

  const rotateImage = async () => {
    if (!image || !imageUrl) return

    setIsProcessing(true)
    setError('')

    try {
      const canvas = document.createElement('canvas')
      const angleRad = (angle * Math.PI) / 180
      const sinA = Math.sin(angleRad)
      const cosA = Math.cos(angleRad)

      // Create new canvas with rotated dimensions
      const newWidth = Math.abs(image.naturalWidth * sinA) + Math.abs(image.naturalHeight * cosA)
      const newHeight = Math.abs(image.naturalWidth * cosA) + Math.abs(image.naturalHeight * sinA)
      canvas.width = newWidth
      canvas.height = newHeight
      const ctx = canvas.getContext('2d')

      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.rotate(angleRad)
      ctx.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2)
      const dataUrl = canvas.toDataURL('image/png')

      setResult(dataUrl)
    } catch (err) {
      setError('Erro ao girar imagem: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const clearResult = () => {
    setResult(null)
    setAngle(0)
  }

  const downloadResult = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = 'image-rotated.png'
    a.click()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Girar Imagem</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Gire imagens em qualquer ângulo</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Gire imagens em qualquer ângulo usando o controle abaixo. A rotação é aplicada ao redor do centro da imagem.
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
                id="image-rotate-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-rotate-input" className="cursor-pointer">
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

            <div className="flex items-center gap-2 mt-4">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Ângulo de rotação:
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={-360}
                  max={360}
                  step={15}
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="input w-24"
                />
                <span className="ml-2 text-sm">{angle}°</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={rotateImage}
              disabled={!imageUrl || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Rotacionando...
                </>
              ) : 'Girar Imagem'}
            </button>
            <button onClick={clearResult} className="btn-outline" disabled={!result}>
              <X className="mr-2" size={16} />
              Limpar
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Resultado</h3>
          <div className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <img
              src={result}
              alt="Imagem girada"
              className="max-w-full max-h-96 rounded"
            />
          </div>
          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={downloadResult}
              className="btn-primary"
            >
              <Download className="mr-2" size={16} />
              Baixar Imagem
            </button>
            <button
              onClick={clearResult}
              className="btn-outline"
              disabled={!result}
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
          <li>• <strong>Rotação arbitrária:</strong> -360° a 360°</li>
          <li>• <strong>Precisão:</strong> Rotação em graus inteiros</li>
          <li>• <strong>Resultado:</strong> Imagem com dimensões ajustadas para manter o conteúdo visível</li>
          <li>• <strong>Processamento local:</strong> 100% no navegador, sem envio de dados</li>
        </ul>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
          Nota: Para rotações complexas ou múltiplas rotações, use ferramentas com suporte a matrizes de rotação.
        </p>
      </div>
    </div>
  )
}

export default ImageRotate