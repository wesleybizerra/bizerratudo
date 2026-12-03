import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Download, X, ChevronUp, ChevronDown, FileText } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';
import { handleFilesSelect } from './common-utils';

interface PdfFile {
  file: File;
  name: string;
  size: number;
}

export const PdfJoin = () => {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const pdfFiles = selected
      .filter(f => f.type === 'application/pdf')
      .map(f => ({ file: f, name: f.name, size: f.size }));
    setFiles(prev => [...prev, ...pdfFiles]);
    setMessage('');
  };

  const handleFilesSelect = (selectedFiles: File[]) => {
    const pdfFiles = selectedFiles.map(f => ({ file: f, name: f.name, size: f.size }));
    setFiles(prev => [...prev, ...pdfFiles]);
    setMessage('');
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const moveFile = (index: number, direction: 'up' | 'down') => {
    setFiles(prev => {
      const newFiles = [...prev];
      const target = direction === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= newFiles.length) return prev;
      [newFiles[index], newFiles[target]] = [newFiles[target], newFiles[index]];
      return newFiles;
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      setMessage('Selecione pelo menos dois arquivos PDF.');
      return;
    }
    setLoading(true);
    setMessage('');

    try {
      const mergedPdf = await PDFDocument.create();

      for (const pdfFile of files) {
        const arrayBuffer = await pdfFile.file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach(page => mergedPdf.addPage(page));
      }

      const pdfBytes = await mergedPdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pdf-unido.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage('PDFs unidos com sucesso!');
      setError(false);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao unir PDFs. Verifique os arquivos.');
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
      title="Juntar PDFs"
      description="Selecione dois ou mais arquivos PDF para combinar em um único arquivo."
      icon={<FileText className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Juntar' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={mergePdfs}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Files */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Arquivos selecionados ({files.length})</h2>
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {files.map((pdfFile, index) => (
                <li key={`${pdfFile.name}-${index}`} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <div className="w-10 h-10 flex items-center justify-center bg-red-500/20 text-red-400 rounded-xl">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{pdfFile.name}</p>
                    <p className="text-sm text-gray-400">{formatSize(pdfFile.size)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <OutlineButton
                      size="sm"
                      onClick={() => moveFile(index, 'up')}
                      disabled={index === 0}
                      aria-label="Mover para cima"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </OutlineButton>
                    <OutlineButton
                      size="sm"
                      onClick={() => moveFile(index, 'down')}
                      disabled={index === files.length - 1}
                      aria-label="Mover para baixo"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </OutlineButton>
                    <GhostButton size="sm" onClick={() => removeFile(index)} aria-label="Remover arquivo">
                      <X className="w-4 h-4" />
                    </GhostButton>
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
            onClick={mergePdfs}
            disabled={files.length < 2 || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <ChevronUp className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Juntar PDFs e Baixar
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
                      <p className="font-medium">PDFs unidos com sucesso!</p>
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

export default PdfJoin;