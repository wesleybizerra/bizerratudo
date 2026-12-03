import React, { useState } from 'react';
import { Copy, Download, X, Check, Plus, Trash2 } from 'lucide-react';

type GradeItem = {
  id: number;
  name: string;
  weight: number;
  grade: number;
  maxGrade: number;
};

export const CalculatorGrade = () => {
  const [items, setItems] = useState<GradeItem[]>([
    { id: 1, name: 'Prova 1', weight: 30, grade: 8.5, maxGrade: 10 },
    { id: 2, name: 'Prova 2', weight: 30, grade: 7.0, maxGrade: 10 },
    { id: 3, name: 'Trabalho', weight: 20, grade: 9.0, maxGrade: 10 },
    { id: 4, name: 'Participação', weight: 20, grade: 8.0, maxGrade: 10 },
  ]);
  const [targetGrade, setTargetGrade] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [nextId, setNextId] = useState(5);

  const calculate = () => {
    const validItems = items.filter(i => i.weight > 0 && i.maxGrade > 0);
    if (validItems.length === 0) {
      setError('Adicione pelo menos um item com peso e nota máxima.');
      return;
    }

    const totalWeight = validItems.reduce((sum, i) => sum + i.weight, 0);
    if (Math.abs(totalWeight - 100) > 0.01) {
      setError(`A soma dos pesos deve ser 100% (atual: ${totalWeight}%)`);
      return;
    }

    try {
      let weightedSum = 0;
      let earnedPoints = 0;
      let maxPoints = 0;

      validItems.forEach(item => {
        const normalized = item.grade / item.maxGrade * 100;
        weightedSum += normalized * item.weight / 100;
        earnedPoints += item.grade * item.weight / 100;
        maxPoints += item.maxGrade * item.weight / 100;
      });

      const finalGrade = weightedSum;
      const percentOfMax = maxPoints > 0 ? (earnedPoints / maxPoints) * 100 : 0;

      // Determine concept
      let concept = '';
      if (finalGrade >= 90) concept = 'A (Excelente)';
      else if (finalGrade >= 80) concept = 'B (Bom)';
      else if (finalGrade >= 70) concept = 'C (Regular)';
      else if (finalGrade >= 60) concept = 'D (Insuficiente)';
      else concept = 'F (Reprovado)';

      // What if scenarios
      let label = `NOTA FINAL: ${finalGrade.toFixed(2)} / 100 (${concept})
% do máximo possível: ${percentOfMax.toFixed(1)}%
Peso total: ${totalWeight}%

--- Detalhamento ---\n`;

      validItems.forEach(item => {
        const contrib = (item.grade / item.maxGrade * 100) * item.weight / 100;
        label += `  ${item.name}: ${item.grade}/${item.maxGrade} (${((item.grade/item.maxGrade)*100).toFixed(1)}%) × ${item.weight}% = ${contrib.toFixed(2)} pts\n`;
      });

      if (targetGrade) {
        const target = parseFloat(targetGrade);
        if (!isNaN(target) && target > finalGrade && target <= 100) {
          // Find which items can be improved
          const remaining = 100 - finalGrade;
          label += `\nPara atingir ${target.toFixed(1)}: faltam ${(target - finalGrade).toFixed(2)} pontos`;
          label += `\n  (Precisa melhorar notas em ${(target - finalGrade) / (100 - finalGrade) * 100}% dos itens restantes)`;
        }
      }

      // Minimum grade needed on remaining items if some are not graded
      const ungraded = validItems.filter(i => i.grade === 0);
      if (ungraded.length > 0) {
        const gradedWeight = validItems.filter(i => i.grade > 0).reduce((s, i) => s + i.weight, 0);
        const ungradedWeight = ungraded.reduce((s, i) => s + i.weight, 0);
        if (gradedWeight > 0 && ungradedWeight > 0) {
          const current = validItems.filter(i => i.grade > 0).reduce((s, i) => s + (i.grade/i.maxGrade*100)*i.weight/100, 0);
          const needed = 60 - current; // passing grade
          if (needed > 0) {
            const minAvg = needed / ungradedWeight * 100;
            label += `\n\nPara passar (60): média mínima de ${minAvg.toFixed(1)}% nos itens não avaliados`;
          }
        }
      }

      setResult(label);
      setCopied(false);
    } catch (err) {
      console.error(err);
      setError('Erro no cálculo.');
      setResult('');
    }
  };

  const addItem = () => {
    setItems([...items, { id: nextId, name: '', weight: 0, grade: 0, maxGrade: 10 }]);
    setNextId(nextId + 1);
  };

  const removeItem = (id: number) => {
    if (items.length <= 1) return;
    setItems(items.filter(i => i.id !== id));
  };

  const updateItem = (id: number, field: keyof GradeItem, value: string | number) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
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
    a.download = 'calculadora-nota-final.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setItems([
      { id: 1, name: 'Prova 1', weight: 30, grade: 8.5, maxGrade: 10 },
      { id: 2, name: 'Prova 2', weight: 30, grade: 7.0, maxGrade: 10 },
      { id: 3, name: 'Trabalho', weight: 20, grade: 9.0, maxGrade: 10 },
      { id: 4, name: 'Participação', weight: 20, grade: 8.0, maxGrade: 10 },
    ]);
    setNextId(5);
    setTargetGrade('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Nota Final / Média Ponderada</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule sua nota final ponderada por pesos. Some dos pesos deve ser 100%.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="space-y-3">
          <div className="flex gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
            <div className="w-40">Atividade</div>
            <div className="w-16">Peso %</div>
            <div className="w-20">Nota</div>
            <div className="w-20">Máxima</div>
            <div className="w-10"></div>
          </div>
          {items.map(item => (
            <div key={item.id} className="flex gap-2 items-center">
              <input
                type="text"
                value={item.name}
                onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                placeholder="Nome"
                className="input w-40"
              />
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={item.weight}
                onChange={(e) => updateItem(item.id, 'weight', parseFloat(e.target.value))}
                className="input w-16"
              />
              <input
                type="number"
                step="0.1"
                min="0"
                value={item.grade}
                onChange={(e) => updateItem(item.id, 'grade', parseFloat(e.target.value))}
                className="input w-20"
              />
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={item.maxGrade}
                onChange={(e) => updateItem(item.id, 'maxGrade', parseFloat(e.target.value))}
                className="input w-20"
              />
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 p-1"
                disabled={items.length <= 1}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button
            onClick={addItem}
            className="btn-outline btn-sm"
          >
            <Plus className="mr-2" size={16} />
            Adicionar Atividade
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Meta de nota final (opcional)</label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={targetGrade}
            onChange={(e) => setTargetGrade(e.target.value)}
            placeholder="Ex: 70"
            className="input w-32"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular Nota Final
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
                rows={12}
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
          <strong>Fórmula:</strong> Nota Final = Σ(Nota_i / Máxima_i × 100 × Peso_i) / 100<br />
          <strong>Conceitos:</strong> A≥90 | B≥80 | C≥70 | D≥60 | F{'<'}60<br />
          A soma dos pesos deve ser exatamente 100%.
        </div>
      </div>
    </div>
  );
};

export default CalculatorGrade;