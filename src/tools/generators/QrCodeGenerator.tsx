import React, { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { Copy, Download, X, Check } from 'lucide-react';

export const QrCodeGenerator = () => {
  const [text, setText] = useState('');
  const [size, setSize] = useState(200);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQrCode = async () => {
    if (!text || !canvasRef.current) return;

    setError('');

    try {
      const canvas = canvasRef.current;
      canvas.width = size;
      canvas.height = size;

      await QRCode.toCanvas(canvas, text, {
        width: size,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff'
        },
        errorCorrectionLevel: 'M'
      });

      const dataUrl = canvas.toDataURL('image/png');
      setQrCodeDataUrl(dataUrl);
    } catch (err) {
      console.error(err);
      setError('Erro ao gerar QR Code.');
    }
  };

  const copyResult = () => {
    if (!qrCodeDataUrl) return;
    navigator.clipboard.writeText(qrCodeDataUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResult = () => {
    if (!qrCodeDataUrl) return;
    const link = document.createElement('a');
    link.href = qrCodeDataUrl;
    link.download = 'qrcode.png';
    link.click();
  };

  const clearAll = () => {
    setText('');
    setQrCodeDataUrl(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Gerador de QR Code</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Crie QR Codes para URLs, textos, contatos e muito mais.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Texto ou URL</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite o texto ou URL para o QR Code..."
            rows={4}
            className="input text-sm resize-y min-h-[100px]"
          />
          <div className="flex flex-wrap gap-2">
            <label className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Tamanho:</span>
              <select
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="input text-sm py-1 px-2 w-auto"
              >
                <option value={150}>150px</option>
                <option value={200}>200px</option>
                <option value={300}>300px</option>
                <option value={400}>400px</option>
              </select>
            </label>
            <button
              onClick={generateQrCode}
              className="btn-primary"
              disabled={!text}
            >
              Gerar QR Code
            </button>
            <button
              onClick={clearAll}
              className="btn-outline"
            >
              <X className="mr-2" size={16} />
              Limpar
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-800 rounded text-sm">
            {error}
          </div>
        )}

        {qrCodeDataUrl && (
          <div className="mt-6 flex flex-col items-center">
            <canvas
              ref={canvasRef}
              className="border border-gray-200 dark:border-gray-700 rounded"
            />
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={copyResult}
                className="btn-primary"
              >
                {copied ? (
                  <>
                    <Check className="mr-2" size={16} />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2" size={16} />
                    Copiar Data URL
                  </>
                )}
              </button>
              <button
                onClick={downloadResult}
                className="btn-outline"
              >
                <Download className="mr-2" size={16} />
                Baixar PNG
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
              {size} × {size}px
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QrCodeGenerator;