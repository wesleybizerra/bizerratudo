import React from 'react';
import { FileText, Download } from 'lucide-react';
import { ToolLayout } from './ToolLayout';
import { UploadArea } from './UploadArea';
import { ProgressBar } from './ProgressBar';
import { ResultArea } from './ResultArea';

// ============================================
// ToolPageWrapper - Common layout for all tool pages
// ============================================
interface ToolPageWrapperProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  categoryColor?: string;
  badges?: { label: string; variant: 'popular' | 'new' | 'beta' | 'featured' }[];
  breadcrumbs?: { label: string; href?: string }[];
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  headerActions?: React.ReactNode;
  onFilesSelect: (files: File[]) => void;
  onCompressStart?: (level: 'light' | 'medium' | 'high' | 'extreme') => void;
  onDownloadComplete?: () => void;
  className?: string;
  backgroundIntensity?: 'low' | 'medium' | 'high';
}

export const ToolPageWrapper = ({
  title,
  description,
  icon,
  category,
  categoryColor,
  badges,
  breadcrumbs = [{ label: 'Ferramentas', href: '/tools' }, { label: category }],
  children,
  sidebar,
  headerActions,
  onFilesSelect,
  onCompressStart,
  onDownloadComplete,
  className = '',
  backgroundIntensity = 'medium',
}: ToolPageWrapperProps) => {
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [compressedFiles, setCompressedFiles] = React.useState<any[]>([]);
  const [error, setError] = React.useState('');

  const handleUpload = (files: File[]) => {
    onFilesSelect(files);
  };

  const handleCompressStart = (level: 'light' | 'medium' | 'high' | 'extreme') => {
    onCompressStart?.(level);
  };

  const handleDownloadComplete = () => {
    onDownloadComplete?.();
  };

  return (
    <ToolLayout
      title={title}
      description={description}
      icon={icon}
      category={category}
      categoryColor={categoryColor}
      badges={badges}
      breadcrumbs={breadcrumbs}
      children={
        <div className="mt-8">
          {/* Upload Area */}
          <UploadArea
            accept={category === 'pdf' ? 'application/pdf' : 'image/*'}
            multiple={category === 'pdf'}
            maxSize={50}
            onFilesSelect={handleUpload}
            onDragOver={() => setIsProcessing(true)}
            onDragLeave={() => setIsProcessing(false)}
            className="mb-8"
          />

          {/* Processing indicator */}
          {isProcessing && (
            <div className="flex justify-center mb-6">
              <ProgressBar
                value={100}
                max={100}
                label="Processando"
                animated
                striped
                variant="primary"
                size="md"
              />
            </div>
          )}

          {/* Tool content */}
          <div className="flex-1">{children}</div>

          {/* Results area */}
          {compressedFiles.length > 0 && (
            <ResultArea
              title="Resultado"
              content={
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">Arquivos processados</h3>
                    {compressedFiles.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <FileText className="text-red-500" size={24} />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {item.originalSize} → {item.compressedSize}
                            {item.compressedSize >= item.originalSize && (
                              <span className="ml-2 text-amber-600 text-xs">⚠ Não reduziu</span>
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        compressedFiles.forEach(item => {
                          const url = URL.createObjectURL(item.blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = item.name;
                          a.click();
                          URL.revokeObjectURL(url);
                        });
                        setIsProcessing(false);
                        handleDownloadComplete();
                      }}
                      className="btn-primary w-full"
                    >
                      <Download className="mr-2" size={16} /> Baixar Todos
                    </button>
                  </div>
                </div>
              }
              downloadable={false}
              onDownload={null}
              className="mt-8"
            />
          )}

          {error && (
            <div className="p-3 bg-red-100 text-red-800 rounded text-sm mt-4">
              {error}
            </div>
          )}
        </div>
      }
      sidebar={sidebar}
      headerActions={headerActions}
      className={className}
      backgroundIntensity={backgroundIntensity}
    />
  );
};

export default ToolPageWrapper;