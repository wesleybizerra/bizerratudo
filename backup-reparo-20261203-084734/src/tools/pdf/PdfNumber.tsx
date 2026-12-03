import React, { useState } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { Download, FileText, RotateCcw, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { handleFilesSelect } from './common-utils';
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

type NumberedFile = {
  name: string
  blob: Blob
}

export const PdfNumber = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [position, setPosition] = useState<'bottom-center' | 'bottom-right' | 'bottom-left' | 'top-center' | 'top-right' | 'top-left'>('bottom-center');
  const [format, setFormat] = useState('Página {page} de {total}');
  const [fontSize, setFontSize] = useState(12);
  const [margin, setMargin] = useState(30);
  const [color, setColor] = useState('#000000');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [numberedFiles, setNumberedFiles] = useState<NumberedFile[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const pdfFiles = newFiles.filter(f => f.type === 'application/pdf');
    if (pdfFiles.length !== newFiles.length) {
      setError('Apenas arquivos PDF são permitidos');
    }
    setFiles(pdfFiles);
    setError('');
  };

  const getPositionCoords = (pageWidth: number, pageHeight: number, textWidth: number, alignment: 'left' | 'center' | 'right') => {
    let x: number;
    const y = position.includes('top') ? pageHeight - margin : margin;

    switch (alignment) {
      case 'left':
        x = margin;
        break;
      case 'center':
        x = pageWidth / 2;
        break;
      case 'right':
        x = pageWidth - margin;
        break;
    }

    // Adjust for text alignment
    if (alignment === 'center') {
      x = x - textWidth / 2;
    } else if (alignment === 'right') {
      x = x - textWidth;
    }
    // For left, x stays at margin

    return { x, y };
  };

  const getAlignment = (): 'left' | 'center' | 'right' => {
    if (position.includes('left')) return 'left';
    if (position.includes('right')) return 'right';
    return 'center';
  };

  const addPageNumbers = async (file: File): Promise<Blob> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const pages = pdfDoc.getPages();
    const totalPages = pages.length;
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const alignment = getAlignment();

    for (let i = 0; i < totalPages; i++) {
      const page = pages[i];
      const { width, height } = page.getSize();

      const pageNumberText = format
        .replace('{page}', (i + 1).toString())
        .replace('{total}', totalPages.toString());

      // Calculate text width for proper alignment
      const textWidth = font.widthOfTextAtSize(pageNumberText, fontSize);

      const { x, y } = getPositionCoords(width, height, textWidth, alignment);

      page.drawText(pageNumberText, {
        x,
        y,
        size: fontSize,
        font,
        color: rgb(
          parseInt(color.slice(1, 3), 16) / 255,
          parseInt(color.slice(3, 5), 16) / 255,
          parseInt(color.slice(5, 7), 16) / 255
        ),
        opacity: 1,
      });
    }

    const pdfBytes = await pdfDoc.save();
    return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
  };

  const processFiles = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setError('');

    try {
      const results: NumberedFile[] = [];
      for (const file of files) {
        const numberedBlob = await addPageNumbers(file);
        results.push({
          name: file.name.replace(/\.pdf$/i, '_numbered.pdf'),
          blob: numberedBlob
        });
      }
      setNumberedFiles(results);
    } catch (err) {
      setError('Erro ao numerar páginas: ' + (err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setFiles([]);
    setNumberedFiles([]);
    setError('');
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (input) input.value = '';
  };

  return (
    <ToolPageWrapper
      title="Numerar Páginas PDF"
      description="Adicione numeração automática de páginas aos seus arquivos PDF com opções de posição, formato e estilo."
      icon={<FileText className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Numerar' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={processFiles}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Files */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Numerar Páginas PDF</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">Adicione numeração de páginas</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Adicione numeração automática de páginas aos seus arquivos PDF com opções de posição, formato e estilo.
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Selecione arquivos PDF {files.length > 0 && `(${files.length} arquivo(s))`}
              </label>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <input
                  type="file"
                  accept="application/pdf"
                  multiple
                  onChange={handleFileChange}
                  className="sr-only"
                  id="pdf-number-input"
                  disabled={isProcessing}
                />
                <label htmlFor="pdf-number-input" className="cursor-pointer">
                  <div className="mx-auto w-16 h-16 text-gray-400 mb-4">
                    <ImageIcon className="w-full h-full" />
                  </div>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Posição</label>
                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value as typeof position)}
                  className="input"
                >
                  <option value="bottom-center">Inferior - Centro</option>
                  <option value="bottom-right">Inferior - Direita</option>
                  <option value="bottom-left">Inferior - Esquerda</option>
                  <option value="top-center">Superior - Centro</option>
                  <option value="top-right">Superior - Direita</option>
                  <option value="top-left">Superior - Esquerda</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Formato da numeração</label>
                <input
                  type="text"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="input"
                  placeholder={'Ex: Página {page} de {total}'}
                />
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {'Use {page} para página atual e {total} para total de páginas'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tamanho da fonte: {fontSize}px</label>
                <input
                  type="range"
                  min={8}
                  max={24}
                  step={1}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Margem: {margin}px</label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cor</label>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="input w-full h-10 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={processFiles}
                disabled={files.length === 0 || isProcessing}
                className="btn-primary"
              >
                {isProcessing ? (
                  <>
                    <RotateCcw className="mr-2 animate-spin" size={16} />
                    Numerando páginas...
                  </>
                ) : 'Numerar Páginas'}
              </button>
              <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
                Limpar
              </button>
            </div>
          </div>

          {numberedFiles.length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-semibold">Resultados</h3>
              {numberedFiles.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="text-green-500" size={24} />
                    <p className="font-medium">{item.name}</p>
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
                  numberedFiles.forEach(item => downloadFile(item.blob, item.name))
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
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">1</span>
                </span>
                <span><strong>Posições flexíveis:</strong> 6 posições possíveis (cantos e centros)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">2</span>
                </span>
                <span>{'<strong>Formato personalizado:</strong> Use {page} e {total} como placeholders'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">3</span>
                </span>
                <span>{'<strong>Exemplos:</strong> "Página {page}", "{page}/{total}", "Página {page} de {total}"'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">4</span>
                </span>
                <span><strong>Estilo ajustável:</strong> Fonte, tamanho, cor e margem configuráveis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">5</span>
                </span>
                <span><strong>Todas as páginas:</strong> Numeração automática em todas as páginas do documento</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-500/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">6</span>
                </span>
                <span><strong>Alinhamento correto:</strong> Usa font.widthOfTextAtSize() para posicionamento preciso</span>
              </li>
            </ul>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Processamento 100% local no seu navegador. Nenhum arquivo é enviado para servidores externos.
            </p>
          </div>
        </div>
      </div>
    </ToolPageWrapper>
  )
}

export default PdfNumber;