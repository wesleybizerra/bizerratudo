import React, { useState } from 'react';
import { Copy, Download, X, Check, Plus, Trash2 } from 'lucide-react';

type GradeItem = {
  id: number;
  name: string;
  grade: number;
  credits: number;
};

const gradeScale = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'D-': 0.7,
  'F': 0.0,
};

const brazilianScale = {
  'A': 4.0, 'B': 3.0, 'C': 2.0, 'D': 1.0, 'F': 0.0,
};

export const CalculatorGPA = () => {
  const [courses, setCourses] = useState<GradeItem[]>([
    { id: 1, name: '', grade: 0, credits: 3 },
    { id: 2, name: '', grade: 0, credits: 3 },
    { id: 3, name: '', grade: 0, credits: 3 },
  ]);
  const [scale, setScale] = useState<'us' | 'brazil'>('us');
  const [targetGPA, setTargetGPA] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [nextId, setNextId] = useState(4);

  const calculate = () => {
    const validCourses = courses.filter(c => c.credits > 0 && c.grade >= 0);
    if (validCourses.length === 0) {
      setError('Adicione pelo menos uma disciplina com créditos e nota.');
      return;
    }

    try {
      let totalPoints = 0;
      let totalCredits = 0;
      let weightedSum = 0;

      validCourses.forEach(course => {
        const points = scale === 'us' ? course.grade : course.grade;
        totalPoints += points * course.credits;
        totalCredits += course.credits;
        weightedSum += points * course.credits;
      });

      const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

      // Grade distribution
      const distribution = validCourses.reduce((acc, c) => {
        const letter = scale === 'us' ? pointsToLetterUS(c.grade) : pointsToLetterBR(c.grade);
        acc[letter] = (acc[letter] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      let label = `GPA/CR: ${gpa.toFixed(2)}\nTotal de créditos: ${totalCredits}\nPontos totais: ${totalPoints.toFixed(2)}\n\nDisciplinas:\n`;

      validCourses.forEach(c => {
        const letter = scale === 'us' ? pointsToLetterUS(c.grade) : pointsToLetterBR(c.grade);
        label += `  ${c.name || 'Disciplina'}: ${c.grade.toFixed(1)} (${letter}) × ${c.credits} créditos = ${(c.grade * c.credits).toFixed(1)} pontos\n`;
      });

      if (targetGPA) {
        const target = parseFloat(targetGPA);
        if (!isNaN(target) && target > gpa && target <= 4.0) {
          // Calculate needed credits with 4.0 to reach target
          const needed = (target * totalCredits - totalPoints) / (4.0 - target);
          label += `\nPara atingir GPA ${target.toFixed(2)}: precisa de ${Math.ceil(needed)} créditos com nota 4.0 (A/A+)`;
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

  const pointsToLetterUS = (points: number): string => {
    if (points >= 3.85) return 'A+';
    if (points >= 3.5) return 'A';
    if (points >= 3.15) return 'A-';
    if (points >= 2.85) return 'B+';
    if (points >= 2.5) return 'B';
    if (points >= 2.15) return 'B-';
    if (points >= 1.85) return 'C+';
    if (points >= 1.5) return 'C';
    if (points >= 1.15) return 'C-';
    if (points >= 0.85) return 'D+';
    if (points >= 0.5) return 'D';
    if (points >= 0.15) return 'D-';
    return 'F';
  };

  const pointsToLetterBR = (points: number): string => {
    if (points >= 3.5) return 'A';
    if (points >= 2.5) return 'B';
    if (points >= 1.5) return 'C';
    if (points >= 0.5) return 'D';
    return 'F';
  };

  const addCourse = () => {
    setCourses([...courses, { id: nextId, name: '', grade: 0, credits: 3 }]);
    setNextId(nextId + 1);
  };

  const removeCourse = (id: number) => {
    if (courses.length <= 1) return;
    setCourses(courses.filter(c => c.id !== id));
  };

  const updateCourse = (id: number, field: keyof GradeItem, value: string | number) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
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
    a.download = 'calculadora-gpa.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setCourses([
      { id: 1, name: '', grade: 0, credits: 3 },
      { id: 2, name: '', grade: 0, credits: 3 },
      { id: 3, name: '', grade: 0, credits: 3 },
    ]);
    setNextId(4);
    setTargetGPA('');
    setResult('');
    setError('');
  };

  const gradeOptions = scale === 'us'
    ? [4.0, 3.7, 3.3, 3.0, 2.7, 2.3, 2.0, 1.7, 1.3, 1.0, 0.7, 0.0]
    : [4.0, 3.0, 2.0, 1.0, 0.0];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de GPA / CR (Coeficiente de Rendimento)</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule seu coeficiente de rendimento acadêmico ponderado por créditos.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setScale('us')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              scale === 'us' ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Escala EUA (4.0, 3.7, 3.3...)
          </button>
          <button
            onClick={() => setScale('brazil')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              scale === 'brazil' ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Escala Brasil (4.0, 3.0, 2.0...)
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
            <div className="w-48">Disciplina</div>
            <div className="w-20">Nota</div>
            <div className="w-20">Créditos</div>
            <div className="w-10"></div>
          </div>
          {courses.map(course => (
            <div key={course.id} className="flex gap-2 items-center">
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                placeholder="Nome da disciplina"
                className="input flex-1"
              />
              <select
                value={course.grade}
                onChange={(e) => updateCourse(course.id, 'grade', parseFloat(e.target.value))}
                className="input w-20"
              >
                {gradeOptions.map(g => (
                  <option key={g} value={g}>
                    {scale === 'us' ? g.toFixed(1) : g === 4 ? 'A' : g === 3 ? 'B' : g === 2 ? 'C' : g === 1 ? 'D' : 'F'}
                  </option>
                ))}
              </select>
              <input
                type="number"
                step="1"
                min="1"
                max="10"
                value={course.credits}
                onChange={(e) => updateCourse(course.id, 'credits', parseInt(e.target.value))}
                className="input w-20"
              />
              <button
                onClick={() => removeCourse(course.id)}
                className="text-red-500 hover:text-red-700 p-1"
                disabled={courses.length <= 1}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button
            onClick={addCourse}
            className="btn-outline btn-sm"
          >
            <Plus className="mr-2" size={16} />
            Adicionar Disciplina
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Meta de GPA (opcional)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="4"
            value={targetGPA}
            onChange={(e) => setTargetGPA(e.target.value)}
            placeholder="Ex: 3.5"
            className="input w-32"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular GPA/CR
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
          <strong>Como funciona:</strong> GPA/CR = Σ(Nota × Créditos) / Σ(Créditos)<br />
          <strong>EUA:</strong> A+=4.0, A=4.0, A-=3.7, B+=3.3, B=3.0, B-=2.7, C+=2.3, C=2.0, C-=1.7, D+=1.3, D=1.0, F=0<br />
          <strong>Brasil:</strong> A=4.0, B=3.0, C=2.0, D=1.0, F=0 (conforme resolução CNE/CES)
        </div>
      </div>
    </div>
  );
};

export default CalculatorGPA;