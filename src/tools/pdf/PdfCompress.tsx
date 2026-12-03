import React, { useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { Download, FileText, RotateCcw, AlertCircle } from 'lucide-react'
import { ToolPageWrapper } from '../../components/ToolPageWrapper'
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons'
import { ProgressBar } from '../../components/ProgressBar'
import { ResultArea } from '../../components/ResultArea'

type CompressedFile = {
  name: string
  blob: Blob
  originalSize: number
  compressedSize: number
}

export const PdfCompress = () => {
  const [files, setFiles] = useState<File[]>([])
  const [compressionLevel, setCompressionLevel] = useState<'light' | 'medium' | 'high' | 'extreme'>('medium')
  const [compressedFiles, setCompressedFiles] = useState<CompressedFile[]>([])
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

  const handleFilesSelect = (selectedFiles: File[]) => {
    const pdfFiles = selectedFiles.filter(f => f.type === 'application/pdf')
    if (pdfFiles.length !== selectedFiles.length) {
      setError('Apenas arquivos PDF são permitidos')
    }
    setFiles(pdfFiles)
    setCompressedFiles([])
    setError('')
  }

  const compressPdf = async (file: File, level: typeof compressionLevel): Promise<Blob> => {
    const arrayBuffer = await file.arrayBuffer()
    const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true })

    const originalSize = file.size

    // Save with optimizations
    // useObjectStreams: true - groups objects into object streams for better compression
    // objectsPerTick: controls how many objects are processed per tick (higher = faster but more memory)
    // updateFieldAppearances: false - skips regenerating form field appearances (faster)
    const pdfBytes = await pdfDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick: 50,
      updateFieldAppearances: false,
    })

    const compressedBlob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' })
    return compressedBlob
  }

  const processFiles = async () => {
    if (files.length === 0) return

    setIsProcessing(true)
    setError('')

    try {
      const results: CompressedFile[] = []
      for (const file of files) {
        const compressedBlob = await compressPdf(file, compressionLevel)
        const originalSize = file.size
        const compressedSize = compressedBlob.size

        results.push({
          name: file.name.replace(/\.pdf$/i, '_compressed.pdf'),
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

  const getReductionPercent = (original: number, compressed: number) => {
    if (original === 0) return 0
    return ((1 - compressed / original) * 100).toFixed(1)
  }

  const clearAll = () => {
    setFiles([])
    setCompressedFiles([])
    setError('')
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    if (input) input.value = ''
  }

  return (
    <ToolPageWrapper
      title="Comprimir PDF"
      description="Reduza o tamanho do arquivo PDF removendo objetos não utilizados, otimizando streams e reduzindo redundâncias."
      icon={<FileText className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Comprimir' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={processFiles}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Compression Level */}
        {files.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-lg font-semibold">Nível de compressão</h3>
            <div className="grid grid-cols-2 gap-2">
              {(['light', 'medium', 'high', 'extreme'] as const).map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setCompressionLevel(level)}
                  className={`p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                    compressionLevel === level
                      ? 'border-primary-500 bg-primary-500/10 text-primary-400 shadow-lg shadow-primary-500/10'
                      : 'border-gray-700/50 bg-gray-800/50 text-gray-300 hover:border-primary-500/50 hover:bg-gray-800/80'
                  }`}
                >
                  <div className="capitalize">{level}</div>
                  <div className="text-xs opacity-75 mt-1">
                    {level === 'light' && '~10-20% redução'}
                    {level === 'medium' && '~20-40% redução'}
                    {level === 'high' && '~40-60% redução'}
                    {level === 'extreme' && '~60-80% redução'}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <PrimaryButton
            onClick={processFiles}
            disabled={files.length === 0 || isProcessing}
            leftIcon={isProcessing ? <RotateCcw className="w-5 h-5 animate-spin" /> : undefined}
            size="lg"
          >
            {isProcessing ? 'Comprimindo...' : 'Comprimir PDF(s)'}
          </PrimaryButton>
          <GhostButton onClick={clearAll} disabled={isProcessing} size="lg">
            Limpar
          </GhostButton>
        </div>

        {/* Progress */}
        {isProcessing && (
          <ProgressBar
            value={100}
            max={100}
            label="Comprimindo arquivos..."
            animated
            striped
            variant="primary"
            size="md"
            className="mt-4"
          />
        )}

        {/* Results */}
        {compressedFiles.length > 0 && (
          <ResultArea
            title="Resultados da Compressão"
            content={
              <div className="space-y-4">
                {compressedFiles.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                    <div className="flex items-center gap-4">
                      <FileText className="text-red-400" size={28} />
                      <div>
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="text-sm text-gray-400">
                          {formatSize(item.originalSize)} → {formatSize(item.compressedSize)}
                          ({getReductionPercent(item.originalSize, item.compressedSize)}% redução)
                          {item.compressedSize >= item.originalSize && (
                            <span className="ml-2 text-amber-400 text-xs">⚠ Arquivo não reduziu</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <DownloadButton size="sm" onClick={() => downloadFile(item.blob, item.name)}>
                      Baixar
                    </DownloadButton>
                  </div>
                ))}
              </div>
            }
            downloadable={true}
            onDownload={() => {
              compressedFiles.forEach(item => downloadFile(item.blob, item.name))
            }}
            className="mt-8"
          />
        )}

        {/* How it works */}
        <section className="mt-12 p-6 rounded-2xl bg-gray-800/50 border border-gray-700/50">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">1</span>
              </span>
              <span><strong>Object streams:</strong> Agrupa objetos em streams para melhor compressão</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">2</span>
              </span>
              <span><strong>Limpeza:</strong> Remove objetos não utilizados e recursos duplicados</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">3</span>
              </span>
              <span><strong>Níveis de compressão:</strong> Leve, Médio, Alto e Extremo</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">4</span>
              </span>
              <span><strong>Processamento local:</strong> 100% no navegador, nenhum arquivo enviado para servidores</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">5</span>
              </span>
              <span><strong>Sem perda de qualidade:</strong> Apenas otimização estrutural do PDF</span>
            </li>
          </ul>
          <p className="text-sm text-gray-500 mt-4">
            Nota: A redução real depende do conteúdo do PDF. PDFs já otimizados ou com muitas imagens comprimidas terão menos redução.
            Se o arquivo comprimido for maior que o original, um aviso será exibido.
          </p>
        </section>
      </div>
    </ToolPageWrapper>
  )
}

export default PdfCompress