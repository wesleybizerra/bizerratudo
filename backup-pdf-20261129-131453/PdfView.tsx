import React, { useState, useRef, useEffect } from 'react'
import { PDFDocument } from 'pdf-lib'
import { Download, FileText, RotateCcw, AlertCircle, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Image as ImageIcon } from 'lucide-react'

type ViewState = {
  pdfDoc: PDFDocument | null
  currentPage: number
  zoom: number
  totalPages: number
}

export const PdfView = () => {
  const [file, setFile] = useState<File | null>(null)
  const [viewState, setViewState] = useState<ViewState>({
    pdfDoc: null,
    currentPage: 1,
    zoom: 1,
    totalPages: 0
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadPdf = async (pdfFile: File) => {
    try {
      setError('')
      setIsProcessing(true)

      const arrayBuffer = await pdfFile.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)
      const totalPages = pdfDoc.getPageCount()

      setViewState({
        pdfDoc,
        currentPage: 1,
        zoom: 1,
        totalPages
      })
      setFile(pdfFile)

      // Render first page
      await renderPage(pdfDoc, 1, 1)
    } catch (err) {
      setError('Erro ao carregar PDF: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const renderPage = async (pdfDoc: PDFDocument, pageNum: number, zoom: number) => {
    try {
      // pdf-lib doesn't have built-in rendering, so we'll create a simple representation
      // In a real app, you'd use pdf.js for rendering
      const page = pdfDoc.getPage(pageNum - 1)
      const { width, height } = page.getSize()

      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Set canvas size
      canvas.width = width * zoom
      canvas.height = height * zoom

      // Clear canvas
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw page border and info
      ctx.strokeStyle = '#cccccc'
      ctx.lineWidth = 2
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4)

      // Draw page info
      ctx.fillStyle = '#333333'
      ctx.font = `${Math.max(14, 16 * zoom)}px Arial`
      ctx.textAlign = 'center'
      ctx.fillText(
        `Página ${pageNum} de ${pdfDoc.getPageCount()}`,
        canvas.width / 2,
        canvas.height / 2 - 20
      )
      ctx.font = `${Math.max(12, 14 * zoom)}px Arial`
      ctx.fillText(
        `${Math.round(width)} × ${Math.round(height)} pts`,
        canvas.width / 2,
        canvas.height / 2 + 20
      )

      // Note about rendering
      ctx.fillStyle = '#999999'
      ctx.font = `${Math.max(10, 12 * zoom)}px Arial`
      ctx.fillText(
        'Visualização simplificada - use pdf.js para renderização completa',
        canvas.width / 2,
        canvas.height / 2 + 60
      )

      // Convert to data URL for display
      const dataUrl = canvas.toDataURL('image/png')
      setPageImage(dataUrl)
    } catch (err) {
      setError('Erro ao renderizar página: ' + (err as Error).message)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const pdfFile = files[0]
      if (pdfFile.type === 'application/pdf') {
        loadPdf(pdfFile)
      } else {
        setError('Por favor, selecione um arquivo PDF válido')
      }
    }
  }

  const goToPage = async (pageNum: number) => {
    if (pageNum < 1 || pageNum > viewState.totalPages || !viewState.pdfDoc) return
    setViewState(prev => ({ ...prev, currentPage: pageNum }))
    await renderPage(viewState.pdfDoc, pageNum, viewState.zoom)
  }

  const changeZoom = async (newZoom: number) => {
    if (newZoom < 0.5 || newZoom > 5 || !viewState.pdfDoc) return
    setViewState(prev => ({ ...prev, zoom: newZoom }))
    await renderPage(viewState.pdfDoc, viewState.currentPage, newZoom)
  }

  const downloadCurrentPage = async () => {
    if (!viewState.pdfDoc || !file) return

    try {
      setIsProcessing(true)
      setError('')

      const newPdfDoc = await PDFDocument.create()
      const [copiedPage] = await newPdfDoc.copyPages(viewState.pdfDoc, [viewState.currentPage - 1])
      newPdfDoc.addPage(copiedPage)

      const pdfBytes = await newPdfDoc.save()
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = `page-${viewState.currentPage}-${file.name}`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setError('Erro ao baixar página: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadFullPdf = async () => {
    if (!viewState.pdfDoc || !file) return

    try {
      setIsProcessing(true)
      setError('')

      const pdfBytes = await viewState.pdfDoc.save()
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = file.name
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setError('Erro ao baixar PDF: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const clearAll = () => {
    setFile(null)
    setViewState({
      pdfDoc: null,
      currentPage: 1,
      zoom: 1,
      totalPages: 0
    })
    setPageImage(null)
    setError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Auto-render when page or zoom changes
  useEffect(() => {
    if (viewState.pdfDoc && viewState.currentPage > 0) {
      renderPage(viewState.pdfDoc, viewState.currentPage, viewState.zoom)
    }
  }, [viewState.currentPage, viewState.zoom])

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Visualizar PDF</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Visualização de PDF no navegador</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Visualize PDFs diretamente no navegador com controle de zoom e navegação entre páginas.
          <br />
          <span className="text-sm text-yellow-600 dark:text-yellow-400">
            Nota: Esta é uma visualização simplificada. Para renderização completa de PDF, use pdf.js.
          </span>
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Arquivo PDF
            </label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="sr-only"
                id="pdf-view-input"
                disabled={isProcessing}
              />
              <label htmlFor="pdf-view-input" className="cursor-pointer">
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

          {viewState.pdfDoc && (
            <div className="space-y-6">
              {/* Viewer */}
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 flex flex-col items-center">
                <div className="relative w-full max-w-2xl">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-auto border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
                  />
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-center gap-4 mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
                  {/* Navigation */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => goToPage(viewState.currentPage - 1)}
                      disabled={viewState.currentPage <= 1 || isProcessing}
                      className="btn-outline p-2"
                      title="Página anterior"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <span className="px-4 text-sm font-mono">
                      Página {viewState.currentPage} de {viewState.totalPages}
                    </span>
                    <button
                      onClick={() => goToPage(viewState.currentPage + 1)}
                      disabled={viewState.currentPage >= viewState.totalPages || isProcessing}
                      className="btn-outline p-2"
                      title="Próxima página"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-2" />

                  {/* Zoom */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => changeZoom(viewState.zoom - 0.5)}
                      disabled={viewState.zoom <= 0.5 || isProcessing}
                      className="btn-outline p-2"
                      title="Diminuir zoom"
                    >
                      <ZoomOut size={20} />
                    </button>
                    <span className="px-3 text-sm font-mono min-w-[60px] text-center">
                      {Math.round(viewState.zoom * 100)}%
                    </span>
                    <button
                      onClick={() => changeZoom(viewState.zoom + 0.5)}
                      disabled={viewState.zoom >= 5 || isProcessing}
                      className="btn-outline p-2"
                      title="Aumentar zoom"
                    >
                      <ZoomIn size={20} />
                    </button>
                    <input
                      type="range"
                      min={0.5}
                      max={5}
                      step={0.25}
                      value={viewState.zoom}
                      onChange={(e) => changeZoom(Number(e.target.value))}
                      className="w-32"
                      disabled={isProcessing}
                    />
                  </div>

                  <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-2" />

                  {/* Downloads */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={downloadCurrentPage}
                      disabled={isProcessing}
                      className="btn-primary"
                    >
                      <Download className="mr-2" size={16} />
                      Baixar Página Atual
                    </button>
                    <button
                      onClick={downloadFullPdf}
                      disabled={isProcessing}
                      className="btn-outline"
                    >
                      <Download className="mr-2" size={16} />
                      Baixar PDF Completo
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-2">
                <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
                  <X className="mr-2" size={16} />
                  Limpar
                </button>
              </div>
            </div>
          )}

          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>• <strong>Navegação:</strong> Use as setas para navegar entre páginas</li>
              <li>• <strong>Zoom:</strong> Controle de zoom de 50% a 500%</li>
              <li>• <strong>Download:</strong> Baixe a página atual ou o PDF completo</li>
              <li>• <strong>Processamento local:</strong> 100% no navegador, sem envio de dados</li>
            </ul>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Esta ferramenta usa pdf-lib para leitura de PDF. A visualização é uma representação simplificada.
              Para renderização fiel de PDFs complexos, recomenda-se usar visualizadores dedicados como o Adobe Acrobat ou navegadores modernos.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PdfView