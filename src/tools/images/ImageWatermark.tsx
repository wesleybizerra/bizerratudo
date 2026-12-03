import React, { useState, useRef } from 'react'
import { Download, AlertCircle, Image as ImageIcon, X, RotateCcw } from 'lucide-react'

export const ImageWatermark = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [watermark, setWatermark] = useState('')
  const [opacity, setOpacity] = useState(0.5)
  const [position, setPosition] = useState('bottom-right')
  const [fontSize, setFontSize] = useState(36)
  const [color, setColor] = useState('#ffffff')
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

  const getPositionCoords = (canvasWidth: number, canvasHeight: number) => {
    const margin = 20
    switch (position) {
      case 'bottom-right':
        return { x: canvasWidth - margin, y: canvasHeight - margin, align: 'right' as CanvasTextAlign }
      case 'bottom-left':
        return { x: margin, y: canvasHeight - margin, align: 'left' as CanvasTextAlign }
      case 'bottom-center':
        return { x: canvasWidth / 2, y: canvasHeight - margin, align: 'center' as CanvasTextAlign }
      case 'top-right':
        return { x: canvasWidth - margin, y: margin + fontSize, align: 'right' as CanvasTextAlign }
      case 'top-left':
        return { x: margin, y: margin + fontSize, align: 'left' as CanvasTextAlign }
      case 'top-center':
        return { x: canvasWidth / 2, y: margin + fontSize, align: 'center' as CanvasTextAlign }
      default:
        return { x: canvasWidth / 2, y: canvasHeight / 2, align: 'center' as CanvasTextAlign }
    }
  }

  const addWatermark = async () => {
    if (!image || !imageUrl) return

    setIsProcessing(true)
    setError('')

    try {
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const ctx = canvas.getContext('2d')

      ctx.drawImage(image, 0, 0)

      if (watermark) {
        ctx.font = `${fontSize}px Arial`
        ctx.fillStyle = color
        ctx.globalAlpha = opacity
        ctx.textAlign = getPositionCoords(canvas.width, canvas.height).align

        const { x, y, align } = getPositionCoords(canvas.width, canvas.height)
        ctx.fillText(watermark, x, y)
      }

      const dataUrl = canvas.toDataURL('image/png')
      setResult(dataUrl)
    } catch (err) {
      setError('Erro ao adicionar marca d\'água: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadResult = () => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = 'image-watermarked.png'
    a.click()
  }

  const clearAll = () => {
    setImage(null)
    setImageUrl(null)
    setWatermark('')
    setResult(null)
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Marca d'água em Imagem</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Adicione marca d'água de texto</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Adicione uma marca d'água de texto personalizada à sua imagem com controle de posição, opacidade e estilo.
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
                id="image-watermark-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-watermark-input" className="cursor-pointer">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Texto da marca d'água</label>
              <input
                type="text"
                value={watermark}
                onChange={(e) => setWatermark(e.target.value)}
                className="input"
                placeholder="Ex: © Minha Marca, CONFIDENCIAL, etc."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Opacidade: {Math.round(opacity * 100)}%</label>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.1}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full"
                disabled={isProcessing}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Posição</label>
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="input"
              >
                <option value="bottom-right">Inferior Direita</option>
                <option value="bottom-left">Inferior Esquerda</option>
                <option value="bottom-center">Inferior Centro</option>
                <option value="top-right">Superior Direita</option>
                <option value="top-left">Superior Esquerda</option>
                <option value="top-center">Superior Centro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tamanho da fonte: {fontSize}px</label>
              <input
                type="range"
                min={10}
                max={100}
                step={2}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full"
                disabled={isProcessing}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Cor</label>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="input w-full h-10 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={addWatermark}
              disabled={!imageUrl || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Aplicando...
                </>
              ) : 'Aplicar Marca d\'água'}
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
                alt="Imagem com marca d'água"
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
            <li>• <strong>Texto personalizado:</strong> Digite qualquer texto para a marca d'água</li>
            <li>• <strong>Opacidade ajustável:</strong> De 10% a 100% de transparência</li>
            <li>• <strong>Posições:</strong> 6 posições nos cantos e centros</li>
            <li>• <strong>Estilo:</strong> Tamanho da fonte e cor configuráveis</li>
            <li>• <strong>Processamento local:</strong> 100% no navegador, sem envio de dados</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            A marca d'água é aplicada como texto sobre a imagem. Para marcas d'água complexas (logotipos, imagens), use ferramentas de edição avançadas.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImageWatermark