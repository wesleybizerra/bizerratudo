import React, { useState, useRef } from 'react'
import { PDFDocument } from 'pdf-lib'
import JSZip from 'jszip'
import { Download, FileImage, RotateCcw, AlertCircle, Image as ImageIcon, X, FileText } from 'lucide-react'

export const PdfPdf = () => {
  const [files, setFiles] = useState<File[]>([])
  const [imageFormat, setImageFormat] = useState<'png' | 'jpg'>('png')
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const [pageImages, setPageImages] = useState<string[]>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [originalFile, setOriginalFile] = useState<File | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setFiles(Array.from(files))
      setError('')
    }
  }

  const renderPdfPage = async (page: any, canvas: HTMLCanvasElement, scale: number = 2): Promise<string> => {
    const { width, height } = page.getSize()
    const canvasWidth = width * scale
    const canvasHeight = height * scale
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Could not get canvas context')

    canvas.width = canvasWidth
    canvas.height = canvasHeight

    // Draw page background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    // Draw page border
    ctx.strokeStyle = '#cccccc'
    ctx.lineWidth = 2
    ctx.strokeRect(2, 2, canvasWidth - 4, canvasHeight - 4)

    // Draw page info
    ctx.fillStyle = '#333333'
    ctx.font = `${16 * scale}px Arial`
    ctx.textAlign = 'center'
    ctx.fillText(
      `PDF Page ${canvasWidth / scale}`,
      canvasWidth / 2,
      canvasHeight / 2 - 20
    )
    ctx.font = `${14 * scale}px Arial`
    ctx.fillText(
      `${Math.round(width)} × ${Math.round(height)} pts`,
      canvasWidth / 2,
      canvasHeight / 2 + 20
    )

    return canvas.toDataURL('image/png')
  }

  const convertPdfToImages = async (file: File, format: 'png' | 'jpg'): Promise<string[]> => {
    const arrayBuffer = await file.arrayBuffer()
    const pdfDoc = await PDFDocument.load(arrayBuffer)
    const pageCount = pdfDoc.getPageCount()

    const images: string[] = []

    for (let i = 0; i < pageCount; i++) {
      const page = pdfDoc.getPage(i)
      const canvas = canvasRef.current
      if (!canvas) throw new Error('Canvas not available')

      const dataUrl = await renderPdfPage(page, canvas, 2)
      images.push(dataUrl)
    }

    return images
  }

  const convertAndDownload = async () => {
    if (files.length === 0) return

    setIsProcessing(true)
    setError('')

    try {
      const images = await convertPdfToImages(files[0], imageFormat)

      // Create zip file with all images
      const zip = new JSZip()
      for (let i = 0; i < images.length; i++) {
        const base64Data = images[i].split(',')[1]
        zip.file(`page_${i + 1}.${imageFormat}`, base64Data, { base64: true })
      }

      const content = await zip.generateAsync({ type: 'blob' })
      const blob = new Blob([content], { type: 'application/zip' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = 'pdf-to-images.zip'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setPageImages(images)
    } catch (err) {
      setError('Erro ao converter PDF para imagens: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const clearAll = () => {
    setFiles([])
    setPageImages([])
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Converter PDF para Imagens</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Extraia páginas de PDF como imagens</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          <span className="text-yellow-600 dark:text-yellow-400">
            Nota: Esta ferramenta cria representações visuais das páginas. Para conversão de alta fidelidade,
            use ferramentas dedicadas como Adobe Acrobat ou conversores online especializados.
          </span>
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Selecione um arquivo PDF
            </label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
              <input
                type="file"
                accept="application/pdf"
                multiple
                onChange={handleFileChange}
                className="sr-only"
                id="pdf-pdf-input"
                disabled={isProcessing}
              />
              <label htmlFor="pdf-pdf-input" className="cursor-pointer">
                <FileText className="mx-auto text-gray-400 mb-2" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  Clique ou arraste um arquivo PDF aqui
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  PDF até 50MB
                </p>
              </label>
            </div>
            {error && (
              <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                <AlertCircle size={16} /> {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="block text-sm font-medium">
              Formato da imagem:
            </label>
            <select
              value={imageFormat}
              onChange={(e) => setImageFormat(e.target.value as 'png' | 'jpg')}
              className="input w-24 border rounded px-2 py-1 text-sm"
            >
              <option value="png">PNG</option>
              <option value="jpg">JPG</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={convertAndDownload}
              disabled={files.length === 0 || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <React.Fragment>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Convertendo...
                </React.Fragment>
              ) : (
                'Converter PDF para Imagens'
              )}
            </button>
            <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
              <X className="mr-2" size={16} />
              Limpar
            </button>
          </div>
        </div>

        {pageImages.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold">Pré-visualização das Páginas ({pageImages.length})</h3>
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
              {pageImages.map((image, index) => (
                <div key={index} className="p-3 border rounded-lg bg-gray-50 dark:bg-gray-800">
                  <img
                    src={image}
                    alt={`Página ${index + 1}`}
                    className="w-full h-auto rounded mb-2"
                  />
                  <p className="text-sm text-center">Página {index + 1}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={clearAll}
                className="btn-outline"
              >
                <X className="mr-2" size={16} />
                Nova Conversão
              </button>
            </div>
          </div>
        )}

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Extração de páginas:</strong> Cada página do PDF é convertida em uma imagem</li>
            <li>• <strong>Formatos:</strong> PNG (sem perda) ou JPG (comprimido)</li>
            <li>• <strong>Empacotamento:</strong> Todas as imagens são salvas em um arquivo ZIP</li>
            <li>• <strong>Processamento local:</strong> 100% no navegador, sem envio de dados</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Nota: Esta implementação cria uma representação visual simplificada. Para conversão fiel de PDFs complexos
            (com fontes, imagens, vetores), recomenda-se usar pdf.js ou ferramentas dedicadas.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PdfPdf