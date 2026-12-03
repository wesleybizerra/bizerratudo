import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'kinetic' | 'potential' | 'work' | 'power' | 'spring' | 'heat' | 'electrical' | 'mass_energy';

export const CalculatorEnergy = () => {
  const [calcType, setCalcType] = useState<CalcType>('kinetic');
  const [mass, setMass] = useState('');
  const [velocity, setVelocity] = useState('');
  const [height, setHeight] = useState('');
  const [gravity, setGravity] = useState('9.81');
  const [force, setForce] = useState('');
  const [distance, setDistance] = useState('');
  const [angle, setAngle] = useState('0');
  const [time, setTime] = useState('');
  const [springConst, setSpringConst] = useState('');
  const [displacement, setDisplacement] = useState('');
  const [tempChange, setTempChange] = useState('');
  const [specificHeat, setSpecificHeat] = useState('');
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [charge, setCharge] = useState('');
  const [unitEnergy, setUnitEnergy] = useState<'J' | 'kJ' | 'cal' | 'kcal' | 'Wh' | 'kWh' | 'eV' | 'BTU'>('J');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const toJoules = (val: number, unit: string): number => {
    switch (unit) {
      case 'kJ': return val * 1000;
      case 'cal': return val * 4.184;
      case 'kcal': return val * 4184;
      case 'Wh': return val * 3600;
      case 'kWh': return val * 3.6e6;
      case 'eV': return val * 1.602176634e-19;
      case 'BTU': return val * 1055.06;
      default: return val;
    }
  };

  const fromJoules = (val: number, unit: string): number => {
    switch (unit) {
      case 'kJ': return val / 1000;
      case 'cal': return val / 4.184;
      case 'kcal': return val / 4184;
      case 'Wh': return val / 3600;
      case 'kWh': return val / 3.6e6;
      case 'eV': return val / 1.602176634e-19;
      case 'BTU': return val / 1055.06;
      default: return val;
    }
  };

  const calculate = () => {
    const m: number = parseFloat(mass);
    const v: number = parseFloat(velocity);
    const h: number = parseFloat(height);
    const g: number = parseFloat(gravity);
    const F: number = parseFloat(force);
    const d: number = parseFloat(distance);
    const theta: number = parseFloat(angle) * Math.PI / 180;
    const t: number = parseFloat(time);
    const k: number = parseFloat(springConst);
    const x: number = parseFloat(displacement);
    const dT: number = parseFloat(tempChange);
    const c: number = parseFloat(specificHeat);
    const V: number = parseFloat(voltage);
    const I: number = parseFloat(current);
    const R: number = parseFloat(resistance);
    const Q: number = parseFloat(charge);
    setError('');

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'kinetic':
          if (isNaN(m) || isNaN(v) || m <= 0) { setError('Massa e velocidade válidas (massa > 0).'); return; }
          res = 0.5 * m * v * v;
          label = `Energia cinética: ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Massa: ${m} kg
Velocidade: ${v} m/s (${(v * 3.6).toFixed(2)} km/h)
Também: ${(res / 1000).toFixed(4)} kJ | ${(res / 4184).toFixed(4)} kcal | ${(res / 3.6e6).toFixed(6)} kWh`;
          break;

        case 'potential':
          if (isNaN(m) || isNaN(h) || m <= 0) { setError('Massa e altura válidas (massa > 0).'); return; }
          res = m * g * h;
          label = `Energia potencial gravitacional: ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Massa: ${m} kg
Altura: ${h} m
Gravidade: ${g} m/s²
Peso: ${(m * g).toFixed(2)} N`;
          break;

        case 'work':
          if (isNaN(F) || isNaN(d) || F <= 0 || d < 0) { setError('Força e distância válidas.'); return; }
          res = F * d * Math.cos(theta);
          label = `Trabalho: ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Força: ${F} N
Deslocamento: ${d} m
Ângulo: ${angle}°
Componente paralela: ${(F * Math.cos(theta)).toFixed(2)} N`;
          break;

        case 'power':
          if (isNaN(res) || isNaN(t) || t <= 0) { setError('Energia/Trabalho e tempo válidos.'); return; }
          // Need energy first - using work or kinetic as energy
          const E = calcType === 'power' ? 0 : res; // This needs energy input
          setError('Use "Trabalho" ou "Energia Cinética" primeiro, depois calcule potência.');
          return;

        case 'spring':
          if (isNaN(k) || isNaN(x) || k <= 0) { setError('Constante da mola e deslocamento válidos.'); return; }
          res = 0.5 * k * x * x;
          label = `Energia potencial elástica: ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Constante (k): ${k} N/m
Deslocamento: ${x} m
Força na posição: ${(k * x).toFixed(2)} N`;
          break;

        case 'heat':
          const specificHeatVal: number = parseFloat(specificHeat);
          if (isNaN(m) || isNaN(specificHeatVal) || isNaN(dT) || m <= 0) { setError('Massa, calor específico e ΔT válidos.'); return; }
          res = m * specificHeatVal * dT;
          label = `Calor (Q = mcΔT): ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Massa: ${m} kg
Calor específico: ${specificHeatVal} J/(kg·K)
Variação de temp: ${dT} °C/K
Água (c=4186): ${fromJoules(m * 4186 * dT, unitEnergy).toFixed(4)} ${unitEnergy}`;
          break;

        case 'electrical':
          if (isNaN(V) && isNaN(I) && isNaN(R) && isNaN(Q)) { setError('Informe tensão, corrente, resistência ou carga.'); return; }
          if (!isNaN(V) && !isNaN(I) && !isNaN(t)) {
            res = V * I * t;
            label = `Energia elétrica: ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Tensão: ${V} V
Corrente: ${I} A
Tempo: ${t} s
Potência: ${(V * I).toFixed(2)} W`;
          } else if (!isNaN(V) && !isNaN(Q)) {
            res = V * Q;
            label = `Energia elétrica: ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Tensão: ${V} V
Carga: ${Q} C`;
          } else if (!isNaN(I) && !isNaN(R) && !isNaN(t)) {
            res = I * I * R * t;
            label = `Energia elétrica (Joule): ${fromJoules(res, unitEnergy).toFixed(4)} ${unitEnergy}
Corrente: ${I} A
Resistência: ${R} Ω
Tempo: ${t} s
Potência: ${(I * I * R).toFixed(2)} W`;
          } else {
            setError('Para energia elétrica: V, I e t | ou V e Q | ou I, R e t');
            return;
          }
          break;

        case 'mass_energy':
          if (isNaN(m) || m < 0) { setError('Massa válida (≥ 0).'); return; }
          const c = 299792458;
          res = m * c * c;
          label = `Equivalência massa-energia (E=mc²): ${res.toExponential(4)} J
Massa: ${m} kg
Velocidade da luz: ${c} m/s
Em kWh: ${(res / 3.6e6).toExponential(4)} kWh
Em toneladas TNT: ${(res / 4.184e9).toExponential(4)} t TNT`;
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
    a.download = 'calculadora-energia.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setMass('');
    setVelocity('');
    setHeight('');
    setGravity('9.81');
    setForce('');
    setDistance('');
    setAngle('0');
    setTime('');
    setSpringConst('');
    setDisplacement('');
    setTempChange('');
    setSpecificHeat('');
    setVoltage('');
    setCurrent('');
    setResistance('');
    setCharge('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Energia e Trabalho</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule energia cinética, potencial, trabalho, potência, mola, calor, elétrica ou E=mc².
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'kinetic', label: 'Cinética' },
            { id: 'potential', label: 'Potencial' },
            { id: 'work', label: 'Trabalho' },
            { id: 'spring', label: 'Mola' },
            { id: 'heat', label: 'Calor' },
            { id: 'electrical', label: 'Elétrica' },
            { id: 'mass_energy', label: 'E=mc²' },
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
          {(calcType === 'kinetic' || calcType === 'potential' || calcType === 'heat' || calcType === 'mass_energy') && (
            <div>
              <label className="block text-sm font-medium mb-1">Massa (kg)</label>
              <input
                type="number"
                step="0.001"
                min="0"
                value={mass}
                onChange={(e) => setMass(e.target.value)}
                placeholder="Ex: 10"
                className="input"
              />
            </div>
          )}
          {calcType === 'kinetic' && (
            <div>
              <label className="block text-sm font-medium mb-1">Velocidade (m/s)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={velocity}
                onChange={(e) => setVelocity(e.target.value)}
                placeholder="Ex: 20"
                className="input"
              />
            </div>
          )}
          {calcType === 'potential' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Altura (m)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Ex: 10"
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
                  placeholder="9.81"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'work' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Força (N)</label>
                <input
                  type="number"
                  step="0.01"
                  value={force}
                  onChange={(e) => setForce(e.target.value)}
                  placeholder="Ex: 100"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Distância (m)</label>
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
              <div>
                <label className="block text-sm font-medium mb-1">Ângulo (graus)</label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  max="180"
                  value={angle}
                  onChange={(e) => setAngle(e.target.value)}
                  placeholder="0"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'spring' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Constante da mola k (N/m)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={springConst}
                  onChange={(e) => setSpringConst(e.target.value)}
                  placeholder="Ex: 200"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Deslocamento x (m)</label>
                <input
                  type="number"
                  step="0.01"
                  value={displacement}
                  onChange={(e) => setDisplacement(e.target.value)}
                  placeholder="Ex: 0.1"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'heat' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">ΔTemperatura (°C/K)</label>
                <input
                  type="number"
                  step="0.1"
                  value={tempChange}
                  onChange={(e) => setTempChange(e.target.value)}
                  placeholder="Ex: 50"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Calor específico (J/kg·K)</label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={specificHeat}
                  onChange={(e) => setSpecificHeat(e.target.value)}
                  placeholder="Ex: 4186 (água)"
                  className="input"
                />
              </div>
            </>
          )}
          {calcType === 'electrical' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Tensão V (V)</label>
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
                <label className="block text-sm font-medium mb-1">Corrente I (A)</label>
                <input
                  type="number"
                  step="0.01"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  placeholder="Ex: 10"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Resistência R (Ω)</label>
                <input
                  type="number"
                  step="0.01"
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                  placeholder="Ex: 22"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Carga Q (C)</label>
                <input
                  type="number"
                  step="0.01"
                  value={charge}
                  onChange={(e) => setCharge(e.target.value)}
                  placeholder="Opcional"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tempo t (s)</label>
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
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Unidade de energia do resultado</label>
          <select value={unitEnergy} onChange={(e) => setUnitEnergy(e.target.value as any)} className="input w-40">
            <option value="J">J (Joules)</option>
            <option value="kJ">kJ</option>
            <option value="cal">cal</option>
            <option value="kcal">kcal</option>
            <option value="Wh">Wh</option>
            <option value="kWh">kWh</option>
            <option value="eV">eV</option>
            <option value="BTU">BTU</option>
          </select>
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
          Ec = ½mv² | Ep = mgh | W = F·d·cosθ | E_mola = ½kx² | Q = mcΔT<br />
          E_elétrica = V·I·t = I²R·t = V·Q | E = mc² (c = 299.792.458 m/s)<br />
          1 kWh = 3,6 MJ | 1 kcal = 4184 J | 1 eV = 1,602×10⁻¹⁹ J
        </div>
      </div>
    </div>
  );
};

export default CalculatorEnergy;