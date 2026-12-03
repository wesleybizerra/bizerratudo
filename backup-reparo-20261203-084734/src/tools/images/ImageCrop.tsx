import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import {
  Download,
  AlertCircle,
  Image as ImageIcon,
  Crop,
  X,
  RotateCcw
} from 'lucide-react'

type CropBox = {
  x: number
  y: number
  width: number
  height: number
}

type Point = {
  x: number
  y: number
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Math.round(value)))

export const ImageCrop = () => {
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [imageUrl, setImageUrl] = useState('')
  const [cropBox, setCropBox] = useState<CropBox | null>(null)
  const [croppedImage, setCroppedImage] = useState('')
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [fileName, setFileName] = useState('imagem')

  const inputRef = useRef<HTMLInputElement>(null)
  const previewRef = useRef<HTMLImageElement>(null)
  const startRef = useRef<Point | null>(null)
  const loadId = useRef(0)

  const loadFile = async (file?: File) => {
    if (!file) return

    const id = ++loadId.current

    setError('')
    setImage(null)
    setImageUrl('')
    setCropBox(null)
    setCroppedImage('')
    startRef.current = null

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('Selecione uma imagem PNG, JPG ou WebP.')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('A imagem deve possuir no maximo 10 MB.')
      return
    }

    setIsProcessing(true)

    try {
      const url = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = () => resolve(String(reader.result))
        reader.onerror = () => reject(new Error('Falha na leitura do arquivo.'))
        reader.readAsDataURL(file)
      })

      const img = new Image()

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = () => reject(new Error('Imagem invalida ou corrompida.'))
        img.src = url
      })

      if (id !== loadId.current) return

      if (!img.naturalWidth || !img.naturalHeight) {
        throw new Error('Dimensoes invalidas.')
      }

      if (img.naturalWidth * img.naturalHeight > 24000000) {
        throw new Error('Imagem muito grande. Limite de 24 megapixels.')
      }

      setImage(img)
      setImageUrl(url)
      setFileName(file.name.replace(/\.[^.]+$/, ''))

      setCropBox({
        x: 0,
        y: 0,
        width: img.naturalWidth,
        height: img.naturalHeight
      })
    } catch (err) {
      if (id === loadId.current) {
        setError(err instanceof Error ? err.message : 'Erro ao abrir imagem.')
      }
    } finally {
      if (id === loadId.current) setIsProcessing(false)
    }
  }

  const normalize = (box: CropBox): CropBox => {
    if (!image) return box

    const x = clamp(box.x, 0, image.naturalWidth - 1)
    const y = clamp(box.y, 0, image.naturalHeight - 1)

    return {
      x,
      y,
      width: clamp(box.width, 1, image.naturalWidth - x),
      height: clamp(box.height, 1, image.naturalHeight - y)
    }
  }

  const updateCrop = (box: CropBox) => {
    setCropBox(normalize(box))
    setCroppedImage('')
    setError('')
  }

  const getPoint = (clientX: number, clientY: number): Point | null => {
    if (!image || !previewRef.current) return null

    const rect = previewRef.current.getBoundingClientRect()

    if (!rect.width || !rect.height) return null

    return {
      x: clamp(
        (clientX - rect.left) * image.naturalWidth / rect.width,
        0,
        image.naturalWidth
      ),
      y: clamp(
        (clientY - rect.top) * image.naturalHeight / rect.height,
        0,
        image.naturalHeight
      )
    }
  }

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!image || isProcessing || !event.isPrimary || event.button !== 0) return

    const point = getPoint(event.clientX, event.clientY)

    if (!point) return

    event.preventDefault()

    startRef.current = point
    event.currentTarget.setPointerCapture(event.pointerId)

    updateCrop({
      x: point.x,
      y: point.y,
      width: 1,
      height: 1
    })
  }

  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!startRef.current || !event.isPrimary) return

    const point = getPoint(event.clientX, event.clientY)

    if (!point) return

    const start = startRef.current

    updateCrop({
      x: Math.min(start.x, point.x),
      y: Math.min(start.y, point.y),
      width: Math.max(1, Math.abs(point.x - start.x)),
      height: Math.max(1, Math.abs(point.y - start.y))
    })
  }

  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return

    pointerMove(event)
    startRef.current = null

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const cropImage = () => {
    if (!image || !cropBox) return

    setIsProcessing(true)
    setError('')
    setCroppedImage('')

    try {
      const box = normalize(cropBox)

      const canvas = document.createElement('canvas')

      canvas.width = box.width
      canvas.height = box.height

      const ctx = canvas.getContext('2d')

      if (!ctx) {
        throw new Error('Canvas indisponivel neste navegador.')
      }

      ctx.drawImage(
        image,
        box.x,
        box.y,
        box.width,
        box.height,
        0,
        0,
        box.width,
        box.height
      )

      const result = canvas.toDataURL('image/png')

      if (!result.startsWith('data:image/png')) {
        throw new Error('Nao foi possivel gerar a imagem.')
      }

      setCroppedImage(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao recortar imagem.')
    } finally {
      setIsProcessing(false)
    }
  }

  const resetCrop = () => {
    if (!image) return

    updateCrop({
      x: 0,
      y: 0,
      width: image.naturalWidth,
      height: image.naturalHeight
    })
  }

  const clearAll = () => {
    loadId.current++

    setImage(null)
    setImageUrl('')
    setCropBox(null)
    setCroppedImage('')
    setError('')
    setIsProcessing(false)

    startRef.current = null

    if (inputRef.current) inputRef.current.value = ''
  }

  const downloadCropped = () => {
    if (!croppedImage) return

    const link = document.createElement('a')

    link.href = croppedImage
    link.download = `${fileName}-recortada.png`

    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold">
            Recortar Imagem
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Selecione uma regiao da imagem ou informe as
            coordenadas exatas em pixels.
          </p>
        </div>

        <div
          className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center"
          onDragOver={event => event.preventDefault()}
          onDrop={event => {
            event.preventDefault()

            if (!isProcessing) {
              void loadFile(event.dataTransfer.files[0])
            }
          }}
        >
          <input
            ref={inputRef}
            id="image-crop-input"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            disabled={isProcessing}
            onChange={event => {
              const file = event.target.files?.[0]
              event.target.value = ''
              void loadFile(file)
            }}
          />

          <label
            htmlFor="image-crop-input"
            className="cursor-pointer block"
          >
            <ImageIcon
              size={48}
              className="mx-auto text-gray-400 mb-3"
            />

            <p>Clique ou arraste uma imagem aqui</p>

            <p className="text-sm text-gray-500 mt-2">
              PNG, JPG ou WebP - ate 10 MB
            </p>
          </label>
        </div>

        {isProcessing && (
          <p role="status">Processando imagem...</p>
        )}

        {image && imageUrl && cropBox && (
          <>
            <div className="text-sm text-gray-500">
              Imagem original: {image.naturalWidth} x {image.naturalHeight} px
            </div>

            <div className="flex justify-center bg-gray-100 dark:bg-gray-900 rounded-lg p-2">
              <div
                className="relative inline-block cursor-cross select-none"
                style={{ touchAction: 'none' }}
                onPointerDown={pointerDown}
                onPointerMove={pointerMove}
                onPointerUp={pointerUp}
                onPointerCancel={() => {
                  startRef.current = null
                }}
                onLostPointerCapture={() => {
                  startRef.current = null
                }}
              >
                <img
                  ref={previewRef}
                  src={imageUrl}
                  alt="Imagem para recorte"
                  draggable={false}
                  className="block max-w-full max-h-96 w-auto h-auto"
                />

                <div
                  className="absolute border-2 border-red-500 bg-red-500/10 pointer-events-none"
                  style={{
                    left: `${cropBox.x / image.naturalWidth * 100}%`,
                    top: `${cropBox.y / image.naturalHeight * 100}%`,
                    width: `${cropBox.width / image.naturalWidth * 100}%`,
                    height: `${cropBox.height / image.naturalHeight * 100}%`
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {([
                ['x', 'X'],
                ['y', 'Y'],
                ['width', 'Largura'],
                ['height', 'Altura']
              ] as const).map(([key, label]) => (
                <label key={key} className="block">
                  <span className="block text-sm font-medium mb-1">
                    {label} (px)
                  </span>

                  <input
                    type="number"
                    className="input w-full"
                    min={key === 'x' || key === 'y' ? 0 : 1}
                    step={1}
                    value={cropBox[key]}
                    onChange={event => {
                      const value = Number(event.target.value)

                      if (Number.isFinite(value)) {
                        updateCrop({
                          ...cropBox,
                          [key]: value
                        })
                      }
                    }}
                  />
                </label>
              ))}
            </div>

            <p className="text-sm">
              Tamanho do recorte: {cropBox.width} x {cropBox.height} px
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={cropImage}
                disabled={isProcessing}
                className="btn-primary"
              >
                <Crop size={16} className="mr-2" />
                Aplicar Recorte
              </button>

              <button
                type="button"
                onClick={resetCrop}
                className="btn-outline"
              >
                <RotateCcw size={16} className="mr-2" />
                Redefinir Selecao
              </button>

              <button
                type="button"
                onClick={clearAll}
                className="btn-outline"
              >
                <X size={16} className="mr-2" />
                Limpar Tudo
              </button>
            </div>
          </>
        )}

        {error && (
          <div
            role="alert"
            className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-lg flex items-center gap-2"
          >
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {croppedImage && cropBox && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Resultado do Recorte
            </h3>

            <div className="flex justify-center bg-gray-100 dark:bg-gray-900 rounded-lg p-4">
              <img
                src={croppedImage}
                alt="Imagem recortada"
                className="max-w-full max-h-96 rounded"
              />
            </div>

            <p className="text-sm">
              PNG - {cropBox.width} x {cropBox.height} pixels
            </p>

            <button
              type="button"
              onClick={downloadCropped}
              className="btn-primary"
            >
              <Download size={16} className="mr-2" />
              Baixar Recorte
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageCrop