import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Download, X, ChevronUp, ChevronDown, FileText } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { PrimaryButton, GhostButton, DownloadButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

interface PdfFile {
  file: File;
  name: string;
  size: number;
}

export const PdfExtract = () => {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [pageRange, setPageRange] = useState({ start: 1, end: 1 });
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

  const handlePageRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 1;
    if (isNaN(value) || value < 1) {
      setPageRange({ start: 1, end: 1 });
      return;
    }
    setPageRange({ start: value, end: value });
  };

  const setStartPage = (page: number) => {
    setPageRange(prev => ({ ...prev, start: page }));
  };

  const setEndPage = (page: number) => {
    setPageRange(prev => ({ ...prev, end: page }));
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const extractPages = async () => {
    if (files.length === 0) {
      setMessage('Selecione pelo menos um arquivo PDF.');
      return;
    }

    const start = pageRange.start;
    const end = pageRange.end;

    if (start > end) {
      setMessage('Intervalo inválido: início maior que fim.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const extractedPdf = await PDFDocument.create();

      for (const pdfFile of files) {
        const arrayBuffer = await pdfFile.file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pagesToExtract = pdf.getPageIndices().slice(start - 1, end);

        const copiedPages = await extractedPdf.copyPages(pdf, pagesToExtract);
        copiedPages.forEach(page => extractedPdf.addPage(page));
      }

      const pdfBytes = await extractedPdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pdf-extraido.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage('Páginas extraídas com sucesso!');
      setError(false);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao extrair páginas. Verifique os arquivos.');
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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
      title="Extrair páginas de PDF"
      description="Selecione um arquivo PDF e um intervalo de páginas para extrair em um novo arquivo."
      icon={<FileText className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Extrair' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={extractPages}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Page Range */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold">Intervalo de páginas</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col space-y-1">
              <label className="block text-sm font-medium">Início</label>
              <input
                type="number"
                value={pageRange.start}
                onChange={(e) => setStartPage(parseInt(e.target.value))}
                className="input p-2 border border-gray-300 rounded-md focus:ring-primary-500"
              />
            </div>
            <div className="flex flex-col space-y-1">
              <label className="block text-sm font-medium">Fim</label>
              <input
                type="number"
                value={pageRange.end}
                onChange={(e) => setEndPage(parseInt(e.target.value))}
                className="input p-2 border border-gray-300 rounded-md focus:ring-primary-500"
              />
            </div>
          </div>
        </section>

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
                    <button
                      onClick={() => setStartPage(index + 1)}
                      className="p-1 text-gray-500 hover:text-gray-300"
                      aria-label="Definir início"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <span className="ml-2 text-sm font-medium text-gray-400">{pageRange.start}</span>
                    <button
                      onClick={() => setEndPage(index + 1)}
                      className="p-1 text-gray-500 hover:text-gray-300"
                      aria-label="Definir fim"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFile(index)}
                      className="p-1 text-gray-500 hover:text-red-400"
                      aria-label="Remover arquivo"
                    >
                      <X className="w-4 h-4" />
                    </button>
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
            onClick={extractPages}
            disabled={files.length === 0 || loading}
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
                Extrair páginas e Baixar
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
                      <p className="font-medium">Páginas extraídas com sucesso!</p>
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

export default PdfExtract;