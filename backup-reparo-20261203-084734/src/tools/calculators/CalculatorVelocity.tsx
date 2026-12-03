import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'velocity' | 'distance' | 'time' | 'acceleration' | 'freefall';

export const CalculatorVelocity = () => {
  const [calcType, setCalcType] = useState<CalcType>('velocity');
  const [distance, setDistance] = useState('');
  const [time, setTime] = useState('');
  const [velocity, setVelocity] = useState('');
  const [acceleration, setAcceleration] = useState('');
  const [initialVelocity, setInitialVelocity] = useState('0');
  const [height, setHeight] = useState('');
  const [gravity, setGravity] = useState('9.81');
  const [unitDist, setUnitDist] = useState<'m' | 'km' | 'ft' | 'mi'>('m');
  const [unitTime, setUnitTime] = useState<'s' | 'min' | 'h'>('s');
  const [unitVel, setUnitVel] = useState<'ms' | 'kmh' | 'mph' | 'fts'>('ms');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const toMeters = (val: number, unit: string): number => {
    switch (unit) {
      case 'km': return val * 1000;
      case 'ft': return val * 0.3048;
      case 'mi': return val * 1609.34;
      default: return val;
    }
  };

  const fromMeters = (val: number, unit: string): number => {
    switch (unit) {
      case 'km': return val / 1000;
      case 'ft': return val / 0.3048;
      case 'mi': return val / 1609.34;
      default: return val;
    }
  };

  const toSeconds = (val: number, unit: string): number => {
    switch (unit) {
      case 'min': return val * 60;
      case 'h': return val * 3600;
      default: return val;
    }
  };

  const fromSeconds = (val: number, unit: string): number => {
    switch (unit) {
      case 'min': return val / 60;
      case 'h': return val / 3600;
      default: return val;
    }
  };

  const toMs = (val: number, unit: string): number => {
    switch (unit) {
      case 'kmh': return val / 3.6;
      case 'mph': return val * 0.44704;
      case 'fts': return val * 0.3048;
      default: return val;
    }
  };

  const fromMs = (val: number, unit: string): number => {
    switch (unit) {
      case 'kmh': return val * 3.6;
      case 'mph': return val / 0.44704;
      case 'fts': return val / 0.3048;
      default: return val;
    }
  };

  const calculate = () => {
    const d = parseFloat(distance);
    const t = parseFloat(time);
    const v = parseFloat(velocity);
    const a = parseFloat(acceleration);
    const v0 = parseFloat(initialVelocity);
    const h = parseFloat(height);
    const g = parseFloat(gravity);
    setError('');

    try {
      let res = 0;
      let label = '';

      const dSI = toMeters(d, unitDist);
      const tSI = toSeconds(t, unitTime);
      const vSI = toMs(v, unitVel);
      const aSI = toMs(a, unitVel) / (unitTime === 's' ? 1 : unitTime === 'min' ? 60 : 3600);

      switch (calcType) {
        case 'velocity':
          if (isNaN(dSI) || isNaN(tSI) || tSI <= 0) { setError('Distância e tempo válidos (tempo > 0).'); return; }
          res = dSI / tSI;
          label = `Velocidade média: ${fromMs(res, unitVel).toFixed(4)} ${unitVel === 'ms' ? 'm/s' : unitVel === 'kmh' ? 'km/h' : unitVel === 'mph' ? 'mph' : 'ft/s'}
Distância: ${d} ${unitDist}
Tempo: ${t} ${unitTime}
Também: ${(res * 3.6).toFixed(2)} km/h | ${(res / 0.44704).toFixed(2)} mph`;
          break;

        case 'distance':
          if (isNaN(vSI) || isNaN(tSI) || tSI <= 0) { setError('Velocidade e tempo válidos.'); return; }
          res = vSI * tSI;
          label = `Distância: ${fromMeters(res, unitDist).toFixed(4)} ${unitDist}
Velocidade: ${v} ${unitVel}
Tempo: ${t} ${unitTime}`;
          break;

        case 'time':
          if (isNaN(dSI) || isNaN(vSI) || vSI <= 0) { setError('Distância e velocidade válidas (velocidade > 0).'); return; }
          res = dSI / vSI;
          label = `Tempo: ${fromSeconds(res, unitTime).toFixed(4)} ${unitTime}
Distância: ${d} ${unitDist}
Velocidade: ${v} ${unitVel}`;
          break;

        case 'acceleration':
          if (isNaN(vSI) || isNaN(v0) || isNaN(tSI) || tSI <= 0) { setError('Velocidade final, inicial e tempo válidos.'); return; }
          res = (vSI - toMs(v0, unitVel)) / tSI;
          label = `Aceleração: ${(res * (unitTime === 's' ? 1 : unitTime === 'min' ? 60 : 3600)).toFixed(4)} ${unitVel}/${unitTime}²
Vel. final: ${v} ${unitVel}
Vel. inicial: ${initialVelocity} ${unitVel}
Tempo: ${t} ${unitTime}
Também: ${res.toFixed(4)} m/s²`;
          break;

        case 'freefall':
          if (isNaN(h) || h <= 0) { setError('Altura válida (> 0).'); return; }
          const fallTime = Math.sqrt(2 * h / g);
          const finalVel = g * fallTime;
          label = `Queda livre de ${h} m (g = ${g} m/s²)
Tempo de queda: ${fallTime.toFixed(3)} s
Velocidade final: ${finalVel.toFixed(2)} m/s (${(finalVel * 3.6).toFixed(2)} km/h)
Energia potencial inicial: m × ${(g * h).toFixed(2)} J/kg`;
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
    a.download = 'calculadora-velocidade.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setDistance('');
    setTime('');
    setVelocity('');
    setAcceleration('');
    setInitialVelocity('0');
    setHeight('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Velocidade e Movimento</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule velocidade, distância, tempo, aceleração ou queda livre com múltiplas unidades.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'velocity', label: 'Velocidade' },
            { id: 'distance', label: 'Distância' },
            { id: 'time', label: 'Tempo' },
            { id: 'acceleration', label: 'Aceleração' },
            { id: 'freefall', label: 'Queda Livre' },
          ].map(type => (
            <button
              key={type.id}
              onClick={() => { setCalcType(type.id as CalcType); clearAll(); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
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
          {(calcType !== 'freefall') && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Distância</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitDist} onChange={(e) => setUnitDist(e.target.value as any)} className="input w-20">
                    <option value="m">m</option>
                    <option value="km">km</option>
                    <option value="ft">ft</option>
                    <option value="mi">mi</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tempo</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitTime} onChange={(e) => setUnitTime(e.target.value as any)} className="input w-20">
                    <option value="s">s</option>
                    <option value="min">min</option>
                    <option value="h">h</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Velocidade</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={velocity}
                    onChange={(e) => setVelocity(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitVel} onChange={(e) => setUnitVel(e.target.value as any)} className="input w-24">
                    <option value="ms">m/s</option>
                    <option value="kmh">km/h</option>
                    <option value="mph">mph</option>
                    <option value="fts">ft/s</option>
                  </select>
                </div>
              </div>
            </>
          )}
          {calcType === 'acceleration' && (
            <div>
              <label className="block text-sm font-medium mb-1">Velocidade Inicial</label>
              <input
                type="number"
                step="0.01"
                value={initialVelocity}
                onChange={(e) => setInitialVelocity(e.target.value)}
                placeholder="Ex: 0"
                className="input"
              />
            </div>
          )}
          {calcType === 'freefall' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Altura (m)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Ex: 100"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Gravidade (m/s²)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={gravity}
                  onChange={(e) => setGravity(e.target.value)}
                  placeholder="9.81 (Terra)"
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
                rows={6}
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
          v = d/t | d = v×t | t = d/v | a = (v - v₀)/t | Queda livre: t = √(2h/g), v = gt
        </div>
      </div>
    </div>
  );
};

export default CalculatorVelocity;