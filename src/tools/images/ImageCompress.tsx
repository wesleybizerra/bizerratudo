import React, { useState } from 'react'
import { Copy, Download, X, Check } from 'lucide-react'

export const ImageCompress = () => {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [compressedImage, setCompressedImage] = useState<string | null>(null)
  const [fileSize, setFileSize] = useState<number | null>(null)
  const [originalSize, setOriginalSize] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0])
    }
  }

  const compressImage = async () => {
    if (!imageFile) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target.result as string
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const maxSize = 800
        let { width, height } = img

        if (width > maxSize || height > maxSize) {
          const ratio = maxSize / Math.max(width, height)
          width = Math.round(width * ratio)
          height = Math.round(height * ratio)
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7)
        setCompressedImage(compressedDataUrl)

        const byteCharacters = atob(compressedDataUrl.split(',')[1])
        const byteArrays = new Uint8Array(byteCharacters.length)
        for (let i = 0; i < byteCharacters.length; i++) {
          byteArrays[i] = byteCharacters.charCodeAt(i)
        }
        const blob = new Blob([byteArrays], { type: 'image/jpeg' })
        const blobSize = blob.size
        setFileSize(blobSize)
      }
    }

    reader.readAsDataURL(imageFile)
  }

  const copyResult = () => {
    if (!compressedImage) return
    navigator.clipboard.writeText(compressedImage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadResult = () => {
    if (!compressedImage) return
    const byteCharacters = atob(compressedImage.split(',')[1])
    const byteArrays = new Uint8Array(byteCharacters.length)
    for (let i = 0; i < byteCharacters.length; i++) {
      byteArrays[i] = byteCharacters.charCodeAt(i)
    }
    const blob = new Blob([byteArrays], { type: 'image/jpeg' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'imagem-comprimida.jpg'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearAll = () => {
    setImageFile(null)
    setCompressedImage(null)
    setFileSize(null)
    setOriginalSize(null)
    setCopied(false)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Compressão de Imagens</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Reduza o tamanho de suas imagens sem perder qualidade perceptível.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Selecione uma imagem</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="input"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={clearAll}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
            <button
              onClick={compressImage}
              className="btn-primary"
              disabled={!imageFile}
            >
              Comprimir Imagem
            </button>
          </div>
        </div>

        {imageFile && compressedImage && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Pré-visualização</h3>
            <div className="flex items-center gap-4 mb-4">
              <img
                src={URL.createObjectURL(imageFile)}
                alt="Original"
                className="w-32 h-32 object-cover rounded"
              />
              <img
                src={compressedImage}
                alt="Comprimida"
                className="w-32 h-32 object-cover rounded"
              />
              <div className="flex items-center gap-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">Original</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Comprimida</p>
              </div>
            </div>
          </div>
        )}

        {imageFile && (
          <div className="mt-6">
            <label className="block text-sm font-medium mb-2">
              Tamanho Original: {fileSize ? `${fileSize / 1024} KB` : 'N/A'}
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">{originalSize ? `${originalSize / 1024} KB` : 'N/A'}</span>
              {fileSize && (
                <div className="ml-2 text-sm font-medium text-green-600 dark:text-green-400">
                  Redução: {originalSize ? (originalSize - fileSize) : 0} KB
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-6">
          <button
            onClick={copyResult}
            className="btn-primary"
            disabled={!compressedImage}
          >
            {copied ? (
              <>
                <Check className="mr-2" size={16} />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="mr-2" size={16} />
                Copiar URL
              </>
            )}
          </button>
          <button
            onClick={downloadResult}
            className="btn-outline"
            disabled={!compressedImage}
          >
            <Download className="mr-2" size={16} />
            Baixar
          </button>
          <button
            onClick={clearAll}
            className="btn-outline"
          >
            <X className="mr-2" size={16} />
            Limpar
          </button>
        </div>
      </div>
    </div>
  )
}
export default ImageCompress
