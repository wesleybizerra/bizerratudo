import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Download, X, Trash2, CheckSquare, FileText } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { PrimaryButton, GhostButton, DownloadButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

interface PdfFile {
  file: File;
  name: string;
  size: number;
  pagesToDelete: Set<number>;
}

export const PdfDelete = () => {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const pdfFiles = selected
      .filter(f => f.type === 'application/pdf')
      .map(f => ({ file: f, name: f.name, size: f.size, pagesToDelete: new Set<number>() }));
    setFiles(prev => [...prev, ...pdfFiles]);
    setMessage('');
    e.target.value = '';
  };

  const handleFilesSelect = (selectedFiles: File[]) => {
    const pdfFiles = selectedFiles.filter(f => f.type === 'application/pdf');
    const pdfFilesWithPages = pdfFiles.map(f => ({ file: f, name: f.name, size: f.size, pagesToDelete: new Set<number>() }));
    setFiles(prev => [...prev, ...pdfFilesWithPages]);
    setMessage('');
  };

  const togglePageDelete = (fileIndex: number, pageNum: number) => {
    setFiles(prev => {
      const newFiles = [...prev];
      const file = { ...newFiles[fileIndex] };
      file.pagesToDelete = new Set(file.pagesToDelete);
      if (file.pagesToDelete.has(pageNum)) {
        file.pagesToDelete.delete(pageNum);
      } else {
        file.pagesToDelete.add(pageNum);
      }
      newFiles[fileIndex] = file;
      return newFiles;
    });
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const selectAllPages = (fileIndex: number, totalPages: number) => {
    setFiles(prev => {
      const newFiles = [...prev];
      const file = { ...newFiles[fileIndex] };
      file.pagesToDelete = new Set(Array.from({ length: totalPages }, (_, i) => i + 1));
      newFiles[fileIndex] = file;
      return newFiles;
    });
  };

  const clearAllPages = (fileIndex: number) => {
    setFiles(prev => {
      const newFiles = [...prev];
      const file = { ...newFiles[fileIndex] };
      file.pagesToDelete = new Set();
      newFiles[fileIndex] = file;
      return newFiles;
    });
  };

  const clearAll = () => {
    setFiles([]);
    setMessage('');
  };

  const deletePages = async () => {
    if (files.length === 0) {
      setMessage('Selecione pelo menos um arquivo PDF.');
      return;
    }

    const hasDeletions = files.some(f => f.pagesToDelete.size > 0);
    if (!hasDeletions) {
      setMessage('Selecione pelo menos uma página para excluir.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const resultPdf = await PDFDocument.create();

      for (const pdfFile of files) {
        const arrayBuffer = await pdfFile.file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pages = pdf.getPages();

        // Get page indices for the pages to keep (not deleted)
        const pageIndices = pages
          .map((p, i) => !pdfFile.pagesToDelete.has(i + 1) ? i : -1)
          .filter(index => index !== -1);

        const copiedPages = await resultPdf.copyPages(pdf, pageIndices);
        copiedPages.forEach(p => resultPdf.addPage(p));
      }

      const pdfBytes = await resultPdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pdf-sem-paginas.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage('Páginas excluídas com sucesso!');
      setError(false);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao excluir páginas. Verifique os arquivos.');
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

  return (
    <ToolPageWrapper
      title="Excluir páginas do PDF"
      description="Selecione arquivos PDF e marque as páginas que deseja remover."
      icon={<Trash2 className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Excluir' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={deletePages}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Files */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Arquivos selecionados ({files.length})</h2>
            <ul className="space-y-2 max-h-96 overflow-y-auto">
              {files.map((pdfFile, fileIndex) => (
                <li key={`${pdfFile.name}-${fileIndex}`} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 flex items-center justify-center bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 rounded">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{pdfFile.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{formatSize(pdfFile.size)}</p>
                    </div>
                    <button
                      onClick={() => removeFile(fileIndex)}
                      className="p-1 text-gray-500 hover:text-red-600"
                      aria-label="Remover arquivo"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Page selection grid */}
                  <div className="mt-2">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        Páginas para excluir: {pdfFile.pagesToDelete.size}
                      </span>
                      <button
                        onClick={() => selectAllPages(fileIndex, 999)}
                        disabled={pdfFile.pagesToDelete.size > 0}
                        className="text-xs px-2 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
                      >
                        Selecionar todas
                      </button>
                      <button
                        onClick={() => clearAllPages(fileIndex)}
                        disabled={pdfFile.pagesToDelete.size === 0}
                        className="text-xs px-2 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
                      >
                        Limpar
                      </button>
                    </div>

                    {/* We'll load page count async - simplified UI for now */}
                    <div className="grid grid-cols-10 gap-1 max-h-48 overflow-y-auto">
                      {Array.from({ length: 20 }, (_, i) => i + 1).map(pageNum => (
                        <button
                          key={pageNum}
                          onClick={() => togglePageDelete(fileIndex, pageNum)}
                          className={`p-2 text-xs rounded border transition-all ${
                            pdfFile.pagesToDelete.has(pageNum)
                              ? 'bg-red-100 border-red-400 text-red-800 dark:bg-red-900 dark:border-red-600 dark:text-red-200'
                              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-600'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Mostrando primeiras 20 páginas. Carregue o PDF para ver o total exato.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Message */}
        {message && (
          <div className={`p-4 rounded-lg ${error ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
            {message}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <PrimaryButton
            onClick={deletePages}
            disabled={files.length === 0 || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Trash2 className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Excluir páginas e Baixar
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
                      <p className="font-medium">Páginas excluídas com sucesso!</p>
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

export default PdfDelete;