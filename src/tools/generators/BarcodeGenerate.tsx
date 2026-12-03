import React, { useState, useRef, useEffect } from 'react';
import JsBarcode from 'jsbarcode';
import { Copy, Download, X, Check } from 'lucide-react';

export const BarcodeGenerate = () => {
  const [text, setText] = useState('');
  const [format, setFormat] = useState<'CODE128' | 'EAN13' | 'EAN8' | 'UPC' | 'CODE39'>('CODE128');
  const [width, setWidth] = useState(2);
  const [height, setHeight] = useState(100);
  const [displayValue, setDisplayValue] = useState(true);
  const [barcodeDataUrl, setBarcodeDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateBarcode = () => {
    if (!text || !canvasRef.current) return;

    setError('');

    try {
      const canvas = canvasRef.current;
      JsBarcode(canvas, text, {
        format: format as any,
        width: width,
        height: height,
        displayValue: displayValue,
        fontSize: 20,
        margin: 10,
        background: '#ffffff',
        lineColor: '#000000'
      });

      const dataUrl = canvas.toDataURL('image/png');
      setBarcodeDataUrl(dataUrl);
    } catch (err) {
      console.error(err);
      setError('Erro ao gerar código de barras. Verifique o formato e o texto.');
    }
  };

  const copyResult = () => {
    if (!barcodeDataUrl) return;
    navigator.clipboard.writeText(barcodeDataUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResult = () => {
    if (!barcodeDataUrl) return;
    const link = document.createElement('a');
    link.href = barcodeDataUrl;
    link.download = 'barcode.png';
    link.click();
  };

  const clearAll = () => {
    setText('');
    setBarcodeDataUrl(null);
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Gerador de códigos de barras</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Crie códigos de barras em vários formatos (CODE128, EAN13, EAN8, UPC, CODE39).
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Texto ou número</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite o texto ou número para o código de barras..."
            className="input"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Formato</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                className="input"
              >
                <option value="CODE128">CODE128 (padrão)</option>
                <option value="EAN13">EAN-13 (13 dígitos)</option>
                <option value="EAN8">EAN-8 (8 dígitos)</option>
                <option value="UPC">UPC-A (12 dígitos)</option>
                <option value="CODE39">CODE39</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Largura da barra</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(parseFloat(e.target.value))}
                min="1"
                max="10"
                step="0.1"
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Altura</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                min="20"
                max="300"
                className="input"
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={displayValue}
                  onChange={(e) => setDisplayValue(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Mostrar valor</span>
              </label>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={generateBarcode}
              className="btn-primary"
              disabled={!text}
            >
              Gerar Código de Barras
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
          <div className="p-3 bg-red-100 text-red-800 rounded text-sm">
            {error}
          </div>
        )}

        {barcodeDataUrl && (
          <div className="mt-6 flex flex-col items-center">
            <canvas
              ref={canvasRef}
              className="border border-gray-200 dark:border-gray-700 rounded bg-white"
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
          </div>
        )}
      </div>
    </div>
  );
};

export default BarcodeGenerate;