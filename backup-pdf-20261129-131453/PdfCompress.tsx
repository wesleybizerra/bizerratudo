import React, { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { Download, FileText, RotateCcw, AlertCircle } from 'lucide-react'

export const PdfCompress = () => {
  const [files, setFiles] = useState<File[]>([])
  const [quality, setQuality] = useState(0.7)
  const [compressedFiles, setCompressedFiles] = useState<{name: string, blob: Blob, originalSize: number, compressedSize: number}[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || [])
    const pdfFiles = newFiles.filter(f => f.type === 'application/pdf')
    if (pdfFiles.length !== newFiles.length) {
      setError('Apenas arquivos PDF são permitidos')
    }
    setFiles(pdfFiles)
    setCompressedFiles([])
    setError('')
  }

  const compressPdf = async (file: File, qualityLevel: number): Promise<Blob> => {
    const arrayBuffer = await file.arrayBuffer()
    const pdfDoc = await PDFDocument.load(arrayBuffer)

    // Remove unused objects and optimize
    const compressedBytes = await pdfDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      qualityLevel: qualityLevel,
    })

    return new Blob([new Uint8Array(compressedBytes)], { type: 'application/pdf' })
  }

  const processFiles = async () => {
    if (files.length === 0) return

    setIsProcessing(true)
    setError('')

    try {
      const results = []
      for (const file of files) {
        const compressedBlob = await compressPdf(file, quality)
        const originalSize = file.size
        const compressedSize = compressedBlob.size

        results.push({
          name: file.name.replace('.pdf', '_compressed.pdf'),
          blob: compressedBlob,
          originalSize,
          compressedSize
        })
      }
      setCompressedFiles(results)
    } catch (err) {
      setError('Erro ao comprimir PDF: ' + (err as Error).message)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadFile = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const clearAll = () => {
    setFiles([])
    setCompressedFiles([])
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Comprimir PDF</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Reduza o tamanho do arquivo PDF</span>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Comprima arquivos PDF mantendo a qualidade visual. Ajuste o nível de compressão conforme necessário.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Selecione arquivos PDF {files.length > 0 && `(${files.length} arquivo(s) selecionado(s))`}
            </label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
              <input
                type="file"
                accept="application/pdf"
                multiple
                onChange={handleFileChange}
                className="sr-only"
                id="pdf-compress-input"
                disabled={isProcessing}
              />
              <label htmlFor="pdf-compress-input" className="cursor-pointer">
                <FileText className="mx-auto text-gray-400 mb-2" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  Clique ou arraste arquivos PDF aqui
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  Múltiplos arquivos permitidos
                </p>
              </label>
            </div>
            {error && (
              <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                <AlertCircle size={16} /> {error}
              </p>
            )}
          </div>

          {files.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-2">
                Qualidade da compressão: {Math.round(quality * 100)}%
              </label>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.1}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full"
                disabled={isProcessing}
              />
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 text-right">
                Menor = arquivo menor, Maior = melhor qualidade
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              onClick={processFiles}
              disabled={files.length === 0 || isProcessing}
              className="btn-primary"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="mr-2 animate-spin" size={16} />
                  Comprimindo...
                </>
              ) : (
                'Comprimir PDF(s)'
              )}
            </button>
            <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
              Limpar
            </button>
          </div>
        </div>

        {compressedFiles.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold">Resultados</h3>
            {compressedFiles.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="text-red-500" size={24} />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatSize(item.originalSize)} → {formatSize(item.compressedSize)}
                      ({((1 - item.compressedSize / item.originalSize) * 100).toFixed(1)}% redução)
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => downloadFile(item.blob, item.name)}
                  className="btn-primary btn-sm"
                >
                  <Download className="mr-1" size={16} />
                  Baixar
                </button>
              </div>
            ))}
            <button
              onClick={() => {
                compressedFiles.forEach(item => downloadFile(item.blob, item.name))
              }}
              className="btn-outline w-full"
            >
              <Download className="mr-2" size={16} />
              Baixar Todos
            </button>
          </div>
        )}

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• <strong>Otimização de objetos:</strong> Remove objetos não utilizados e duplicados</li>
            <li>• <strong>Object streams:</strong> Agrupa objetos em streams para melhor compressão</li>
            <li>• <strong>Qualidade ajustável:</strong> Controle o nível de compressão (10%-100%)</li>
            <li>• <strong>Processamento local:</strong> Nenhum arquivo é enviado para servidores externos</li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Nota: A redução real depende do conteúdo do PDF. PDFs com muitas imagens já comprimidas terão menos redução.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PdfCompress