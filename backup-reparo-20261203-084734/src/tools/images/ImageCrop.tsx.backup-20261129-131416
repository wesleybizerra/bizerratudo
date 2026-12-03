import React, { useState, useRef, useEffect } from 'react'
import { Download, AlertCircle, Image as ImageIcon, Crop, X, RotateCcw } from 'lucide-react'

export const ImageCrop = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [cropBox, setCropBox] = useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [croppedImage, setCroppedImage] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const cropContainerRef = useRef<HTMLDivElement>(null)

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

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!image || !cropContainerRef.current) return

    const rect = cropContainerRef.current.getBoundingClientRect()
    const startX = e.clientX - rect.left
    const startY = e.clientY - rect.top

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const currentX = moveEvent.clientX - rect.left
      const currentY = moveEvent.clientY - rect.top

      const x = Math.min(startX, currentX)
      const y = Math.min(startY, currentY)
      const width = Math.abs(currentX - startX)
      const height = Math.abs(currentY - startY)

      setCropBox({ x, y, width, height })
      setCroppedImage(null)
    }

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  const cropImage = async () => {
    if (!image || !cropBox || !imageUrl) return

    setIsProcessing(true)
    setError('')

    try {
      const canvas = document.createElement('canvas')
      canvas.width = cropBox.width
      canvas.height = cropBox.height
      const ctx = canvas.getContext('2d')

      const img = new Image()
      img.src = imageUrl
      await new Promise((resolve) => { img.onload = resolve })

      // Calculate crop coordinates relative to the image
      const rect = cropContainerRef.current?.getBoundingClientRect()
      if (!rect) return

      const scaleX = image.naturalWidth / rect.width
      const scaleY = image.naturalHeight / rect.height

      const cropX = cropBox.x * scaleX
      const cropY = cropBox.y * scaleY
      const cropWidth = cropBox.width * scaleX
      const cropHeight = cropBox.height * scaleY

      canvas.width = cropWidth
      canvas.height = cropHeight
      ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight)
      const dataUrl = canvas.toDataURL('image/png')

      setCroppedImage(dataUrl)
    } catch (err) {
      setError('Erro ao recortar imagem: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const clearCrop = () => {
    setCropBox(null)
    setCroppedImage(null)
  }

  const clearAll = () => {
    setImage(null)
    setImageUrl(null)
    setCropBox(null)
    setCroppedImage(null)
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  const downloadCropped = () => {
    if (!croppedImage) return
    const a = document.createElement('a')
    a.href = croppedImage
    a.download = 'cropped-image.png'
    a.click()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Recortar Imagem</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Selecione uma região da imagem</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Selecione uma área da imagem para recortar. Arraste para definir a área de corte.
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
                id="image-crop-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-crop-input" className="cursor-pointer">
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
            <div className="relative">
              <div
                ref={cropContainerRef}
                onMouseDown={handleMouseDown}
                className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 min-h-64 min-w-64 cursor-cross"
              >
                <img
                  src={imageUrl}
                  alt="Imagem para recorte"
                  className="absolute inset-0 w-full h-full object-contain"
                />

            {cropBox && (
              <div
                className="absolute border-2 border-red-500 dark:border-red-400 bg-red-500/10 dark:bg-red-400/10"
                style={{
                  left: cropBox.x + 'px',
                  top: cropBox.y + 'px',
                  width: cropBox.width + 'px',
                  height: cropBox.height + 'px'
                }}
              />
            )}

            {cropBox && (
              <div className="absolute text-xs text-red-500 bg-red-500/90 px-1 py-0.5 rounded"
                style={{
                  left: cropBox.x + 'px',
                  top: cropBox.y - 20 + 'px'
                }}>
                {Math.round(cropBox.width)} × {Math.round(cropBox.height)}
              </div>
            )}
          </div>

          {cropBox && (
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">X</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={cropBox?.x || 0}
                  onChange={(e) => setCropBox({ ...cropBox!, x: Number(e.target.value) })}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Y</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={cropBox?.y || 0}
                  onChange={(e) => setCropBox({ ...cropBox!, y: Number(e.target.value) })}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Largura</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={cropBox?.width || 1}
                  onChange={(e) => setCropBox({ ...cropBox!, width: Number(e.target.value) })}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Altura</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={cropBox?.height || 1}
                  onChange={(e) => setCropBox({ ...cropBox!, height: Number(e.target.value) })}
                  className="input w-full"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              onClick={cropImage}
              disabled={!cropBox || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Recortando...
                </>
              ) : (
                <>
                  <Crop className="mr-2" size={16} />
                  Aplicar Recorte
                </>
              )}
            </button>
            <button
              onClick={clearCrop}
              disabled={!cropBox || isProcessing}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar Seleção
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

        {error && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded flex items-center gap-2">
            <AlertCircle size={16} />
            <span className="text-sm text-red-600 dark:text-red-400">{error}</span>
          </div>
        )}

        {croppedImage && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold">Resultado</h3>
            <div className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <img
                src={croppedImage}
                alt="Imagem recortada"
                className="max-w-full max-h-96 rounded"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={downloadCropped}
                className="btn-primary"
              >
                <Download className="mr-2" size={16} />
                Baixar Recorte
              </button>
              <button
                onClick={clearCrop}
                className="btn-outline"
              >
                <X className="mr-2" size={16} />
                Novo Recorte
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageCrop