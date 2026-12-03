import React, { useState, useRef } from 'react'
import { Download, AlertCircle, Image as ImageIcon, X, RotateCcw, Download as DownloadIcon } from 'lucide-react'

export const ImageStickers = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [stickers, setStickers] = useState<string[]>([])
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [packName, setPackName] = useState('Meus Stickers')
  const [packAuthor, setPackAuthor] = useState('Bizerra Tudo')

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

  const createSticker = async () => {
    if (!image || !imageUrl) return

    setIsProcessing(true)
    setError('')

    try {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 512
      const ctx = canvas.getContext('2d')

      const img = new Image()
      img.src = imageUrl
      await new Promise<void>((resolve) => { img.onload = () => resolve() })

      // Make square by cropping center
      const size = Math.min(image.naturalWidth, image.naturalHeight)
      const sx = (image.naturalWidth - size) / 2
      const sy = (image.naturalHeight - size) / 2

      // Clear with transparency
      ctx.clearRect(0, 0, 512, 512)

      // Draw image centered and scaled to 512x512
      ctx.drawImage(img, sx, sy, size, size, 0, 0, 512, 512)

      const dataUrl = canvas.toDataURL('image/png')
      setStickers([dataUrl])
    } catch (err) {
      setError('Erro ao criar figurinha: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadSticker = (dataUrl: string, index: number) => {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `sticker-${index + 1}.png`
    a.click()
  }

  const clearAll = () => {
    setImage(null)
    setImageUrl(null)
    setStickers([])
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Criar Figurinhas WhatsApp</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Transforme imagens em stickers 512x512</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Crie figurinhas para WhatsApp a partir de suas imagens. A imagem será recortada para 512x512px mantendo proporção.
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
                id="image-stickers-input"
                disabled={isProcessing}
              />
              <label htmlFor="image-stickers-input" className="cursor-pointer">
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
            <div className="flex items-center gap-8">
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
                <h4 className="text-sm font-medium mb-2">Figurinha (512x512)</h4>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg w-48 h-48 flex items-center justify-center overflow-hidden">
                  {stickers.length > 0 ? (
                    <img
                      src={stickers[0]}
                      alt="Figurinha"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <p className="text-center">Clique em "Criar Figurinha"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nome do pacote</label>
              <input
                type="text"
                value={packName}
                onChange={(e) => setPackName(e.target.value)}
                className="input"
                placeholder="Ex: Meus Stickers"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Autor</label>
              <input
                type="text"
                value={packAuthor}
                onChange={(e) => setPackAuthor(e.target.value)}
                className="input"
                placeholder="Ex: Meu Nome"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={createSticker}
              disabled={!imageUrl || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Criando...
                </>
              ) : 'Criar Figurinha'}
            </button>
            <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
              <RotateCcw className="mr-2" size={16} />
              Limpar Tudo
            </button>
          </div>
        </div>

        {stickers.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold">Resultado</h3>
            <div className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <img
                src={stickers[0]}
                alt="Figurinha criada"
                className="w-48 h-48 object-cover rounded"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => downloadSticker(stickers[0], 0)}
                className="btn-primary"
              >
                <DownloadIcon className="mr-2" size={16} />
                Baixar Figurinha
              </button>
              <button
                onClick={clearAll}
                className="btn-outline"
              >
                <X className="mr-2" size={16} />
                Nova Imagem
              </button>
            </div>
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Como usar no WhatsApp:</strong> Envie a figurinha para uma conversa, toque nela e selecione "Adicionar aos favoritos" ou use apps de gerenciamento de figurinhas para criar pacotes.
              </p>
            </div>
          </div>
        )}

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Requisitos do WhatsApp</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Dimensões:</strong> Exatamente 512x512 pixels</li>
            <li>• <strong>Formato:</strong> PNG com transparência (WebP também aceito)</li>
            <li>• <strong>Tamanho:</strong> Máximo 100KB por figurinha</li>
            <li>• <strong>Pacote:</strong> Mínimo 3, máximo 30 figurinhas por pacote</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Esta ferramenta cria figurinhas individuais. Para criar pacotes completos, use apps como "Sticker Maker" no celular.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImageStickers