import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'power' | 'energy' | 'work' | 'current' | 'resistance' | 'voltage';

export const CalculatorPower = () => {
  const [calcType, setCalcType] = useState<CalcType>('power');
  const [power, setPower] = useState('');
  const [energy, setEnergy] = useState('');
  const [work, setWork] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [voltage, setVoltage] = useState('');
  const [current2, setCurrent2] = useState('');
  const [time, setTime] = useState('');
  const [unitPower, setUnitPower] = useState<'W' | 'kW' | 'MW'>('W');
  const [unitEnergy, setUnitEnergy] = useState<'J' | 'kJ' | 'MJ' | 'Wh' | 'kWh' | 'MWh'>('J');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const P = parseFloat(power);
    const E = parseFloat(energy);
    const W = parseFloat(work);
    const I = parseFloat(current);
    const R = parseFloat(resistance);
    const V = parseFloat(voltage);
    const t = parseFloat(time);
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'power':
          if (isNaN(P) && isNaN(E) && isNaN(W) && isNaN(I) && isNaN(R) && isNaN(V)) { setError('Informe potência, energia, trabalho, corrente, resistência ou tensão.'); return; }
          if (!isNaN(E) && !isNaN(t) && t > 0) {
            res = E / t;
          } else if (!isNaN(W) && !isNaN(t) && t > 0) {
            res = W / t;
          } else if (!isNaN(I) && !isNaN(R)) {
            res = I * I * R;
          } else if (!isNaN(V) && !isNaN(I)) {
            res = V * I;
          } else if (!isNaN(V) && !isNaN(R)) {
            res = V * V / R;
          } else {
            setError('Para potência: E/t, W/t, I²R, V·I ou V²/R');
            return;
          }
          label = `Potência: ${res.toFixed(2)} ${unitPower}
${!isNaN(E) ? `Energia: ${E.toFixed(2)} ${unitEnergy}` : ''}
${!isNaN(W) ? `Trabalho: ${W.toFixed(2)} ${unitEnergy}` : ''}
${!isNaN(t) ? `Tempo: ${t.toFixed(2)} s` : ''}`;
          break;

        case 'energy':
          if (isNaN(P) || isNaN(t) || t <= 0) { setError('Potência e tempo válidos (tempo > 0).'); return; }
          res = P * t;
          label = `Energia: ${res.toFixed(2)} ${unitEnergy}
Potência: ${P.toFixed(2)} ${unitPower}
Tempo: ${t.toFixed(2)} s`;
          break;

        case 'work':
          if (isNaN(P) || isNaN(t) || t <= 0) { setError('Potência e tempo válidos (tempo > 0).'); return; }
          res = P * t;
          label = `Trabalho: ${res.toFixed(2)} ${unitEnergy}
Potência: ${P.toFixed(2)} ${unitPower}
Tempo: ${t.toFixed(2)} s`;
          break;

        case 'current':
          if (isNaN(R) || isNaN(V) || R <= 0) { setError('Resistência e tensão válidas (R > 0).'); return; }
          res = V / R;
          label = `Corrente: ${res.toFixed(4)} A
Tensão: ${V.toFixed(2)} V
Resistência: ${R.toFixed(2)} Ω
Potência: ${(V * V / R).toFixed(2)} ${unitPower}`;
          break;

        case 'resistance':
          if (isNaN(I) || isNaN(V) || I <= 0) { setError('Corrente e tensão válidas (I > 0).'); return; }
          res = V / I;
          label = `Resistência: ${res.toFixed(4)} Ω
Tensão: ${V.toFixed(2)} V
Corrente: ${I.toFixed(4)} A
Potência: ${(V * I).toFixed(2)} ${unitPower}`;
          break;

        case 'voltage':
          if (isNaN(I) || isNaN(R) || I <= 0 || R <= 0) { setError('Corrente e resistência válidas (I > 0, R > 0).'); return; }
          res = I * R;
          label = `Tensão: ${res.toFixed(4)} V
Corrente: ${I.toFixed(4)} A
Resistência: ${R.toFixed(2)} Ω
Potência: ${(I * I * R).toFixed(2)} ${unitPower}`;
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
    a.download = 'calculadora-potencia.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setPower('');
    setEnergy('');
    setWork('');
    setCurrent('');
    setResistance('');
    setVoltage('');
    setCurrent2('');
    setTime('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Potência Elétrica</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule potência, energia, trabalho, corrente, resistência ou tensão com unidades.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'power', label: 'Potência (P)' },
            { id: 'energy', label: 'Energia (E)' },
            { id: 'work', label: 'Trabalho (W)' },
            { id: 'current', label: 'Corrente (I)' },
            { id: 'resistance', label: 'Resistência (R)' },
            { id: 'voltage', label: 'Tensão (V)' },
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
          {(calcType === 'power') && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Energia (J)</label>
                <input
                  type="number"
                  step="0.01"
                  value={energy}
                  onChange={(e) => setEnergy(e.target.value)}
                  placeholder="Ex: 5000"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Trabalho (J)</label>
                <input
                  type="number"
                  step="0.01"
                  value={work}
                  onChange={(e) => setWork(e.target.value)}
                  placeholder="Ex: 5000"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tempo (s)</label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="input"
                />
              </div>
            </>
          )}
          {(calcType === 'energy' || calcType === 'work') && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Potência</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={power}
                    onChange={(e) => setPower(e.target.value)}
                    placeholder="Ex: 1000"
                    className="input flex-1"
                  />
                  <select value={unitPower} onChange={(e) => setUnitPower(e.target.value as any)} className="input w-24">
                    <option value="W">W</option>
                    <option value="kW">kW</option>
                    <option value="MW">MW</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tempo (s)</label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="Ex: 3600"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'current' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Tensão (V)</label>
                <input
                  type="number"
                  step="0.1"
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                  placeholder="Ex: 220"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Resistência (Ω)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                  placeholder="Ex: 100"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'resistance' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Corrente (A)</label>
                <input
                  type="number"
                  step="0.01"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  placeholder="Ex: 5"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tensão (V)</label>
                <input
                  type="number"
                  step="0.1"
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                  placeholder="Ex: 220"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'voltage' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Corrente (A)</label>
                <input
                  type="number"
                  step="0.01"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  placeholder="Ex: 2"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Resistência (Ω)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                  placeholder="Ex: 100"
                  className="input"
                />
              </div>
            </>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Unidade de potência/energia do resultado</label>
          <div className="flex flex-wrap gap-2">
            <select value={unitPower} onChange={(e) => setUnitPower(e.target.value as any)} className="input w-24">
              <option value="W">W</option>
              <option value="kW">kW</option>
              <option value="MW">MW</option>
            </select>
            <select value={unitEnergy} onChange={(e) => setUnitEnergy(e.target.value as any)} className="input w-28">
              <option value="J">J</option>
              <option value="kJ">kJ</option>
              <option value="MJ">MJ</option>
              <option value="Wh">Wh</option>
              <option value="kWh">kWh</option>
              <option value="MWh">MWh</option>
            </select>
          </div>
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
          P = E/t | P = W/t | P = I²R | P = V·I | P = V²/R | P = F·v<br />
          Unidades: W (Watts), kW (Kilowatts), MW (Megawatts), J (Joules), kJ, MJ, Wh (Watt-hora), kWh (Kilowatt-hora), MWh
        </div>
      </div>
    </div>
  );
};

export default CalculatorPower;