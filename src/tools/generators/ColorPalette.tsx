import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

const generateRandomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const rgbToHex = (r: number, g: number, b: number) => {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
};

const generateComplementary = (hex: string) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return [];
  const complement = {
    r: 255 - rgb.r,
    g: 255 - rgb.g,
    b: 255 - rgb.b
  };
  return [hex, rgbToHex(complement.r, complement.g, complement.b)];
};

const generateAnalogous = (hex: string) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return [hex];
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return [
    hex,
    hslToHex(hsl.h + 30, hsl.s, hsl.l),
    hslToHex(hsl.h - 30, hsl.s, hsl.l)
  ];
};

const generateTriadic = (hex: string) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return [hex];
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return [
    hex,
    hslToHex(hsl.h + 120, hsl.s, hsl.l),
    hslToHex(hsl.h + 240, hsl.s, hsl.l)
  ];
};

const generateMonochromatic = (hex: string) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return [hex];
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return [
    hslToHex(hsl.h, hsl.s, Math.min(1, hsl.l + 0.3)),
    hslToHex(hsl.h, hsl.s, Math.min(1, hsl.l + 0.15)),
    hex,
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 0.15)),
    hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 0.3))
  ];
};

const rgbToHsl = (r: number, g: number, b: number) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: h * 360, s, l };
};

const hslToHex = (h: number, s: number, l: number) => {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return rgbToHex(Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255));
};

const paletteTypes = [
  { id: 'complementary', name: 'Complementar', fn: generateComplementary },
  { id: 'analogous', name: 'Análoga', fn: generateAnalogous },
  { id: 'triadic', name: 'Triádica', fn: generateTriadic },
  { id: 'monochromatic', name: 'Monocromática', fn: generateMonochromatic },
];

export const ColorPalette = () => {
  const [baseColor, setBaseColor] = useState(generateRandomColor());
  const [paletteType, setPaletteType] = useState('complementary');
  const [palette, setPalette] = useState<string[]>([]);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const generatePalette = () => {
    const type = paletteTypes.find(t => t.id === paletteType);
    if (type) {
      setPalette(type.fn(baseColor));
    }
  };

  const handleBaseColorChange = (color: string) => {
    setBaseColor(color);
    generatePalette();
  };

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const downloadPalette = () => {
    const content = palette.join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'paleta-cores.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Gerador de paletas de cores</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Crie paletas de cores harmônicas baseadas em uma cor base.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Cor base</label>
            <input
              type="color"
              value={baseColor}
              onChange={(e) => handleBaseColorChange(e.target.value)}
              className="w-full h-12 cursor-pointer border rounded"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 w-full">
              <input
                type="checkbox"
                checked={false}
                onChange={() => setBaseColor(generateRandomColor())}
                className="rounded"
              />
              <span className="text-sm">Cor aleatória</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tipo de paleta</label>
          <div className="flex flex-wrap gap-2">
            {paletteTypes.map(type => (
              <button
                key={type.id}
                onClick={() => setPaletteType(type.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  paletteType === type.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Paleta gerada ({palette.length} cores)</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {palette.map((color, index) => (
              <div key={index} className="group relative">
                <div
                  className="aspect-square rounded-lg border cursor-pointer transition-transform group-hover:scale-105"
                  style={{ backgroundColor: color }}
                  onClick={() => copyColor(color)}
                />
                <div className="mt-2 text-center">
                  <p className="font-mono text-sm text-gray-700 dark:text-gray-300">{color}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {copiedColor === color ? 'Copiado!' : 'Clique para copiar'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {palette.length > 0 && (
          <div className="flex gap-2 pt-4 border-t">
            <button
              onClick={downloadPalette}
              className="flex-1 btn-outline"
            >
              <Download className="mr-2" size={16} />
              Baixar (TXT)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorPalette;