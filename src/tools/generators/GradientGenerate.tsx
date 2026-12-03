import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

const generateRandomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

export const GradientGenerate = () => {
  const [colors, setColors] = useState<string[]>([generateRandomColor(), generateRandomColor()]);
  const [direction, setDirection] = useState<'to right' | 'to left' | 'to top' | 'to bottom' | 'to top right' | 'to bottom right' | 'to top left' | 'to bottom left' | '45deg' | '135deg'>('to right');
  const [cssOutput, setCssOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generateCss = () => {
    const gradient = `linear-gradient(${direction}, ${colors.join(', ')})`;
    setCssOutput(gradient);
  };

  const addColor = () => {
    if (colors.length < 10) {
      setColors([...colors, generateRandomColor()]);
    }
  };

  const removeColor = (index: number) => {
    if (colors.length > 2) {
      setColors(colors.filter((_, i) => i !== index));
    }
  };

  const updateColor = (index: number, color: string) => {
    setColors(colors.map((c, i) => i === index ? color : c));
  };

  const randomizeAll = () => {
    setColors(colors.map(() => generateRandomColor()));
  };

  const copyCss = () => {
    if (!cssOutput) return;
    navigator.clipboard.writeText(cssOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCss = () => {
    if (!cssOutput) return;
    const blob = new Blob([cssOutput], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gradient.css';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Gerador de gradientes CSS</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Crie gradientes CSS personalizados com múltiplas cores e direções.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Direção do gradiente</label>
          <select
            value={direction}
            onChange={(e) => {
              setDirection(e.target.value as any);
              generateCss();
            }}
            className="input w-auto"
          >
            <option value="to right">→ Direita (to right)</option>
            <option value="to left">← Esquerda (to left)</option>
            <option value="to bottom">↓ Baixo (to bottom)</option>
            <option value="to top">↑ Cima (to top)</option>
            <option value="to bottom right">↘ Diagonal baixo-direita</option>
            <option value="to top right">↗ Diagonal cima-direita</option>
            <option value="to bottom left">↙ Diagonal baixo-esquerda</option>
            <option value="to top left">↖ Diagonal cima-esquerda</option>
            <option value="45deg">45°</option>
            <option value="135deg">135°</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Cores ({colors.length})</label>
          <div className="flex flex-wrap gap-3 mb-4">
            {colors.map((color, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => {
                    updateColor(index, e.target.value);
                    generateCss();
                  }}
                  className="w-10 h-10 cursor-pointer border rounded"
                />
                <button
                  onClick={() => removeColor(index)}
                  disabled={colors.length <= 2}
                  className="p-1 text-gray-500 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={addColor}
              disabled={colors.length >= 10}
              className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-2xl leading-none">+</span>
              Adicionar cor
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={randomizeAll}
              className="btn-outline"
            >
              Aleatorizar todas
            </button>
            <button
              onClick={() => {
                setColors([generateRandomColor(), generateRandomColor()]);
                generateCss();
              }}
              className="btn-outline"
            >
              Nova paleta
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Pré-visualização</label>
          <div
            className="w-full h-48 rounded-lg border"
            style={{ background: cssOutput || `linear-gradient(${direction}, ${colors.join(', ')})` }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">CSS gerado</label>
          <div className="relative">
            <textarea
              value={cssOutput || `linear-gradient(${direction}, ${colors.join(', ')})`}
              readOnly
              rows={3}
              className="input font-mono text-sm pr-12"
            />
            <button
              onClick={copyCss}
              className="absolute right-3 top-3 text-gray-500 hover:text-primary-500"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  <span className="sr-only">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span className="sr-only">Copiar CSS</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t">
          <button
            onClick={copyCss}
            className="flex-1 btn-primary"
          >
            {copied ? (
              <>
                <Check className="mr-2" size={16} />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="mr-2" size={16} />
                Copiar CSS
              </>
            )}
          </button>
          <button
            onClick={downloadCss}
            className="flex-1 btn-outline"
          >
            <Download className="mr-2" size={16} />
            Baixar .css
          </button>
        </div>
      </div>
    </div>
  );
};

export default GradientGenerate;