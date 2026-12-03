import React, { useState } from 'react';
import { Download, X } from 'lucide-react';

export const ImagePngToJpg = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<number>(0.8);
  const [convertedImage, setConvertedImage] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith('image/png')) {
        setMessage('Selecione um arquivo PNG.');
        return;
      }
      setImageFile(file);
      setMessage('');
    }
  };

  const handleConvert = async () => {
    if (!imageFile) {
      setMessage('Selecione uma imagem PNG.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const img = new Image();
      img.src = URL.createObjectURL(imageFile);
      await new Promise(resolve => { img.onload = resolve; });

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Não foi possível criar contexto do canvas');

      // Fill with white background for transparency
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      setConvertedImage(dataUrl);
      setMessage('Imagem convertida para JPG com sucesso!');
      URL.revokeObjectURL(img.src);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao converter imagem.');
    } finally {
      setLoading(false);
    }
  };

  const downloadResult = () => {
    if (!convertedImage) return;
    const byteCharacters = atob(convertedImage.split(',')[1]);
    const byteArrays = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteArrays[i] = byteCharacters.charCodeAt(i);
    }
    const blob = new Blob([byteArrays], { type: 'image/jpeg' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'imagem-convertida.jpg';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Converter PNG para JPG</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Selecione uma imagem PNG para converter para formato JPG.
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
        <input
          type="file"
          accept="image/png"
          onChange={handleFileChange}
          className="sr-only"
          id="image-file"
        />
        <label htmlFor="image-file" className="cursor-pointer">
          <div className="mx-auto w-16 h-16 text-gray-400 mb-4">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Clique ou arraste uma imagem PNG aqui</p>
        </label>
      </div>

      {imageFile && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Qualidade (0.1 - 1.0): {quality}</label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      )}

      {message && (
        <div className={`p-4 rounded-lg ${message.startsWith('Erro') ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
          {message}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleConvert}
          disabled={!imageFile || loading}
          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? 'Processando...' : 'Converter para JPG'}
        </button>
        <button
          onClick={downloadResult}
          disabled={!convertedImage}
          className="flex-1 btn-outline disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          Baixar JPG
        </button>
      </div>
    </div>
  );
};

export default ImagePngToJpg;