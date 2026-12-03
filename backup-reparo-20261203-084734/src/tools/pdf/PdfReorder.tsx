import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { MoveUp, MoveDown, Delete, Download, X, FileText, RotateCcw, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { handleFilesSelect } from './common-utils';
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

type PageInfo = {
  index: number
  width: number
  height: number
}

export const PdfReorder = () => {
  const [pages, setPages] = useState<PageInfo[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadPdf = async (file: File) => {
    try {
      setError('');
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pageCount = pdfDoc.getPageCount();

      const pages: PageInfo[] = [];
      for (let i = 0; i < pageCount; i++) {
        const page = pdfDoc.getPage(i);
        const { width, height } = page.getSize();
        pages.push({ index: i, width, height });
      }

      setPages(pages);
      setPdfBytes(new Uint8Array(arrayBuffer));
      setOriginalFile(file);
      setSelectedIndex(null);
    } catch (err) {
      setError('Erro ao carregar PDF: ' + (err as Error).message);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'application/pdf') {
        loadPdf(file);
      } else {
        setError('Por favor, selecione um arquivo PDF válido');
      }
    }
  };

  const movePage = (direction: 'up' | 'down') => {
    if (selectedIndex === null) return;

    const newIndex = direction === 'up' ? selectedIndex - 1 : selectedIndex + 1;
    if (newIndex < 0 || newIndex >= pages.length) return;

    const newPages = [...pages];
    const [movedPage] = newPages.splice(selectedIndex, 1);
    newPages.splice(newIndex, 0, movedPage);
    setPages(newPages);
    setSelectedIndex(newIndex);
  };

  const removePage = (index: number) => {
    if (index < 0 || index >= pages.length) return;

    const newPages = pages.filter((_, i) => i !== index);
    setPages(newPages);
    if (selectedIndex !== null && selectedIndex >= newPages.length) {
      setSelectedIndex(newPages.length - 1);
    }
  };

  const downloadResult = async () => {
    if (pages.length === 0 || !pdfBytes || !originalFile) return;

    setIsProcessing(true);
    setError('');

    try {
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const newPdfDoc = await PDFDocument.create();

      for (const pageInfo of pages) {
        const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [pageInfo.index]);
        newPdfDoc.addPage(copiedPage);
      }

      const newPdfBytes = await newPdfDoc.save();
      const blob = new Blob([new Uint8Array(newPdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reordered-${originalFile.name}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Erro ao gerar PDF: ' + (err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const clearAll = () => {
    setPages([]);
    setSelectedIndex(null);
    setPdfBytes(null);
    setOriginalFile(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <ToolPageWrapper
      title="Reorganizar PDF"
      description="Carregue um PDF e reorganize as páginas arrastando ou usando os botões. Você também pode excluir páginas."
      icon={<ImageIcon className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Reorganizar' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={downloadResult}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Reorganizar PDF</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">Reordene as páginas de um PDF</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Carregue um PDF e reorganize as páginas arrastando ou usando os botões. Você também pode excluir páginas.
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
                  id="pdf-reorder-input"
                  disabled={isProcessing}
                />
                <label htmlFor="pdf-reorder-input" className="cursor-pointer">
                  <div className="mx-auto w-16 h-16 text-gray-400 mb-4">
                    <ImageIcon className="w-full h-full" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Clique ou arraste um arquivo PDF aqui</p>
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

              {pages.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Páginas ({pages.length})</h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={downloadResult}
                        disabled={isProcessing}
                        className="btn-primary"
                      >
                        {isProcessing ? (
                          <>
                            <RotateCcw className="mr-2 animate-spin" size={16} />
                            Processando...
                          </>
                        ) : (
                          <>
                            <Download className="mr-2" size={16} />
                            Baixar PDF Reorganizado
                          </>
                        )}
                      </button>
                      <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
                        <X className="mr-2" size={16} />
                        Limpar Tudo
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))' }}>
                    {pages.map((page, index) => (
                      <div
                        key={index}
                        className={`p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 cursor-pointer transition-colors ${
                          selectedIndex === index ? 'ring-2 ring-primary-500 border-primary-500' : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700'
                        }`}
                        onClick={() => setSelectedIndex(index)}
                      >
                        <div className="aspect-square bg-white dark:bg-gray-700 rounded mb-2 flex items-center justify-center">
                          <FileText className="text-gray-400" size={24} />
                        </div>
                        <div className="text-center text-sm font-medium">
                          Página {page.index + 1}
                        </div>
                        <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                          {Math.round(page.width)}x{Math.round(page.height)}
                        </div>
                        {selectedIndex === index && (
                          <div className="flex justify-center gap-1 mt-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                movePage('up');
                              }}
                              disabled={index === 0 || isProcessing}
                              className="btn-sm btn-outline p-1"
                              title="Mover para cima"
                            >
                              <MoveUp size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                movePage('down');
                              }}
                              disabled={index === pages.length - 1 || isProcessing}
                              className="btn-sm btn-outline p-1"
                              title="Mover para baixo"
                            >
                              <MoveDown size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removePage(index);
                              }}
                              disabled={isProcessing}
                              className="btn-sm btn-outline p-1 text-red-600 hover:bg-red-50"
                              title="Excluir página"
                            >
                              <Delete size={14} />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Como funciona</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                <span className="text-xs">1</span>
              </span>
              <span><strong>Reorganização:</strong> Clique em uma página para selecioná-la, depois use as setas para mover</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                <span className="text-xs">2</span>
              </span>
              <span><strong>Exclusão:</strong> Com a página selecionada, clique no ícone de lixeira para remover</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                <span className="text-xs">3</span>
              </span>
              <span><strong>Preservação:</strong> Qualidade original mantida, sem recompressão</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                <span className="text-xs">3</span>
              </span>
              <span><strong>Processamento local:</strong> 100% no navegador, sem envio de dados</span>
            </li>
          </ul>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            A ferramenta usa pdf-lib para reorganizar as páginas do PDF mantendo a qualidade original.
          </p>
        </div>
      </div>
    </ToolPageWrapper>
  );
};

export default PdfReorder;