import React, { useState } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { Download, FileText, RotateCcw, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { handleFilesSelect } from './common-utils';
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

export const PdfWatermark = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [watermarkText, setWatermarkText] = useState('CONFIDENCIAL');
  const [opacity, setOpacity] = useState(0.3);
  const [rotation, setRotation] = useState(-45);
  const [fontSize, setFontSize] = useState(60);
  const [color, setColor] = useState('#000000');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [watermarkedFiles, setWatermarkedFiles] = useState<{name: string, blob: Blob}[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const pdfFiles = newFiles.filter(f => f.type === 'application/pdf');
    if (pdfFiles.length !== newFiles.length) {
      setError('Apenas arquivos PDF são permitidos');
    }
    setFiles(pdfFiles);
    setError('');
  };

  const addWatermark = async (file: File): Promise<Blob> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const pages = pdfDoc.getPages();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    for (const page of pages) {
      const { width, height } = page.getSize();
      const x = width / 2;
      const y = height / 2;

      page.drawText(watermarkText, {
        x,
        y,
        size: fontSize,
        font,
        color: rgb(
          parseInt(color.slice(1, 3), 16) / 255,
          parseInt(color.slice(3, 5), 16) / 255,
          parseInt(color.slice(5, 7), 16) / 255
        ),
        opacity,
        rotate: { type: 'degrees', angle: rotation } as any,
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
      const results = [];
      for (const file of files) {
        const watermarkedBlob = await addWatermark(file);
        results.push({
          name: file.name.replace('.pdf', '_watermarked.pdf'),
          blob: watermarkedBlob
        });
      }
      setWatermarkedFiles(results);
    } catch (err) {
      setError('Erro ao adicionar marca d\'água: ' + (err as Error).message);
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
    setWatermarkedFiles([]);
    setError('');
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (input) input.value = '';
  };

  return (
    <ToolPageWrapper
      title="Marca d'água em PDF"
      description="Adicione marca d'água de texto personalizada a todas as páginas do PDF."
      icon={<FileText className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Marca d\'água' }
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
            <h2 className="text-2xl font-bold">Marca d'água em PDF</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">Adicione marca d'água de texto</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Adicione uma marca d'água de texto personalizada a todas as páginas do PDF.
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
                  id="pdf-watermark-input"
                  disabled={isProcessing}
                />
                <label htmlFor="pdf-watermark-input" className="cursor-pointer">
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
                <label className="block text-sm font-medium mb-1">
                  Texto da marca d'água
                </label>
                <input
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="input"
                  placeholder="Ex: CONFIDENCIAL, RASCUNHO, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Opacidade: {Math.round(opacity * 100)}%</label>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.1}
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Rotação: {rotation}°</label>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  step={15}
                  value={rotation}
                  onChange={(e) => setRotation(Number(e.target.value))}
                  className="w-full"
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tamanho da fonte: {fontSize}px</label>
                <input
                  type="range"
                  min={10}
                  max={200}
                  step={5}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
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
                  Aplicando marca d'água...
                </>
              ) : 'Aplicar Marca d\'água'}
            </button>
            <button onClick={clearAll} className="btn-outline" disabled={isProcessing}>
              Limpar
            </button>
          </div>

          {watermarkedFiles.length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-semibold">Resultados</h3>
              {watermarkedFiles.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="text-blue-500" size={24} />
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
                  watermarkedFiles.forEach(item => downloadFile(item.blob, item.name))
                }}
                className="btn-outline w-full"
              >
                <Download className="mr-2" size={16} />
                Baixar Todos
              </button>
            </div>
          )}
        </div>
      </div>
    </ToolPageWrapper>
  )
}

export default PdfWatermark;