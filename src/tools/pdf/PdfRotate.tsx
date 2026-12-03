import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Download, X, RotateCcw, RotateCw, FileText } from 'lucide-react';
import { ToolPageWrapper } from '../../components/ToolPageWrapper';
import { handleFilesSelect } from './common-utils';
import { PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../../components/PremiumButtons';
import { ProgressBar } from '../../components/ProgressBar';
import { ResultArea } from '../../components/ResultArea';

interface PdfFile {
  file: File;
  name: string;
  size: number;
}

export const PdfRotate = () => {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [rotation, setRotation] = useState<Record<string, number>>({});
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const pdfFiles = selected
      .filter(f => f.type === 'application/pdf')
      .map(f => ({ file: f, name: f.name, size: f.size }));
    setFiles(prev => {
      const newFiles = [...prev, ...pdfFiles];
      // initialize rotation for new files
      const newRotation = { ...rotation };
      pdfFiles.forEach(f => {
        newRotation[f.name] = 0;
      });
      setRotation(newRotation);
      return newFiles;
    });
    setMessage('');
    e.target.value = '';
  };

  const handleRotationChange = (fileName: string, delta: number) => {
    const current = rotation[fileName] || 0;
    let newRotation = (current + delta) % 360;
    if (newRotation < 0) newRotation += 360;
    setRotation(prev => ({ ...prev, [fileName]: newRotation }));
  };

  const removeFile = (index: number) => {
    const fileName = files[index].name;
    setFiles(prev => prev.filter((_, i) => i !== index));
    setRotation(prev => {
      const next = { ...prev };
      delete next[fileName];
      return next;
    });
  };

  const rotatePdfs = async () => {
    if (files.length === 0) {
      setMessage('Selecione pelo menos um arquivo PDF.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const rotatedPdf = await PDFDocument.create();

      for (const pdfFile of files) {
        const arrayBuffer = await pdfFile.file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pages = pdf.getPages();
        const angle = rotation[pdfFile.name] || 0;

        for (const page of pages) {
          const currentRotation = page.getRotation().angle;
          let newAngle = (currentRotation + angle) % 360;
          if (newAngle < 0) newAngle += 360;
          page.setRotation(newAngle as any);
        }

        const copiedPages = await rotatedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach(p => rotatedPdf.addPage(p));
      }

      const pdfBytes = await rotatedPdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pdf-rotacionado.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage('PDFs rotacionados com sucesso!');
      setError(false);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao rotacionar PDFs. Verifique os arquivos.');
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

  const getRotationIcon = (angle: number) => {
    if (angle === 90 || angle === -270) return '↻ 90°';
    if (angle === 180 || angle === -180) return '↻ 180°';
    if (angle === 270 || angle === -90) return '↻ 270°';
    return '0°';
  };

  const clearAll = () => {
    setFiles([]);
    setRotation({});
    setMessage('');
    setError(false);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (input) input.value = '';
  };

  return (
    <ToolPageWrapper
      title="Girar páginas do PDF"
      description="Selecione arquivos PDF e escolha a rotação para cada um."
      icon={<RotateCw className="w-8 h-8" />}
      category="pdf"
      categoryColor="pdf"
      badges={[{ label: 'Popular', variant: 'popular' }]}
      breadcrumbs={[
        { label: 'Ferramentas', href: '/tools' },
        { label: 'PDF', href: '/tools?category=pdf' },
        { label: 'Rotacionar' }
      ]}
      onFilesSelect={handleFilesSelect}
      onCompressStart={rotatePdfs}
      onDownloadComplete={() => {}}
      backgroundIntensity="medium"
    >
      <div className="space-y-8">
        {/* Files */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Arquivos selecionados ({files.length})</h2>
            <ul className="space-y-2 max-h-96 overflow-y-auto">
              {files.map((pdfFile, index) => (
                <li key={`${pdfFile.name}-${index}`} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <div className="w-10 h-10 flex items-center justify-center bg-red-500/20 text-red-400 rounded-xl">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{pdfFile.name}</p>
                    <p className="text-sm text-gray-400">{formatSize(pdfFile.size)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <OutlineButton
                      size="sm"
                      onClick={() => handleRotationChange(pdfFile.name, -90)}
                      aria-label="Rotacionar -90°"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </OutlineButton>
                    <span className="w-24 text-center text-sm font-mono bg-gray-800/50 rounded-lg px-3 py-1.5 border border-gray-700/50">
                      {getRotationIcon(rotation[pdfFile.name] || 0)}
                    </span>
                    <OutlineButton
                      size="sm"
                      onClick={() => handleRotationChange(pdfFile.name, 90)}
                      aria-label="Rotacionar +90°"
                    >
                      <RotateCw className="w-5 h-5" />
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
            onClick={rotatePdfs}
            disabled={files.length === 0 || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <RotateCcw className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Rotacionar e Baixar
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
                      <p className="font-medium">PDFs rotacionados com sucesso!</p>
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

export default PdfRotate;