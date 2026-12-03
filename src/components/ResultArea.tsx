import React from 'react';

interface ResultAreaProps {
  title: string;
  content: React.ReactNode;
  downloadable?: boolean;
  onDownload?: (() => void) | null;
  className?: string;
}

export const ResultArea = ({
  title,
  content,
  downloadable = false,
  onDownload = null,
  className = '',
}: ResultAreaProps) => {
  return (
    <div className={`bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{title}</h3>
      <div>{content}</div>
    </div>
  );
};

export default ResultArea;