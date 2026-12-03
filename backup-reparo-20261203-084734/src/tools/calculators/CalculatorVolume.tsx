import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type ShapeType = 'cube' | 'box' | 'cylinder' | 'cone' | 'sphere' | 'pyramid' | 'prism' | 'torus' | 'ellipsoid' | 'capsule';

export const CalculatorVolume = () => {
  const [shape, setShape] = useState<ShapeType>('box');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [h, setH] = useState('');
  const [r, setR] = useState('');
  const [r2, setR2] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const va = parseFloat(a);
    const vb = parseFloat(b);
    const vc = parseFloat(c);
    const vh = parseFloat(h);
    const vr = parseFloat(r);
    const vr2 = parseFloat(r2);
    setError('');

    try {
      let volume = 0;
      let surfaceArea = 0;
      let label = '';
      let formula = '';

      switch (shape) {
        case 'cube':
          if (isNaN(va) || va <= 0) { setError('Aresta deve ser positiva.'); return; }
          volume = va * va * va;
          surfaceArea = 6 * va * va;
          formula = 'Volume = a³ | Área = 6a²';
          label = `Cubo\nAresta: ${va}\nVolume: ${volume.toFixed(4)}\nÁrea total: ${surfaceArea.toFixed(4)}`;
          break;

        case 'box':
          if (isNaN(va) || isNaN(vb) || isNaN(vh) || va <= 0 || vb <= 0 || vh <= 0) { setError('Dimensões devem ser positivas.'); return; }
          volume = va * vb * vh;
          surfaceArea = 2 * (va * vb + va * vh + vb * vh);
          formula = 'Volume = C × L × A | Área = 2(CL + CA + LA)';
          label = `Paralelepípedo (Caixa)\nComprimento: ${va}\nLargura: ${vb}\nAltura: ${vh}\nVolume: ${volume.toFixed(4)}\nÁrea total: ${surfaceArea.toFixed(4)}`;
          break;

        case 'cylinder':
          if (isNaN(vr) || isNaN(vh) || vr <= 0 || vh <= 0) { setError('Raio e altura devem ser positivos.'); return; }
          volume = Math.PI * vr * vr * vh;
          surfaceArea = 2 * Math.PI * vr * (vr + vh);
          formula = 'Volume = πr²h | Área = 2πr(r + h)';
          label = `Cilindro\nRaio: ${vr}\nAltura: ${vh}\nDiâmetro: ${(2 * vr).toFixed(4)}\nVolume: ${volume.toFixed(4)}\nÁrea total: ${surfaceArea.toFixed(4)}\nÁrea lateral: ${(2 * Math.PI * vr * vh).toFixed(4)}`;
          break;

        case 'cone':
          if (isNaN(vr) || isNaN(vh) || vr <= 0 || vh <= 0) { setError('Raio e altura devem ser positivos.'); return; }
          volume = Math.PI * vr * vr * vh / 3;
          const slant = Math.sqrt(vr * vr + vh * vh);
          surfaceArea = Math.PI * vr * (vr + slant);
          formula = 'Volume = πr²h/3 | Área = πr(r + g) onde g = √(r²+h²)';
          label = `Cone\nRaio da base: ${vr}\nAltura: ${vh}\nGeratriz: ${slant.toFixed(4)}\nVolume: ${volume.toFixed(4)}\nÁrea total: ${surfaceArea.toFixed(4)}\nÁrea lateral: ${(Math.PI * vr * slant).toFixed(4)}`;
          break;

        case 'sphere':
          if (isNaN(vr) || vr <= 0) { setError('Raio deve ser positivo.'); return; }
          volume = 4 * Math.PI * vr * vr * vr / 3;
          surfaceArea = 4 * Math.PI * vr * vr;
          formula = 'Volume = 4πr³/3 | Área = 4πr²';
          label = `Esfera\nRaio: ${vr}\nDiâmetro: ${(2 * vr).toFixed(4)}\nVolume: ${volume.toFixed(4)}\nÁrea superficial: ${surfaceArea.toFixed(4)}`;
          break;

        case 'pyramid':
          if (isNaN(va) || isNaN(vb) || isNaN(vh) || va <= 0 || vb <= 0 || vh <= 0) { setError('Base e altura devem ser positivas.'); return; }
          volume = va * vb * vh / 3;
          const slant1 = Math.sqrt((vb/2)*(vb/2) + vh*vh);
          const slant2 = Math.sqrt((va/2)*(va/2) + vh*vh);
          surfaceArea = va * vb + va * slant1 + vb * slant2;
          formula = 'Volume = Ab × h / 3 | Área = Ab + Al';
          label = `Pirâmide (base retangular)\nBase: ${va} × ${vb}\nAltura: ${vh}\nVolume: ${volume.toFixed(4)}\nÁrea total: ${surfaceArea.toFixed(4)}\nÁrea da base: ${(va * vb).toFixed(4)}`;
          break;

        case 'prism':
          if (isNaN(va) || isNaN(vh) || va <= 0 || vh <= 0) { setError('Área da base e altura devem ser positivas.'); return; }
          volume = va * vh;
          formula = 'Volume = Área da base × altura';
          label = `Prisma (base qualquer)\nÁrea da base: ${va}\nAltura: ${vh}\nVolume: ${volume.toFixed(4)}`;
          break;

        case 'torus':
          if (isNaN(vr) || isNaN(vr2) || vr <= 0 || vr2 <= 0 || vr <= vr2) { setError('Raio maior (R) deve ser > raio menor (r).'); return; }
          volume = 2 * Math.PI * Math.PI * vr * vr2 * vr2;
          surfaceArea = 4 * Math.PI * Math.PI * vr * vr2;
          formula = 'Volume = 2π²Rr² | Área = 4π²Rr';
          label = `Toro (Anel/Donut)\nRaio maior (R): ${vr}\nRaio menor (r): ${vr2}\nVolume: ${volume.toFixed(4)}\nÁrea superficial: ${surfaceArea.toFixed(4)}`;
          break;

        case 'ellipsoid':
          if (isNaN(va) || isNaN(vb) || isNaN(vc) || va <= 0 || vb <= 0 || vc <= 0) { setError('Eixos devem ser positivos.'); return; }
          volume = 4 * Math.PI * va * vb * vc / 3;
          // Approximate surface area (Knud Thomsen formula)
          const p = 1.6075;
          surfaceArea = 4 * Math.PI * Math.pow((Math.pow(va * vb, p) + Math.pow(va * vc, p) + Math.pow(vb * vc, p)) / 3, 1/p);
          formula = 'Volume = 4πabc/3 | Área ≈ 4π[((ab)^p+(ac)^p+(bc)^p)/3]^(1/p)';
          label = `Elipsoide\nSemi-eixos: ${va}, ${vb}, ${vc}\nVolume: ${volume.toFixed(4)}\nÁrea superficial (aprox): ${surfaceArea.toFixed(4)}`;
          break;

        case 'capsule':
          if (isNaN(vr) || isNaN(vh) || vr <= 0 || vh < 0) { setError('Raio positivo, altura do cilindro ≥ 0.'); return; }
          const cylHeight = vh;
          volume = Math.PI * vr * vr * cylHeight + 4 * Math.PI * vr * vr * vr / 3;
          surfaceArea = 2 * Math.PI * vr * cylHeight + 4 * Math.PI * vr * vr;
          formula = 'Volume = πr²h + 4πr³/3 | Área = 2πrh + 4πr²';
          label = `Cápsula (Cilindro + 2 hemisférios)\nRaio: ${vr}\nAltura do cilindro: ${cylHeight}\nAltura total: ${(cylHeight + 2 * vr).toFixed(4)}\nVolume: ${volume.toFixed(4)}\nÁrea superficial: ${surfaceArea.toFixed(4)}`;
          break;
      }

      setResult(`${label}\n\nFórmula: ${formula}`);
      setCopied(false);
    } catch (err) {
      console.error(err);
      setError('Erro no cálculo.');
      setResult('');
    }
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResult = () => {
    if (!result) return;
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'calculadora-volume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setA('');
    setB('');
    setC('');
    setH('');
    setR('');
    setR2('');
    setResult('');
    setError('');
  };

  const shapeLabels: Record<ShapeType, { label: string; fields: string[] }> = {
    cube: { label: 'Cubo', fields: ['a'] },
    box: { label: 'Caixa/Paralelepípedo', fields: ['a', 'b', 'h'] },
    cylinder: { label: 'Cilindro', fields: ['r', 'h'] },
    cone: { label: 'Cone', fields: ['r', 'h'] },
    sphere: { label: 'Esfera', fields: ['r'] },
    pyramid: { label: 'Pirâmide (base ret.)', fields: ['a', 'b', 'h'] },
    prism: { label: 'Prisma (base qualquer)', fields: ['a', 'h'] },
    torus: { label: 'Toro/Anel', fields: ['r', 'r2'] },
    ellipsoid: { label: 'Elipsoide', fields: ['a', 'b', 'c'] },
    capsule: { label: 'Cápsula', fields: ['r', 'h'] },
  };

  const fieldLabels = {
    a: shape === 'prism' ? 'Área da base' : shape === 'pyramid' ? 'Base (comprimento)' : 'Aresta/Comprimento',
    b: shape === 'pyramid' ? 'Base (largura)' : 'Largura',
    h: shape === 'capsule' ? 'Altura do cilindro' : 'Altura',
    r: shape === 'torus' ? 'Raio maior (R)' : 'Raio',
    r2: 'Raio menor (r)',
    c: 'Terceiro semi-eixo',
  };

  const currentShape = shapeLabels[shape];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Volume e Área Superficial</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule volume e área de sólidos geométricos tridimensionais.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {Object.entries(shapeLabels).map(([key, value]) => (
            <button
              key={key}
              onClick={() => { setShape(key as ShapeType); clearAll(); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                shape === key
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {currentShape.fields.includes('a') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.a}</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="Ex: 10"
                className="input"
              />
            </div>
          )}
          {currentShape.fields.includes('b') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.b}</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="Ex: 5"
                className="input"
              />
            </div>
          )}
          {currentShape.fields.includes('h') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.h}</label>
              <input
                type="number"
                step="0.01"
                min={shape === 'capsule' ? 0 : 0.01}
                value={h}
                onChange={(e) => setH(e.target.value)}
                placeholder="Ex: 8"
                className="input"
              />
            </div>
          )}
          {currentShape.fields.includes('r') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.r}</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={r}
                onChange={(e) => setR(e.target.value)}
                placeholder="Ex: 5"
                className="input"
              />
            </div>
          )}
          {currentShape.fields.includes('r2') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.r2}</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={r2}
                onChange={(e) => setR2(e.target.value)}
                placeholder="Ex: 2"
                className="input"
              />
            </div>
          )}
          {currentShape.fields.includes('c') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.c}</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={c}
                onChange={(e) => setC(e.target.value)}
                placeholder="Ex: 3"
                className="input"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular Volume
          </button>
          <button
            onClick={clearAll}
            className="btn-outline"
          >
            <X className="mr-2" size={16} />
            Limpar
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-100 text-red-800 rounded text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <div className="relative">
              <textarea
                value={result}
                readOnly
                rows={10}
                className="input text-lg font-mono pr-12"
              />
              <button
                onClick={copyResult}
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
                    <span className="sr-only">Copiar resultado</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={downloadResult}
                className="btn-outline"
              >
                <Download className="mr-2" size={16} />
                Baixar .txt
              </button>
            </div>
          </div>
        )}

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
          <strong>Fórmulas de Volume:</strong><br />
          Cubo: a³ | Caixa: C×L×A | Cilindro: πr²h | Cone: πr²h/3 | Esfera: 4πr³/3<br />
          Pirâmide: Ab×h/3 | Prisma: Ab×h | Toro: 2π²Rr² | Elipsoide: 4πabc/3 | Cápsula: πr²h + 4πr³/3
        </div>
      </div>
    </div>
  );
};

export default CalculatorVolume;