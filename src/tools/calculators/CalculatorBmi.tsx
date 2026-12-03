import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type UnitType = 'metric' | 'imperial';

export const CalculatorBmi = () => {
  const [unit, setUnit] = useState<UnitType>('metric');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);
    setError('');

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setError('Preencha peso e altura com valores válidos positivos.');
      return;
    }

    try {
      let bmi = 0;
      let category = '';
      let idealWeight = '';

      if (unit === 'metric') {
        // BMI = weight(kg) / height(m)^2
        const heightM = h / 100;
        bmi = w / (heightM * heightM);
      } else {
        // BMI = 703 * weight(lbs) / height(in)^2
        bmi = 703 * w / (h * h);
      }

      // BMI Categories
      if (bmi < 16) category = 'Magreza grave';
      else if (bmi < 17) category = 'Magreza moderada';
      else if (bmi < 18.5) category = 'Magreza leve';
      else if (bmi < 25) category = 'Normal';
      else if (bmi < 30) category = 'Sobrepeso';
      else if (bmi < 35) category = 'Obesidade Grau I';
      else if (bmi < 40) category = 'Obesidade Grau II';
      else category = 'Obesidade Grau III';

      // Ideal weight range (BMI 18.5 - 24.9)
      if (unit === 'metric') {
        const heightM = h / 100;
        const minWeight = 18.5 * heightM * heightM;
        const maxWeight = 24.9 * heightM * heightM;
        idealWeight = `Peso ideal: ${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} kg`;
      } else {
        const minWeight = 18.5 * h * h / 703;
        const maxWeight = 24.9 * h * h / 703;
        idealWeight = `Peso ideal: ${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} lbs`;
      }

      // BMR calculation (Mifflin-St Jeor)
      let bmr = 0;
      if (!isNaN(a) && a > 0) {
        if (gender === 'male') {
          bmr = unit === 'metric'
            ? 10 * w + 6.25 * h - 5 * a + 5
            : 10 * (w * 0.453592) + 6.25 * (h * 2.54) - 5 * a + 5;
        } else {
          bmr = unit === 'metric'
            ? 10 * w + 6.25 * h - 5 * a - 161
            : 10 * (w * 0.453592) + 6.25 * (h * 2.54) - 5 * a - 161;
        }
      }

      let output = `IMC: ${bmi.toFixed(1)}\nCategoria: ${category}\n${idealWeight}`;
      if (bmr > 0) {
        output += `\nTaxa Metabólica Basal (BMR): ${bmr.toFixed(0)} kcal/dia`;
      }

      setResult(output);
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
    a.download = 'calculadora-imc.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setWeight('');
    setHeight('');
    setAge('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de IMC</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule seu Índice de Massa Corporal e descubra sua categoria de peso.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { setUnit('metric'); clearAll(); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              unit === 'metric'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Métrico (kg/cm)
          </button>
          <button
            onClick={() => { setUnit('imperial'); clearAll(); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              unit === 'imperial'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Imperial (lbs/in)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Peso ({unit === 'metric' ? 'kg' : 'lbs'})
            </label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === 'metric' ? 'Ex: 70' : 'Ex: 154'}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Altura ({unit === 'metric' ? 'cm' : 'in'})
            </label>
            <input
              type="number"
              step="0.1"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === 'metric' ? 'Ex: 175' : 'Ex: 69'}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Idade (anos) - opcional</label>
            <input
              type="number"
              step="1"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Ex: 30"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Gênero</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as 'male' | 'female')}
              className="input"
            >
              <option value="male">Masculino</option>
              <option value="female">Feminino</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular IMC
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
          <strong>Nota:</strong> O IMC é uma medida de triagem e não diagnostica a gordura corporal ou saúde diretamente.
          Consulte um profissional de saúde para avaliação completa.
        </div>
      </div>
    </div>
  );
};

export default CalculatorBmi;