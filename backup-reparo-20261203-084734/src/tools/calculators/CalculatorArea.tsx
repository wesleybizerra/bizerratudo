import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type ShapeType = 'rectangle' | 'square' | 'triangle' | 'circle' | 'trapezoid' | 'parallelogram' | 'rhombus' | 'ellipse' | 'sector' | 'ring';

export const CalculatorArea = () => {
  const [shape, setShape] = useState<ShapeType>('rectangle');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [h, setH] = useState('');
  const [r, setR] = useState('');
  const [angle, setAngle] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const va = parseFloat(a);
    const vb = parseFloat(b);
    const vc = parseFloat(c);
    const vh = parseFloat(h);
    const vr = parseFloat(r);
    const vAngle = parseFloat(angle);
    setError('');

    try {
      let area = 0;
      let label = '';
      let formula = '';

      switch (shape) {
        case 'rectangle':
          if (isNaN(va) || isNaN(vb) || va <= 0 || vb <= 0) { setError('Base e altura devem ser positivos.'); return; }
          area = va * vb;
          formula = 'Área = base × altura';
          label = `Retângulo\nBase: ${va}\nAltura: ${vb}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'square':
          if (isNaN(va) || va <= 0) { setError('Lado deve ser positivo.'); return; }
          area = va * va;
          formula = 'Área = lado²';
          label = `Quadrado\nLado: ${va}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'triangle':
          if (isNaN(va) || isNaN(vh) || va <= 0 || vh <= 0) { setError('Base e altura devem ser positivos.'); return; }
          area = va * vh / 2;
          formula = 'Área = (base × altura) / 2';
          label = `Triângulo\nBase: ${va}\nAltura: ${vh}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'circle':
          if (isNaN(vr) || vr <= 0) { setError('Raio deve ser positivo.'); return; }
          area = Math.PI * vr * vr;
          formula = 'Área = π × raio²';
          label = `Círculo\nRaio: ${vr}\nDiâmetro: ${(2 * vr).toFixed(4)}\nCircunferência: ${(2 * Math.PI * vr).toFixed(4)}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'trapezoid':
          if (isNaN(va) || isNaN(vb) || isNaN(vh) || va <= 0 || vb <= 0 || vh <= 0) { setError('Bases e altura devem ser positivos.'); return; }
          area = (va + vb) * vh / 2;
          formula = 'Área = (base maior + base menor) × altura / 2';
          label = `Trapézio\nBase maior: ${va}\nBase menor: ${vb}\nAltura: ${vh}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'parallelogram':
          if (isNaN(va) || isNaN(vh) || va <= 0 || vh <= 0) { setError('Base e altura devem ser positivos.'); return; }
          area = va * vh;
          formula = 'Área = base × altura';
          label = `Paralelogramo\nBase: ${va}\nAltura: ${vh}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'rhombus':
          if (isNaN(va) || isNaN(vb) || va <= 0 || vb <= 0) { setError('Diagonais devem ser positivas.'); return; }
          area = va * vb / 2;
          formula = 'Área = (diagonal maior × diagonal menor) / 2';
          label = `Losango\nDiagonal maior: ${va}\nDiagonal menor: ${vb}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'ellipse':
          if (isNaN(va) || isNaN(vb) || va <= 0 || vb <= 0) { setError('Eixos devem ser positivos.'); return; }
          area = Math.PI * va * vb;
          formula = 'Área = π × semi-eixo maior × semi-eixo menor';
          label = `Elipse\nSemi-eixo maior: ${va}\nSemi-eixo menor: ${vb}\nÁrea: ${area.toFixed(4)}`;
          break;

        case 'sector':
          if (isNaN(vr) || isNaN(vAngle) || vr <= 0 || vAngle <= 0 || vAngle > 360) { setError('Raio positivo e ângulo entre 0 e 360°.'); return; }
          area = Math.PI * vr * vr * vAngle / 360;
          formula = 'Área = π × raio² × (ângulo / 360)';
          const arcLength = 2 * Math.PI * vr * vAngle / 360;
          label = `Setor Circular\nRaio: ${vr}\nÂngulo: ${vAngle}°\nÁrea: ${area.toFixed(4)}\nComprimento do arco: ${arcLength.toFixed(4)}`;
          break;

        case 'ring':
          if (isNaN(va) || isNaN(vb) || va <= 0 || vb <= 0 || va <= vb) { setError('Raio externo deve ser maior que o interno.'); return; }
          area = Math.PI * (va * va - vb * vb);
          formula = 'Área = π × (R² - r²)';
          label = `Anel (Coroa Circular)\nRaio externo (R): ${va}\nRaio interno (r): ${vb}\nÁrea: ${area.toFixed(4)}`;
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
    a.download = 'calculadora-area.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setA('');
    setB('');
    setC('');
    setH('');
    setR('');
    setAngle('');
    setResult('');
    setError('');
  };

  const shapeLabels: Record<ShapeType, { label: string; fields: string[] }> = {
    rectangle: { label: 'Retângulo', fields: ['a', 'b'] },
    square: { label: 'Quadrado', fields: ['a'] },
    triangle: { label: 'Triângulo', fields: ['a', 'h'] },
    circle: { label: 'Círculo', fields: ['r'] },
    trapezoid: { label: 'Trapézio', fields: ['a', 'b', 'h'] },
    parallelogram: { label: 'Paralelogramo', fields: ['a', 'h'] },
    rhombus: { label: 'Losango', fields: ['a', 'b'] },
    ellipse: { label: 'Elipse', fields: ['a', 'b'] },
    sector: { label: 'Setor Circular', fields: ['r', 'angle'] },
    ring: { label: 'Anel/Coroa', fields: ['a', 'b'] },
  };

  const fieldLabels = {
    a: shape === 'circle' || shape === 'sector' ? 'Raio' : shape === 'ring' ? 'Raio externo (R)' : shape === 'rhombus' ? 'Diagonal maior' : shape === 'ellipse' ? 'Semi-eixo maior' : shape === 'triangle' || shape === 'parallelogram' ? 'Base' : shape === 'trapezoid' ? 'Base maior' : 'Lado/Base',
    b: shape === 'trapezoid' ? 'Base menor' : shape === 'rhombus' ? 'Diagonal menor' : shape === 'ellipse' ? 'Semi-eixo menor' : shape === 'ring' ? 'Raio interno (r)' : 'Altura/Lado',
    h: 'Altura',
    r: 'Raio',
    angle: 'Ângulo (graus)',
    c: 'Lado/Outro',
  };

  const currentShape = shapeLabels[shape];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Área</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule a área de diversas figuras geométricas planas.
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
                min="0"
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
                min="0"
                value={r}
                onChange={(e) => setR(e.target.value)}
                placeholder="Ex: 5"
                className="input"
              />
            </div>
          )}
          {currentShape.fields.includes('angle') && (
            <div>
              <label className="block text-sm font-medium mb-1">{fieldLabels.angle}</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="360"
                value={angle}
                onChange={(e) => setAngle(e.target.value)}
                placeholder="Ex: 90"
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
            Calcular Área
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
                rows={8}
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
          <strong>Fórmulas de Área:</strong><br />
          Retângulo: b × h | Quadrado: a² | Triângulo: b × h / 2 | Círculo: πr²<br />
          Trapézio: (B + b) × h / 2 | Paralelogramo: b × h | Losango: D × d / 2<br />
          Elipse: π × a × b | Setor: πr² × θ/360 | Anel: π(R² - r²)
        </div>
      </div>
    </div>
  );
};

export default CalculatorArea;