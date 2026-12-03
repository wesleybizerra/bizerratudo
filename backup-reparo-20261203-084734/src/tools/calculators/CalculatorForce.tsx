import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'force' | 'mass' | 'acceleration' | 'weight' | 'friction' | 'centripetal' | 'gravitational';

export const CalculatorForce = () => {
  const [calcType, setCalcType] = useState<CalcType>('force');
  const [mass, setMass] = useState('');
  const [acceleration, setAcceleration] = useState('');
  const [force, setForce] = useState('');
  const [gravity, setGravity] = useState('9.81');
  const [coefficient, setCoefficient] = useState('');
  const [normalForce, setNormalForce] = useState('');
  const [velocity, setVelocity] = useState('');
  const [radius, setRadius] = useState('');
  const [mass1, setMass1] = useState('');
  const [mass2, setMass2] = useState('');
  const [distance, setDistance] = useState('');
  const [unitMass, setUnitMass] = useState<'kg' | 'g' | 'lb'>('kg');
  const [unitForce, setUnitForce] = useState<'N' | 'kN' | 'lbf' | 'kgf'>('N');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const G = 6.67430e-11; // Gravitational constant

  const toKg = (val: number, unit: string): number => {
    switch (unit) {
      case 'g': return val / 1000;
      case 'lb': return val * 0.453592;
      default: return val;
    }
  };

  const toN = (val: number, unit: string): number => {
    switch (unit) {
      case 'kN': return val * 1000;
      case 'lbf': return val * 4.44822;
      case 'kgf': return val * 9.80665;
      default: return val;
    }
  };

  const fromN = (val: number, unit: string): number => {
    switch (unit) {
      case 'kN': return val / 1000;
      case 'lbf': return val / 4.44822;
      case 'kgf': return val / 9.80665;
      default: return val;
    }
  };

  const calculate = () => {
    const m = toKg(parseFloat(mass), unitMass);
    const a = parseFloat(acceleration);
    const F = toN(parseFloat(force), unitForce);
    const g = parseFloat(gravity);
    const mu = parseFloat(coefficient);
    const Fn = toN(parseFloat(normalForce), unitForce);
    const v = parseFloat(velocity);
    const r = parseFloat(distance); // using distance as radius for centripetal
    const m1 = toKg(parseFloat(mass1), unitMass);
    const m2 = toKg(parseFloat(mass2), unitMass);
    const d = parseFloat(distance);
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'force':
          if (isNaN(m) || isNaN(a) || m <= 0) { setError('Massa e aceleração válidas (massa > 0).'); return; }
          res = m * a;
          label = `Força (2ª Lei de Newton): ${fromN(res, unitForce).toFixed(4)} ${unitForce}
Massa: ${mass} ${unitMass}
Aceleração: ${a} m/s²
Também: ${(res / 1000).toFixed(4)} kN | ${(res / 4.44822).toFixed(4)} lbf | ${(res / 9.80665).toFixed(4)} kgf`;
          break;

        case 'mass':
          if (isNaN(F) || isNaN(a) || a <= 0) { setError('Força e aceleração válidas (aceleração > 0).'); return; }
          res = F / a;
          label = `Massa: ${(res / (unitMass === 'kg' ? 1 : unitMass === 'g' ? 0.001 : 0.453592)).toFixed(4)} ${unitMass}
Força: ${force} ${unitForce}
Aceleração: ${a} m/s²`;
          break;

        case 'acceleration':
          if (isNaN(F) || isNaN(m) || m <= 0) { setError('Força e massa válidas (massa > 0).'); return; }
          res = F / m;
          label = `Aceleração: ${res.toFixed(4)} m/s²
Força: ${force} ${unitForce}
Massa: ${mass} ${unitMass}
Em g's: ${(res / g).toFixed(4)} g`;
          break;

        case 'weight':
          if (isNaN(m) || m <= 0) { setError('Massa válida (> 0).'); return; }
          res = m * g;
          label = `Peso (Força gravitacional): ${fromN(res, unitForce).toFixed(4)} ${unitForce}
Massa: ${mass} ${unitMass}
Gravidade local: ${g} m/s²
Na Terra (9.81): ${fromN(m * 9.81, unitForce).toFixed(4)} ${unitForce}
Na Lua (1.62): ${fromN(m * 1.62, unitForce).toFixed(4)} ${unitForce}
Em Marte (3.71): ${fromN(m * 3.71, unitForce).toFixed(4)} ${unitForce}`;
          break;

        case 'friction':
          if (isNaN(mu) || isNaN(Fn) || mu < 0) { setError('Coeficiente e força normal válidos.'); return; }
          res = mu * Fn;
          label = `Força de atrito: ${fromN(res, unitForce).toFixed(4)} ${unitForce}
Coeficiente (μ): ${mu}
Força normal: ${normalForce} ${unitForce}
Atrito estático máx: μₛ × N
Atrito cinético: μₖ × N`;
          break;

        case 'centripetal':
          if (isNaN(m) || isNaN(v) || isNaN(r) || m <= 0 || r <= 0) { setError('Massa, velocidade e raio válidos.'); return; }
          res = m * v * v / r;
          const aCent = v * v / r;
          label = `Força centrípeta: ${fromN(res, unitForce).toFixed(4)} ${unitForce}
Massa: ${mass} ${unitMass}
Velocidade: ${v} m/s
Raio: ${r} m
Aceleração centrípeta: ${aCent.toFixed(4)} m/s² (${(aCent/g).toFixed(4)} g)
Período: ${(2 * Math.PI * r / v).toFixed(4)} s`;
          break;

        case 'gravitational':
          if (isNaN(m1) || isNaN(m2) || isNaN(d) || m1 <= 0 || m2 <= 0 || d <= 0) { setError('Massas e distância válidas (> 0).'); return; }
          res = G * m1 * m2 / (d * d);
          label = `Força gravitacional (Lei de Newton): ${res.toExponential(4)} N
Massa 1: ${mass1} ${unitMass}
Massa 2: ${mass2} ${unitMass}
Distância: ${d} m
Constante G: ${G} N·m²/kg²`;
          break;
      }

      setResult(label);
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
    a.download = 'calculadora-forca.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setMass('');
    setAcceleration('');
    setForce('');
    setGravity('9.81');
    setCoefficient('');
    setNormalForce('');
    setVelocity('');
    setDistance('');
    setMass1('');
    setMass2('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Força (Física)</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule força, massa, aceleração, peso, atrito, força centrípeta ou gravitacional.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'force', label: 'Força (F=ma)' },
            { id: 'mass', label: 'Massa' },
            { id: 'acceleration', label: 'Aceleração' },
            { id: 'weight', label: 'Peso' },
            { id: 'friction', label: 'Atrito' },
            { id: 'centripetal', label: 'Centrípeta' },
            { id: 'gravitational', label: 'Gravitacional' },
          ].map(type => (
            <button
              key={type.id}
              onClick={() => { setCalcType(type.id as CalcType); clearAll(); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                calcType === type.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(calcType !== 'mass' && calcType !== 'friction' && calcType !== 'gravitational') && (
            <div>
              <label className="block text-sm font-medium mb-1">Massa</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.001"
                  min="0"
                  value={mass}
                  onChange={(e) => setMass(e.target.value)}
                  placeholder="Valor"
                  className="input flex-1"
                />
                <select value={unitMass} onChange={(e) => setUnitMass(e.target.value as any)} className="input w-20">
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="lb">lb</option>
                </select>
              </div>
            </div>
          )}
          {(calcType === 'force' || calcType === 'mass' || calcType === 'acceleration') && (
            <div>
              <label className="block text-sm font-medium mb-1">Aceleração (m/s²)</label>
              <input
                type="number"
                step="0.01"
                value={acceleration}
                onChange={(e) => setAcceleration(e.target.value)}
                placeholder="Ex: 9.81"
                className="input"
              />
            </div>
          )}
          {(calcType === 'force' || calcType === 'mass' || calcType === 'acceleration') && (
            <div>
              <label className="block text-sm font-medium mb-1">Força</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.01"
                  value={force}
                  onChange={(e) => setForce(e.target.value)}
                  placeholder="Valor"
                  className="input flex-1"
                />
                <select value={unitForce} onChange={(e) => setUnitForce(e.target.value as any)} className="input w-20">
                  <option value="N">N</option>
                  <option value="kN">kN</option>
                  <option value="lbf">lbf</option>
                  <option value="kgf">kgf</option>
                </select>
              </div>
            </div>
          )}
          {calcType === 'weight' && (
            <div>
              <label className="block text-sm font-medium mb-1">Gravidade (m/s²)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={gravity}
                onChange={(e) => setGravity(e.target.value)}
                placeholder="9.81"
                className="input"
              />
            </div>
          )}
          {calcType === 'friction' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Coeficiente de atrito (μ)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={coefficient}
                  onChange={(e) => setCoefficient(e.target.value)}
                  placeholder="Ex: 0.3"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Força Normal</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={normalForce}
                    onChange={(e) => setNormalForce(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitForce} onChange={(e) => setUnitForce(e.target.value as any)} className="input w-20">
                    <option value="N">N</option>
                    <option value="kN">kN</option>
                    <option value="lbf">lbf</option>
                    <option value="kgf">kgf</option>
                  </select>
                </div>
              </div>
            </>
          )}
          {calcType === 'centripetal' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Velocidade (m/s)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={velocity}
                  onChange={(e) => setVelocity(e.target.value)}
                  placeholder="Ex: 10"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Raio (m)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                  placeholder="Ex: 5"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'gravitational' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Massa 1</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    value={mass1}
                    onChange={(e) => setMass1(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitMass} onChange={(e) => setUnitMass(e.target.value as any)} className="input w-20">
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                    <option value="lb">lb</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Massa 2</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    value={mass2}
                    onChange={(e) => setMass2(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitMass} onChange={(e) => setUnitMass(e.target.value as any)} className="input w-20">
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                    <option value="lb">lb</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Distância (m)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                  placeholder="Ex: 1"
                  className="input"
                />
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular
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
          <strong>Fórmulas:</strong><br />
          F = m·a (2ª Lei de Newton) | P = m·g | F_atrito = μ·N | F_centrípeta = m·v²/r<br />
          F_grav = G·m₁·m₂/r² (G = 6.674×10⁻¹¹ N·m²/kg²)
        </div>
      </div>
    </div>
  );
};

export default CalculatorForce;