import React, { useState, useRef } from 'react'
import { Download, AlertCircle, Image as ImageIcon, Scan, X, RotateCcw } from 'lucide-react'

export const ImageBg = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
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

  const removeBackground = async () => {
    if (!image || !imageUrl) return

    setIsProcessing(true)
    setError('')

    try {
      // Simple background removal using canvas
      // This is a basic implementation - real background removal would need ML
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight

      // Draw original image
      ctx.drawImage(image, 0, 0)

      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      // Simple threshold-based background removal
      // This assumes light/white background - in reality you'd use a proper ML model
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        const brightness = (r + g + b) / 3

        // If pixel is very light (likely background), make it transparent
        if (brightness > 240) {
          data[i + 3] = 0 // Alpha = 0
        }
      }

      // Put modified data back
      ctx.putImageData(imageData, 0, 0)

      const dataUrl = canvas.toDataURL('image/png')
      setResult(dataUrl)
    } catch (err) {
      setError('Erro ao remover fundo: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const clearAll = () => {
    setImage(null)
    setImageUrl(null)
    setResult(null)
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  const downloadResult = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = 'image-no-bg.png'
    a.click()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Remover Fundo da Imagem</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Remova o fundo de imagens automaticamente</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Remova o fundo de imagens com base na luminosidade dos pixels. Funciona melhor com fundos claros/brancos.
          <br />
          <strong className="text-amber-600 dark:text-amber-400">
            Nota: Esta é uma implementação básica. Para remoção profissional, use ferramentas com IA.
          </strong>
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
                id="image-bg-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-bg-input" className="cursor-pointer">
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
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <h4 className="text-sm font-medium mb-2">Original</h4>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg max-w-xs">
                  <img
                    src={imageUrl}
                    alt="Original"
                    className="max-w-full h-auto rounded"
                  />
                </div>
              </div>

              <div className="text-center">
                <h4 className="text-sm font-medium mb-2">Sem Fundo</h4>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg max-w-xs">
                  {result ? (
                    <img
                      src={result}
                      alt="Sem fundo"
                      className="max-w-full h-auto rounded"
                    />
                  ) : (
                    <div className="h-48 flex items-center justify-center text-gray-400">
                      <p>Clique em "Remover Fundo" para processar</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              onClick={removeBackground}
              disabled={!imageUrl || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <Scan className="mr-2 animate-spin" size={16} />
                  Processando...
                </>
              ) : (
                <>
                  <Scan className="mr-2" size={16} />
                  Remover Fundo
                </>
              )}
            </button>
            <button
              onClick={clearAll}
              disabled={isProcessing}
              className="btn-outline"
            >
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
                alt="Imagem sem fundo"
                className="max-w-full max-h-96 rounded"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={downloadResult}
                className="btn-primary"
              >
                <Download className="mr-2" size={16} />
                Baixar PNG (Transparente)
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
            <li>• <strong>Limiar de luminosidade:</strong> Pixels muito claros (brancos/claros) tornam-se transparentes</li>
            <li>• <strong>Melhor para:</strong> Imagens com fundo branco ou muito claro</li>
            <li>• <strong>Limitação:</strong> Não usa IA - pode não funcionar bem com fundos complexos</li>
            <li>• <strong>Saída:</strong> PNG com canal alpha (transparência)</li>
            <li>• <strong>Processamento local:</strong> 100% no navegador, sem envio de dados</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Para remoção de fundo profissional com IA, considere ferramentas como Remove.bg, Adobe Express, ou Photopea.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImageBg