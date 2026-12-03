import React, { useState } from 'react';
import { Download, X, ChevronUp, ChevronDown } from 'lucide-react';

export const ImageResize = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [maintainAspect, setMaintainAspect] = useState(true);
  const [resizedImage, setResizedImage] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        setWidth(img.width);
        setHeight(img.height);
        URL.revokeObjectURL(img.src);
      };
    }
  };

  const handleResize = async () => {
    if (!imageFile || width <= 0 || height <= 0) {
      setMessage('Preencha largura e altura válidas.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const img = new Image();
      img.src = URL.createObjectURL(imageFile);
      await new Promise(resolve => { img.onload = resolve; });

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Não foi possível criar contexto do canvas');

      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL(imageFile.type || 'image/png');
      setResizedImage(dataUrl);
      setMessage('Imagem redimensionada com sucesso!');
      URL.revokeObjectURL(img.src);
    } catch (err) {
      console.error(err);
      setMessage('Erro ao redimensionar imagem.');
    } finally {
      setLoading(false);
    }
  };

  const downloadResult = () => {
    if (!resizedImage) return;
    const byteCharacters = atob(resizedImage.split(',')[1]);
    const byteArrays = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteArrays[i] = byteCharacters.charCodeAt(i);
    }
    const blob = new Blob([byteArrays], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'imagem-redimensionada.png';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Redimensionar imagens</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Selecione uma imagem e defina as novas dimensões.
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
        <input
          type="file"
          accept="image/*"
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
          <p className="text-gray-600 dark:text-gray-400">Clique ou arraste uma imagem aqui</p>
        </label>
      </div>

      {imageFile && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Largura (px)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 0;
                  setWidth(val);
                  if (maintainAspect && imageFile) {
                    const img = new Image();
                    img.src = URL.createObjectURL(imageFile);
                    img.onload = () => {
                      setHeight(Math.round(val * img.height / img.width));
                      URL.revokeObjectURL(img.src);
                    };
                  }
                }}
                className="input"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Altura (px)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 0;
                  setHeight(val);
                  if (maintainAspect && imageFile) {
                    const img = new Image();
                    img.src = URL.createObjectURL(imageFile);
                    img.onload = () => {
                      setWidth(Math.round(val * img.width / img.height));
                      URL.revokeObjectURL(img.src);
                    };
                  }
                }}
                className="input"
                min="1"
              />
            </div>
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={maintainAspect}
              onChange={(e) => setMaintainAspect(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Manter proporção</span>
          </label>
        </div>
      )}

      {message && (
        <div className={`p-4 rounded-lg ${message.startsWith('Erro') ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
          {message}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleResize}
          disabled={!imageFile || loading || width <= 0 || height <= 0}
          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <ChevronDown className="w-5 h-5" />
          {loading ? 'Processando...' : 'Redimensionar'}
        </button>
        <button
          onClick={downloadResult}
          disabled={!resizedImage}
          className="flex-1 btn-outline disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          Baixar
        </button>
      </div>
    </div>
  );
};

export default ImageResize;