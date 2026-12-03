import React from 'react';

interface UploadAreaProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  onFilesSelect: (files: File[]) => void;
  onDragOver?: () => void;
  onDragLeave?: () => void;
  className?: string;
}

export const UploadArea = ({
  accept = '*/*',
  multiple = false,
  maxSize = 50,
  onFilesSelect,
  onDragOver,
  onDragLeave,
  className = '',
}: UploadAreaProps) => {
  const [isDragOver, setIsDragOver] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
    onDragOver?.();
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    onDragLeave?.();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFilesSelect(files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelect(files);
    }
    e.target.value = '';
  };

  const clickInput = () => {
    inputRef.current?.click();
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
        isDragOver
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
          : 'border-gray-300 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-700'
      } ${className}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={clickInput}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          clickInput();
        }
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={handleFileChange}
      />
      <div className="mx-auto w-16 h-16 text-gray-400 mb-4">
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
        {isDragOver ? 'Solte os arquivos aqui' : 'Clique ou arraste arquivos aqui'}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
        {multiple ? 'Múltiplos arquivos permitidos' : 'Um arquivo por vez'} • Máx. {maxSize}MB
      </p>
    </div>
  );
};

export default UploadArea;