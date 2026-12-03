import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'density' | 'mass' | 'volume';

export const CalculatorDensity = () => {
  const [calcType, setCalcType] = useState<CalcType>('density');
  const [mass, setMass] = useState('');
  const [volume, setVolume] = useState('');
  const [density, setDensity] = useState('');
  const [unitMass, setUnitMass] = useState<'kg' | 'g' | 'lb' | 'oz'>('kg');
  const [unitVol, setUnitVol] = useState<'m3' | 'cm3' | 'l' | 'ml' | 'ft3' | 'gal'>('m3');
  const [unitDens, setUnitDens] = useState<'kgm3' | 'gcm3' | 'lbft3' | 'kgl'>('kgm3');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Common materials for reference
  const materials: Record<string, number> = {
    'Água (4°C)': 1000,
    'Ar (STP)': 1.225,
    'Álcool etílico': 789,
    'Gasolina': 750,
    'Óleo vegetal': 920,
    'Gelo': 917,
    'Alumínio': 2700,
    'Ferro': 7870,
    'Aço': 7850,
    'Cobre': 8960,
    'Ouro': 19300,
    'Prata': 10490,
    'Chumbo': 11340,
    'Mercúrio': 13534,
    'Concreto': 2400,
    'Madeira (pinus)': 500,
    'Madeira (carvalho)': 750,
    'Vidro': 2500,
    'Plástico (PET)': 1380,
    'Borragem': 1500,
  };

  const toKg = (val: number, unit: string): number => {
    switch (unit) {
      case 'g': return val / 1000;
      case 'lb': return val * 0.453592;
      case 'oz': return val * 0.0283495;
      default: return val;
    }
  };

  const fromKg = (val: number, unit: string): number => {
    switch (unit) {
      case 'g': return val * 1000;
      case 'lb': return val / 0.453592;
      case 'oz': return val / 0.0283495;
      default: return val;
    }
  };

  const toM3 = (val: number, unit: string): number => {
    switch (unit) {
      case 'cm3': return val / 1e6;
      case 'l': return val / 1000;
      case 'ml': return val / 1e6;
      case 'ft3': return val * 0.0283168;
      case 'gal': return val * 0.00378541;
      default: return val;
    }
  };

  const fromM3 = (val: number, unit: string): number => {
    switch (unit) {
      case 'cm3': return val * 1e6;
      case 'l': return val * 1000;
      case 'ml': return val * 1e6;
      case 'ft3': return val / 0.0283168;
      case 'gal': return val / 0.00378541;
      default: return val;
    }
  };

  const toKgM3 = (val: number, unit: string): number => {
    switch (unit) {
      case 'gcm3': return val * 1000;
      case 'lbft3': return val * 16.0185;
      case 'kgl': return val * 1000;
      default: return val;
    }
  };

  const fromKgM3 = (val: number, unit: string): number => {
    switch (unit) {
      case 'gcm3': return val / 1000;
      case 'lbft3': return val / 16.0185;
      case 'kgl': return val / 1000;
      default: return val;
    }
  };

  const calculate = () => {
    const m = parseFloat(mass);
    const v = parseFloat(volume);
    const d = parseFloat(density);
    setError('');

    try {
      let res = 0;
      let label = '';

      const mSI = toKg(m, unitMass);
      const vSI = toM3(v, unitVol);
      const dSI = toKgM3(d, unitDens);

      switch (calcType) {
        case 'density':
          if (isNaN(mSI) || isNaN(vSI) || vSI <= 0) { setError('Massa e volume válidos (volume > 0).'); return; }
          res = mSI / vSI;
          label = `Densidade: ${fromKgM3(res, unitDens).toFixed(4)} ${unitDens === 'kgm3' ? 'kg/m³' : unitDens === 'gcm3' ? 'g/cm³' : unitDens === 'lbft3' ? 'lb/ft³' : 'kg/L'}
Massa: ${m} ${unitMass}
Volume: ${v} ${unitVol}
Também: ${(res / 1000).toFixed(4)} g/cm³ | ${(res / 16.0185).toFixed(4)} lb/ft³ | ${(res / 1000).toFixed(4)} kg/L
Gravidade específica: ${(res / 1000).toFixed(4)} (rel. à água)`;
          break;

        case 'mass':
          if (isNaN(dSI) || isNaN(vSI) || vSI <= 0) { setError('Densidade e volume válidos.'); return; }
          res = dSI * vSI;
          label = `Massa: ${fromKg(res, unitMass).toFixed(4)} ${unitMass}
Densidade: ${d} ${unitDens}
Volume: ${v} ${unitVol}
Peso (g=9.81): ${(res * 9.81).toFixed(2)} N`;
          break;

        case 'volume':
          if (isNaN(mSI) || isNaN(dSI) || dSI <= 0) { setError('Massa e densidade válidas (densidade > 0).'); return; }
          res = mSI / dSI;
          label = `Volume: ${fromM3(res, unitVol).toFixed(6)} ${unitVol}
Massa: ${m} ${unitMass}
Densidade: ${d} ${unitDens}
Também: ${(res * 1000).toFixed(2)} L | ${(res * 1e6).toFixed(2)} cm³`;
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

  const setMaterial = (materialDensity: number) => {
    setDensity((materialDensity / (unitDens === 'gcm3' ? 1000 : unitDens === 'lbft3' ? 16.0185 : unitDens === 'kgl' ? 1000 : 1)).toFixed(4));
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
    a.download = 'calculadora-densidade.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setMass('');
    setVolume('');
    setDensity('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Densidade</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule densidade, massa ou volume com conversão de unidades. Inclui materiais de referência.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'density', label: 'Densidade' },
            { id: 'mass', label: 'Massa' },
            { id: 'volume', label: 'Volume' },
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
          {(calcType !== 'mass') && (
            <div>
              <label className="block text-sm font-medium mb-1">Massa</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.001"
                  value={mass}
                  onChange={(e) => setMass(e.target.value)}
                  placeholder="Valor"
                  className="input flex-1"
                />
                <select value={unitMass} onChange={(e) => setUnitMass(e.target.value as any)} className="input w-20">
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="lb">lb</option>
                  <option value="oz">oz</option>
                </select>
              </div>
            </div>
          )}
          {(calcType !== 'volume') && (
            <div>
              <label className="block text-sm font-medium mb-1">Volume</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.001"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  placeholder="Valor"
                  className="input flex-1"
                />
                <select value={unitVol} onChange={(e) => setUnitVol(e.target.value as any)} className="input w-24">
                  <option value="m3">m³</option>
                  <option value="cm3">cm³</option>
                  <option value="l">L</option>
                  <option value="ml">mL</option>
                  <option value="ft3">ft³</option>
                  <option value="gal">gal</option>
                </select>
              </div>
            </div>
          )}
          {(calcType !== 'density') && (
            <div>
              <label className="block text-sm font-medium mb-1">Densidade</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.001"
                  value={density}
                  onChange={(e) => setDensity(e.target.value)}
                  placeholder="Valor"
                  className="input flex-1"
                />
                <select value={unitDens} onChange={(e) => setUnitDens(e.target.value as any)} className="input w-24">
                  <option value="kgm3">kg/m³</option>
                  <option value="gcm3">g/cm³</option>
                  <option value="lbft3">lb/ft³</option>
                  <option value="kgl">kg/L</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <label className="block text-sm font-medium mb-2">Materiais de referência (clique para usar densidade):</label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(materials).map(([name, dens]) => (
              <button
                key={name}
                type="button"
                onClick={() => setMaterial(dens)}
                className="px-3 py-1 text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
              >
                {name}: {dens} kg/m³
              </button>
            ))}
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
          <strong>Fórmula:</strong> ρ = m/V | m = ρV | V = m/ρ<br />
          <strong>Conversões:</strong> 1 g/cm³ = 1000 kg/m³ = 1 kg/L = 62.4 lb/ft³<br />
          <strong>Gravidade específica:</strong> ρ_substância / ρ_água (a 4°C = 1000 kg/m³)
        </div>
      </div>
    </div>
  );
};

export default CalculatorDensity;