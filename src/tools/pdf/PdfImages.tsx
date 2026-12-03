import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Download, X, FileText, Image } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

interface ImageFile {
  file: File;
  name: string;
  size: number;
  type: string;
}

export const PdfImages = () => {
  const [files, setFiles] = useState<ImageFile[]>([]);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const imageFiles = selected
      .filter(f => f.type.startsWith('image/'))
      .map(f => ({ file: f, name: f.name, size: f.size, type: f.type }));
    setFiles(prev => [...prev, ...imageFiles]);
    setMessage('');
  };

  const handleFilesSelect = (selectedFiles: File[]) => {
    const imageFiles = selectedFiles
      .filter(f => f.type.startsWith('image/'))
      .map(f => ({ file: f, name: f.name, size: f.size, type: f.type }));
    setFiles(prev => [...prev, ...imageFiles]);
    setMessage('');
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const convertToPdf = async () => {
    if (files.length === 0) {
      setMessage('Selecione pelo menos uma imagem.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const pdfDoc = await PDFDocument.create();

      for (const imageFile of files) {
        const arrayBuffer = await imageFile.file.arrayBuffer();
        let image;

        if (imageFile.type === 'image/png') {
          image = await pdfDoc.embedPng(arrayBuffer);
        } else if (imageFile.type === 'image/jpeg' || imageFile.type === 'image/jpg') {
          image = await pdfDoc.embedJpg(arrayBuffer);
        } else {
          // For other types, try PNG first
          try {
            image = await pdfDoc.embedPng(arrayBuffer);
          } catch {
            image = await pdfDoc.embedJpg(arrayBuffer);
          }
        }

        const page = pdfDoc.addPage([image.width, image.height]);
        page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'imagens-para-pdf.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage('Imagens convertidas para PDF com sucesso!');
      setError(false);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao converter imagens para PDF. Verifique os arquivos.');
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setFiles([]);
    setMessage('');
    setError(false);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (input) input.value = '';
  };

  return (
    <ToolPageWrapper
      title="Converter imagens para PDF"
      description="Selecione imagens (JPG, PNG, etc.) para converter em um único arquivo PDF."
      icon={<Image className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Imagens → PDF' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={convertToPdf}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Files */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Imagens selecionadas ({files.length})</h2>
            <ul className="space-y-2 max-h-48 overflow-y-auto">
              {files.map((imageFile, index) => (
                <li key={index} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <div className="w-10 h-10 flex items-center justify-center bg-emerald-500/20 text-emerald-400 rounded-xl">
                    <Image className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{imageFile.name}</p>
                    <p className="text-sm text-gray-400">{formatSize(imageFile.size)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Message */}
        {message && (
          <div className={`p-4 rounded-xl ${error ? 'bg-red-500/20 border border-red-500/30 text-red-300' : 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300'}`}>
            {message}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <PrimaryButton
            onClick={convertToPdf}
            disabled={files.length === 0 || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Image className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Converter e Baixar
              </>
            )}
          </PrimaryButton>
          <GhostButton onClick={clearAll} disabled={loading} size="lg">
            Limpar
          </GhostButton>
        </div>

        {/* Progress */}
        {loading && (
          <ProgressBar
            value={100}
            max={100}
            label="Processando..."
            animated
            striped
            variant="primary"
            size="md"
            className="mt-4"
          />
        )}

        {/* Results */}
        {message && !error && message.startsWith('sucesso') && (
          <ResultArea
            title="Resultado"
            content={
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <FileText className="text-red-400" size={28} />
                    <div>
                      <p className="font-medium">Imagens convertidas para PDF com sucesso!</p>
                    </div>
                  </div>
                  <DownloadButton size="sm" onClick={() => {}}>
                    <Download className="mr-2" size={16} /> Baixar
                  </DownloadButton>
                </div>
              </div>
            }
            downloadable={false}
            onDownload={null}
            className="mt-8"
          />
        )}
      </div>
    </ToolPageWrapper>
  )
}

export default PdfImages;