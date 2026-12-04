/**
 * Wrapper function that takes File[] directly and filters for PDF files
 * This is used with ToolPageWrapper's onFilesSelect prop
 */
export const handleFilesSelect = (selectedFiles: File[]): File[] => {
  return selectedFiles.filter(f => f.type === 'application/pdf');
};
