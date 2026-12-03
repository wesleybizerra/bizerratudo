import React, { useState, useRef } from 'react'
import { Download, FileImage, RotateCcw, AlertCircle, X, Image as ImageIcon } from 'lucide-react'

export const ImageMirror = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isVertical, setIsVertical] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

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

  const mirrorImage = async () => {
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

      if (isVertical) {
        // Vertical mirror (top to bottom)
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
        ctx.scale(1, -1)
        ctx.drawImage(image, 0, -canvas.height)
      } else {
        // Horizontal mirror (left to right)
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
        ctx.scale(-1, 1)
        ctx.drawImage(image, -canvas.width, 0)
      }

      const dataUrl = canvas.toDataURL('image/png')
      setResult(dataUrl)
    } catch (err) {
      setError('Erro ao espelhar imagem: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const clearResult = () => {
    setResult(null)
    setIsVertical(false)
  }

  const downloadResult = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = 'image-mirrored.png'
    a.click()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Espelhar Imagem</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Crie um espelho da imagem</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Crie um espelho da imagem (horizontal ou vertical). A imagem será espelhada em relação ao eixo selecionado.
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
                id="image-mirror-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-mirror-input" className="cursor-pointer">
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
              <input
                type="checkbox"
                checked={isVertical}
                onChange={(e) => setIsVertical(e.target.checked)}
                className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm">Espelhar Vertical</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={mirrorImage}
              disabled={!imageUrl || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Espelhando...
                </>
              ) : (
                <>
                  <RotateCcw className="mr-2" size={16} />
                  Espelhar
                </>
              )
            }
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
              alt="Imagem espelhada"
              className="max-w-full max-h-96 rounded"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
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
            >
              <X className="mr-2" size={16} />
              Nova Imagem
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ImageMirror