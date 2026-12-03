import React, { useState, useRef, useEffect, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { Download, FileText, RotateCcw, AlertCircle, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Minus, Plus, Home, SkipForward, Image as ImageIcon } from 'lucide-react';
import type { RenderParameters } from 'pdfjs-dist/types/src/display/api';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { handleFilesSelect } from './common-utils';
import { PrimaryButton, GhostButton, OutlineButton } from '../../components/PremiumButtons';

// Configure pdf.js worker - using local worker
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

type PageRotation = 0 | 90 | 180 | 270;

export const PdfView = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.5);
  const [rotation, setRotation] = useState<PageRotation>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [pageImage, setPageImage] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);

  const loadPdf = useCallback(async (pdfFile: File) => {
    try {
      setError('');
      setIsProcessing(true);

      const arrayBuffer = await pdfFile.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;

      setPdfDoc(pdf);
      setTotalPages(pdf.numPages);
      setCurrentPage(1);
      setScale(1.5);
      setRotation(0);
      setFile(pdfFile);

      await renderPage(1);
    } catch (err) {
      setError('Erro ao carregar PDF: ' + (err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const renderPage = async (pageNum: number) => {
    if (!pdfDoc || pageNum < 1 || pageNum > totalPages) return;

    // Cancel any existing render task
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
    }

    try {
      const page = await pdfDoc.getPage(pageNum);
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Calculate viewport with rotation and scale
      const viewport = page.getViewport({ scale, rotation });

      // Set canvas dimensions
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      // Clear canvas
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render page
      const renderContext: RenderParameters = {
        canvas: canvasRef.current as HTMLCanvasElement,
        viewport,
        intent: 'display',
        annotationMode: 0, // AnnotationMode.ENABLE
        transform: undefined,
        background: 'white',
      };

      renderTaskRef.current = page.render(renderContext);
      await renderTaskRef.current.promise;

      // Convert to data URL for potential download/save
      const dataUrl = canvas.toDataURL('image/png');
      setPageImage(dataUrl);
    } catch (err) {
      if ((err as Error).name !== 'RenderingCancelledException') {
        setError('Erro ao renderizar página: ' + (err as Error).message);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const pdfFile = files[0];
      if (pdfFile.type === 'application/pdf') {
        loadPdf(pdfFile);
      } else {
        setError('Por favor, selecione um arquivo PDF válido');
      }
    }
  };

  const goToPage = async (pageNum: number) => {
    if (pageNum < 1 || pageNum > totalPages || !pdfDoc || isProcessing) return;
    setCurrentPage(pageNum);
    await renderPage(pageNum);
  };

  const changeScale = async (newScale: number) => {
    if (newScale < 0.5 || newScale > 5 || !pdfDoc || isProcessing) return;
    setScale(newScale);
    await renderPage(currentPage);
  };

  const changeRotation = async (delta: number) => {
    if (!pdfDoc || isProcessing) return;
    const newRotation = ((rotation + delta + 360) % 360) as PageRotation;
    setRotation(newRotation);
    await renderPage(currentPage);
  };

  const downloadCurrentPage = async () => {
    if (!canvasRef.current || !file) return;

    try {
      setIsProcessing(true);
      setError('');

      const canvas = canvasRef.current;
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
        }, 'image/png');
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `page-${currentPage}-${file.name.replace(/\.pdf$/i, '')}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Erro ao baixar página: ' + (err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFullPdf = async () => {
    if (!file) return;

    try {
      setIsProcessing(true);
      setError('');

      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Erro ao baixar PDF: ' + (err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearAll = () => {
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
    }
    setFile(null);
    setPdfDoc(null);
    setCurrentPage(1);
    setTotalPages(0);
    setScale(1.5);
    setRotation(0);
    setPageImage(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Auto-render when page, scale, or rotation changes
  useEffect(() => {
    if (pdfDoc && currentPage > 0) {
      renderPage(currentPage);
    }
  }, [currentPage, scale, rotation, pdfDoc]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
      }
    };
  }, []);

  const scalePercent = Math.round(scale * 100);

  return (
    <ToolPageWrapper
      title="Visualizar PDF"
      description="Visualize PDFs diretamente no navegador com renderização real via pdf.js. Controle de zoom, rotação e navegação entre páginas."
      icon={<ImageIcon className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Visualizar' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={() => {}}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Files */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Visualizar PDF</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">Visualização de PDF com pdf.js</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Visualize PDFs diretamente no navegador com renderização real via pdf.js.
            Controle de zoom, rotação e navegação entre páginas.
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
                  <div className="mx-auto w-16 h-16 text-gray-400 mb-4">
                    <ImageIcon className="w-full h-full" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Clique ou arraste um arquivo PDF aqui
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                    PDF até 100MB
                  </p>
                </label>
              </div>

              {error && (
                <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                  <AlertCircle size={16} /> {error}
                </p>
              )}
            </div>

            {pdfDoc && (
              <div className="space-y-6">
                {/* Viewer */}
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 flex flex-col items-center">
                  <div className="relative w-full max-w-3xl">
                    <canvas
                      ref={canvasRef}
                      className="w-full h-auto border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 shadow-lg"
                    />
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center justify-center gap-4 mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
                    {/* Navigation */}
                    <div className="flex items-center gap-1">
                      <OutlineButton
                        size="sm"
                        onClick={() => goToPage(1)}
                        disabled={currentPage <= 1 || isProcessing}
                        title="Primeira página"
                      >
                        <Home size={20} />
                      </OutlineButton>
                      <OutlineButton
                        size="sm"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage <= 1 || isProcessing}
                        title="Página anterior"
                      >
                        <ChevronLeft size={20} />
                      </OutlineButton>
                      <span className="px-4 text-sm font-mono min-w-[120px] text-center">
                        Página {currentPage} de {totalPages}
                      </span>
                      <OutlineButton
                        size="sm"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage >= totalPages || isProcessing}
                        title="Próxima página"
                      >
                        <ChevronRight size={20} />
                      </OutlineButton>
                      <OutlineButton
                        size="sm"
                        onClick={() => goToPage(totalPages)}
                        disabled={currentPage >= totalPages || isProcessing}
                        title="Última página"
                      >
                        <SkipForward size={20} />
                      </OutlineButton>
                    </div>

                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-2" />

                    {/* Rotation */}
                    <div className="flex items-center gap-2">
                      <OutlineButton
                        size="sm"
                        onClick={() => changeRotation(-90)}
                        disabled={isProcessing}
                        title="Rotacionar anti-horário"
                      >
                        <RotateCcw size={20} />
                      </OutlineButton>
                      <span className="px-3 text-sm font-mono min-w-[60px] text-center">
                        {rotation}°
                      </span>
                      <OutlineButton
                        size="sm"
                        onClick={() => changeRotation(90)}
                        disabled={isProcessing}
                        title="Rotacionar horário"
                      >
                        <RotateCw size={20} />
                      </OutlineButton>
                    </div>

                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-2" />

                    {/* Zoom */}
                    <div className="flex items-center gap-2">
                      <OutlineButton
                        size="sm"
                        onClick={() => changeScale(Math.max(0.5, scale - 0.25))}
                        disabled={scale <= 0.5 || isProcessing}
                        title="Diminuir zoom"
                      >
                        <ZoomOut size={20} />
                      </OutlineButton>
                      <OutlineButton
                        size="sm"
                        onClick={() => changeScale(1)}
                        disabled={scale === 1 || isProcessing}
                        title="Zoom 100%"
                      >
                        100%
                      </OutlineButton>
                      <OutlineButton
                        size="sm"
                        onClick={() => changeScale(Math.min(5, scale + 0.25))}
                        disabled={scale >= 5 || isProcessing}
                        title="Aumentar zoom"
                      >
                        <ZoomIn size={20} />
                      </OutlineButton>
                      <span className="px-3 text-sm font-mono min-w-[60px] text-center">
                        {scalePercent}%
                      </span>
                      <input
                        type="range"
                        min={0.5}
                        max={5}
                        step={0.25}
                        value={scale}
                        onChange={(e) => changeScale(Number(e.target.value))}
                        className="w-32"
                        disabled={isProcessing}
                      />
                    </div>

                    <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-2" />

                    {/* Downloads */}
                    <div className="flex items-center gap-2">
                      <PrimaryButton
                        size="sm"
                        onClick={downloadCurrentPage}
                        disabled={isProcessing}
                      >
                        <Download className="mr-2" size={16} />
                        Baixar Página (PNG)
                      </PrimaryButton>
                      <OutlineButton
                        size="sm"
                        onClick={downloadFullPdf}
                        disabled={isProcessing}
                      >
                        <Download className="mr-2" size={16} />
                        Baixar PDF Original
                      </OutlineButton>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="card p-6 mt-6">
              <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">1</span>
                  </span>
                  <span><strong>Renderização real:</strong> Usa pdf.js (pdfjs-dist) para renderização fiel de PDFs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">2</span>
                  </span>
                  <span><strong>Navegação:</strong> Primeira/Anterior/Próxima/Última página</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">3</span>
                  </span>
                  <span><strong>Rotação:</strong> Rotação em incrementos de 90°</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">4</span>
                  </span>
                  <span><strong>Zoom:</strong> Controle de zoom de 50% a 500%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">5</span>
                  </span>
                  <span><strong>Download:</strong> Baixe a página atual como PNG ou o PDF original</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">6</span>
                  </span>
                  <span><strong>Worker local:</strong> Usa worker pdf.js local para performance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                    <span className="text-xs">7</span>
                  </span>
                  <span><strong>Processamento local:</strong> 100% no navegador, sem envio de dados</span>
                </li>
              </ul>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
                Esta ferramenta usa pdfjs-dist para renderização completa e fiel de PDFs, incluindo texto, imagens, formulários e gráficos vetoriais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ToolPageWrapper>
  )
}

export default PdfView;