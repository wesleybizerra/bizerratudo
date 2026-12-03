import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'voltage' | 'current' | 'resistance' | 'power' | 'series' | 'parallel' | 'voltage_divider' | 'current_divider';

export const CalculatorOhmsLaw = () => {
  const [calcType, setCalcType] = useState<CalcType>('voltage');
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [power, setPower] = useState('');
  const [resistors, setResistors] = useState('');
  const [r1, setR1] = useState('');
  const [r2, setR2] = useState('');
  const [vin, setVin] = useState('');
  const [iin, setIin] = useState('');
  const [unitVoltage, setUnitVoltage] = useState<'V' | 'mV' | 'kV'>('V');
  const [unitCurrent, setUnitCurrent] = useState<'A' | 'mA' | 'uA'>('A');
  const [unitResistance, setUnitResistance] = useState<'ohm' | 'kohm' | 'Mohm'>('ohm');
  const [unitPower, setUnitPower] = useState<'W' | 'mW' | 'kW'>('W');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const toVoltage = (val: number, unit: string): number => {
    switch (unit) {
      case 'mV': return val / 1000;
      case 'kV': return val * 1000;
      default: return val;
    }
  };

  const fromVoltage = (val: number, unit: string): number => {
    switch (unit) {
      case 'mV': return val * 1000;
      case 'kV': return val / 1000;
      default: return val;
    }
  };

  const toCurrent = (val: number, unit: string): number => {
    switch (unit) {
      case 'mA': return val / 1000;
      case 'uA': return val / 1e6;
      default: return val;
    }
  };

  const fromCurrent = (val: number, unit: string): number => {
    switch (unit) {
      case 'mA': return val * 1000;
      case 'uA': return val * 1e6;
      default: return val;
    }
  };

  const toResistance = (val: number, unit: string): number => {
    switch (unit) {
      case 'kohm': return val * 1000;
      case 'Mohm': return val * 1e6;
      default: return val;
    }
  };

  const fromResistance = (val: number, unit: string): number => {
    switch (unit) {
      case 'kohm': return val / 1000;
      case 'Mohm': return val / 1e6;
      default: return val;
    }
  };

  const toPower = (val: number, unit: string): number => {
    switch (unit) {
      case 'mW': return val / 1000;
      case 'kW': return val * 1000;
      default: return val;
    }
  };

  const fromPower = (val: number, unit: string): number => {
    switch (unit) {
      case 'mW': return val * 1000;
      case 'kW': return val / 1000;
      default: return val;
    }
  };

  const calculate = () => {
    const V = toVoltage(parseFloat(voltage), unitVoltage);
    const I = toCurrent(parseFloat(current), unitCurrent);
    const R = toResistance(parseFloat(resistance), unitResistance);
    const P = toPower(parseFloat(power), unitPower);
    const resistorsArray = resistors.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
    const R1 = toResistance(parseFloat(r1), unitResistance);
    const R2 = toResistance(parseFloat(r2), unitResistance);
    const Vin = toVoltage(parseFloat(vin), unitVoltage);
    const Iin = toCurrent(parseFloat(iin), unitCurrent);
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'voltage':
          if (!isNaN(I) && !isNaN(R)) {
            res = I * R;
          } else if (!isNaN(P) && !isNaN(I)) {
            res = P / I;
          } else if (!isNaN(P) && !isNaN(R)) {
            res = Math.sqrt(P * R);
          } else {
            setError('Informe Corrente e Resistência, ou Potência e Corrente, ou Potência e Resistência');
            return;
          }
          label = `Tensão (V): ${fromVoltage(res, unitVoltage).toFixed(4)} ${unitVoltage}
${!isNaN(I) ? `Corrente: ${fromCurrent(I, unitCurrent).toFixed(4)} ${unitCurrent}` : ''}
${!isNaN(R) ? `Resistência: ${fromResistance(R, unitResistance).toFixed(4)} ${unitResistance}` : ''}
${!isNaN(P) ? `Potência: ${fromPower(P, unitPower).toFixed(4)} ${unitPower}` : ''}`;
          break;

        case 'current':
          if (!isNaN(V) && !isNaN(R)) {
            res = V / R;
          } else if (!isNaN(P) && !isNaN(V)) {
            res = P / V;
          } else if (!isNaN(P) && !isNaN(R)) {
            res = Math.sqrt(P / R);
          } else {
            setError('Informe Tensão e Resistência, ou Potência e Tensão, ou Potência e Resistência');
            return;
          }
          label = `Corrente (I): ${fromCurrent(res, unitCurrent).toFixed(4)} ${unitCurrent}
${!isNaN(V) ? `Tensão: ${fromVoltage(V, unitVoltage).toFixed(4)} ${unitVoltage}` : ''}
${!isNaN(R) ? `Resistência: ${fromResistance(R, unitResistance).toFixed(4)} ${unitResistance}` : ''}
${!isNaN(P) ? `Potência: ${fromPower(P, unitPower).toFixed(4)} ${unitPower}` : ''}`;
          break;

        case 'resistance':
          if (!isNaN(V) && !isNaN(I)) {
            res = V / I;
          } else if (!isNaN(V) && !isNaN(P)) {
            res = V * V / P;
          } else if (!isNaN(P) && !isNaN(I)) {
            res = P / (I * I);
          } else {
            setError('Informe Tensão e Corrente, ou Tensão e Potência, ou Potência e Corrente');
            return;
          }
          label = `Resistência (R): ${fromResistance(res, unitResistance).toFixed(4)} ${unitResistance}
${!isNaN(V) ? `Tensão: ${fromVoltage(V, unitVoltage).toFixed(4)} ${unitVoltage}` : ''}
${!isNaN(I) ? `Corrente: ${fromCurrent(I, unitCurrent).toFixed(4)} ${unitCurrent}` : ''}
${!isNaN(P) ? `Potência: ${fromPower(P, unitPower).toFixed(4)} ${unitPower}` : ''}`;
          break;

        case 'power':
          if (!isNaN(V) && !isNaN(I)) {
            res = V * I;
          } else if (!isNaN(V) && !isNaN(R)) {
            res = V * V / R;
          } else if (!isNaN(I) && !isNaN(R)) {
            res = I * I * R;
          } else {
            setError('Informe Tensão e Corrente, ou Tensão e Resistência, ou Corrente e Resistência');
            return;
          }
          label = `Potência (P): ${fromPower(res, unitPower).toFixed(4)} ${unitPower}
${!isNaN(V) ? `Tensão: ${fromVoltage(V, unitVoltage).toFixed(4)} ${unitVoltage}` : ''}
${!isNaN(I) ? `Corrente: ${fromCurrent(I, unitCurrent).toFixed(4)} ${unitCurrent}` : ''}
${!isNaN(R) ? `Resistência: ${fromResistance(R, unitResistance).toFixed(4)} ${unitResistance}` : ''}`;
          break;

        case 'series':
          if (resistorsArray.length === 0) { setError('Informe resistências separadas por vírgula'); return; }
          res = resistorsArray.reduce((sum, r) => sum + toResistance(r, unitResistance), 0);
          label = `Resistência equivalente (série): ${fromResistance(res, unitResistance).toFixed(4)} ${unitResistance}
Resistências: ${resistorsArray.map(r => fromResistance(r, unitResistance).toFixed(2) + ' ' + unitResistance).join(' + ')}
${resistorsArray.length > 0 ? `Corrente igual em todos: ${!isNaN(Vin) ? fromCurrent(Vin / res, unitCurrent).toFixed(4) + ' ' + unitCurrent : '?'}` : ''}`;
          break;

        case 'parallel':
          if (resistorsArray.length === 0) { setError('Informe resistências separadas por vírgula'); return; }
          const invSum = resistorsArray.reduce((sum, r) => sum + 1 / toResistance(r, unitResistance), 0);
          res = 1 / invSum;
          label = `Resistência equivalente (paralelo): ${fromResistance(res, unitResistance).toFixed(4)} ${unitResistance}
Resistências: ${resistorsArray.map(r => fromResistance(r, unitResistance).toFixed(2) + ' ' + unitResistance).join(' // ')}
${resistorsArray.length === 2 ? `Fórmula: (R1×R2)/(R1+R2)` : ''}
${!isNaN(Vin) ? `Tensão igual em todos: ${fromVoltage(Vin, unitVoltage).toFixed(4)} ${unitVoltage}` : ''}`;
          break;

        case 'voltage_divider':
          if (isNaN(R1) || isNaN(R2) || isNaN(Vin) || R1 <= 0 || R2 <= 0) { setError('R1, R2 e Vin válidos (> 0)'); return; }
          const vout = Vin * R2 / (R1 + R2);
          label = `Divisor de tensão:\nVout = ${fromVoltage(vout, unitVoltage).toFixed(4)} ${unitVoltage}\nVin = ${fromVoltage(Vin, unitVoltage).toFixed(4)} ${unitVoltage}\nR1 = ${fromResistance(R1, unitResistance).toFixed(4)} ${unitResistance}\nR2 = ${fromResistance(R2, unitResistance).toFixed(4)} ${unitResistance}\nRazão: ${(R2 / (R1 + R2) * 100).toFixed(1)}%`;
          break;

        case 'current_divider':
          if (isNaN(R1) || isNaN(R2) || isNaN(Iin) || R1 <= 0 || R2 <= 0) { setError('R1, R2 e Iin válidos (> 0)'); return; }
          const i1 = Iin * R2 / (R1 + R2);
          const i2 = Iin * R1 / (R1 + R2);
          label = `Divisor de corrente:\nI1 (em R1) = ${fromCurrent(i1, unitCurrent).toFixed(4)} ${unitCurrent}\nI2 (em R2) = ${fromCurrent(i2, unitCurrent).toFixed(4)} ${unitCurrent}\nIin = ${fromCurrent(Iin, unitCurrent).toFixed(4)} ${unitCurrent}\nR1 = ${fromResistance(R1, unitResistance).toFixed(4)} ${unitResistance}\nR2 = ${fromResistance(R2, unitResistance).toFixed(4)} ${unitResistance}`;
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
    a.download = 'calculadora-lei-ohm.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setVoltage('');
    setCurrent('');
    setResistance('');
    setPower('');
    setResistors('');
    setR1('');
    setR2('');
    setVin('');
    setIin('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora da Lei de Ohm e Circuitos</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule tensão, corrente, resistência, potência, resistores em série/paralelo, divisores.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'voltage', label: 'Tensão (V)' },
            { id: 'current', label: 'Corrente (I)' },
            { id: 'resistance', label: 'Resistência (R)' },
            { id: 'power', label: 'Potência (P)' },
            { id: 'series', label: 'Série' },
            { id: 'parallel', label: 'Paralelo' },
            { id: 'voltage_divider', label: 'Div. Tensão' },
            { id: 'current_divider', label: 'Div. Corrente' },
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
          {(calcType === 'voltage' || calcType === 'current' || calcType === 'resistance' || calcType === 'power') && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Tensão (V)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={voltage}
                    onChange={(e) => setVoltage(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitVoltage} onChange={(e) => setUnitVoltage(e.target.value as any)} className="input w-20">
                    <option value="V">V</option>
                    <option value="mV">mV</option>
                    <option value="kV">kV</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Corrente (I)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.001"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitCurrent} onChange={(e) => setUnitCurrent(e.target.value as any)} className="input w-20">
                    <option value="A">A</option>
                    <option value="mA">mA</option>
                    <option value="uA">µA</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Resistência (R)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={resistance}
                    onChange={(e) => setResistance(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitResistance} onChange={(e) => setUnitResistance(e.target.value as any)} className="input w-20">
                    <option value="ohm">Ω</option>
                    <option value="kohm">kΩ</option>
                    <option value="Mohm">MΩ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Potência (P)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={power}
                    onChange={(e) => setPower(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitPower} onChange={(e) => setUnitPower(e.target.value as any)} className="input w-20">
                    <option value="W">W</option>
                    <option value="mW">mW</option>
                    <option value="kW">kW</option>
                  </select>
                </div>
              </div>
            </>
          )}
          {(calcType === 'series' || calcType === 'parallel') && (
            <div className="md:col-span-3">
              <label className="block text-sm font-medium mb-1">Resistências (separadas por vírgula)</label>
              <input
                type="text"
                value={resistors}
                onChange={(e) => setResistors(e.target.value)}
                placeholder="Ex: 100, 220, 470"
                className="input"
              />
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Use a mesma unidade selecionada abaixo. Ex: "100, 220, 470" para Ω
              </p>
            </div>
          )}
          {calcType === 'voltage_divider' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">R1</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={r1}
                    onChange={(e) => setR1(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitResistance} onChange={(e) => setUnitResistance(e.target.value as any)} className="input w-20">
                    <option value="ohm">Ω</option>
                    <option value="kohm">kΩ</option>
                    <option value="Mohm">MΩ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">R2</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={r2}
                    onChange={(e) => setR2(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitResistance} onChange={(e) => setUnitResistance(e.target.value as any)} className="input w-20">
                    <option value="ohm">Ω</option>
                    <option value="kohm">kΩ</option>
                    <option value="Mohm">MΩ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Vin</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={vin}
                    onChange={(e) => setVin(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitVoltage} onChange={(e) => setUnitVoltage(e.target.value as any)} className="input w-20">
                    <option value="V">V</option>
                    <option value="mV">mV</option>
                    <option value="kV">kV</option>
                  </select>
                </div>
              </div>
            </>
          )}
          {calcType === 'current_divider' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">R1</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={r1}
                    onChange={(e) => setR1(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitResistance} onChange={(e) => setUnitResistance(e.target.value as any)} className="input w-20">
                    <option value="ohm">Ω</option>
                    <option value="kohm">kΩ</option>
                    <option value="Mohm">MΩ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">R2</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    value={r2}
                    onChange={(e) => setR2(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitResistance} onChange={(e) => setUnitResistance(e.target.value as any)} className="input w-20">
                    <option value="ohm">Ω</option>
                    <option value="kohm">kΩ</option>
                    <option value="Mohm">MΩ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Iin</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.001"
                    value={iin}
                    onChange={(e) => setIin(e.target.value)}
                    placeholder="Valor"
                    className="input flex-1"
                  />
                  <select value={unitCurrent} onChange={(e) => setUnitCurrent(e.target.value as any)} className="input w-20">
                    <option value="A">A</option>
                    <option value="mA">mA</option>
                    <option value="uA">µA</option>
                  </select>
                </div>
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
          <strong>Lei de Ohm:</strong> V = I × R | I = V / R | R = V / I<br />
          <strong>Potência:</strong> P = V × I = I² × R = V² / R<br />
          <strong>Série:</strong> R_eq = R1 + R2 + ... | I igual | V divide<br />
          <strong>Paralelo:</strong> 1/R_eq = 1/R1 + 1/R2 + ... | V igual | I divide<br />
          <strong>Divisor tensão:</strong> Vout = Vin × R2/(R1+R2)<br />
          <strong>Divisor corrente:</strong> I1 = Iin × R2/(R1+R2), I2 = Iin × R1/(R1+R2)
        </div>
      </div>
    </div>
  );
};

export default CalculatorOhmsLaw;