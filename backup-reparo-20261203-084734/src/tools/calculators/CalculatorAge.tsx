import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

export const CalculatorAge = () => {
  const [birthDate, setBirthDate] = useState('');
  const [referenceDate, setReferenceDate] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    if (!birthDate) {
      setError('Selecione a data de nascimento.');
      return;
    }

    const birth = new Date(birthDate);
    const ref = referenceDate ? new Date(referenceDate) : new Date();
    setError('');

    if (birth > ref) {
      setError('Data de nascimento não pode ser futura.');
      return;
    }

    try {
      let years = ref.getFullYear() - birth.getFullYear();
      let months = ref.getMonth() - birth.getMonth();
      let days = ref.getDate() - birth.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(ref.getFullYear(), ref.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      // Total days
      const diffTime = Math.abs(ref.getTime() - birth.getTime());
      const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const totalWeeks = Math.floor(totalDays / 7);
      const totalMonths = years * 12 + months;
      const totalHours = totalDays * 24;
      const totalMinutes = totalHours * 60;

      // Next birthday
      let nextBirthday = new Date(ref.getFullYear(), birth.getMonth(), birth.getDate());
      if (nextBirthday <= ref) {
        nextBirthday = new Date(ref.getFullYear() + 1, birth.getMonth(), birth.getDate());
      }
      const daysToBirthday = Math.ceil((nextBirthday.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24));

      // Zodiac sign
      const zodiac = getZodiacSign(birth.getMonth(), birth.getDate());

      const output = `Idade exata: ${years} anos, ${months} meses e ${days} dias
Total de dias: ${totalDays.toLocaleString()}
Total de semanas: ${totalWeeks.toLocaleString()}
Total de meses: ${totalMonths.toLocaleString()}
Total de horas: ${totalHours.toLocaleString()}
Total de minutos: ${totalMinutes.toLocaleString()}
Próximo aniversário: em ${daysToBirthday} dia(s) (${nextBirthday.toLocaleDateString('pt-BR')})
Signo: ${zodiac}`;

      setResult(output);
      setCopied(false);
    } catch (err) {
      console.error(err);
      setError('Erro no cálculo.');
      setResult('');
    }
  };

  const getZodiacSign = (month: number, day: number): string => {
    const signs = [
      { sign: 'Capricórnio', start: [0, 20], end: [1, 18] },
      { sign: 'Aquário', start: [1, 19], end: [2, 20] },
      { sign: 'Peixes', start: [2, 21], end: [3, 19] },
      { sign: 'Áries', start: [3, 20], end: [4, 20] },
      { sign: 'Touro', start: [4, 21], end: [5, 20] },
      { sign: 'Gêmeos', start: [5, 21], end: [6, 20] },
      { sign: 'Câncer', start: [6, 21], end: [7, 22] },
      { sign: 'Leão', start: [7, 23], end: [8, 22] },
      { sign: 'Virgem', start: [8, 23], end: [9, 22] },
      { sign: 'Libra', start: [9, 23], end: [10, 22] },
      { sign: 'Escorpião', start: [10, 23], end: [11, 21] },
      { sign: 'Sagitário', start: [11, 22], end: [0, 19] },
    ];

    for (const s of signs) {
      const [sm, sd] = s.start;
      const [em, ed] = s.end;
      if ((month === sm && day >= sd) || (month === em && day <= ed)) {
        return s.sign;
      }
    }
    return 'Capricórnio';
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
    a.download = 'calculadora-idade.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setBirthDate('');
    setReferenceDate('');
    setResult('');
    setError('');
  };

  // Set default reference date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Idade</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule a idade exata em anos, meses, dias e muito mais.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Data de nascimento</label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              max={today}
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Data de referência (opcional)</label>
            <input
              type="date"
              value={referenceDate}
              onChange={(e) => setReferenceDate(e.target.value)}
              max={today}
              className="input"
            />
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Padrão: data de hoje ({new Date().toLocaleDateString('pt-BR')})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular Idade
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
                rows={10}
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
          <strong>Funcionalidades:</strong> Idade exata, total de dias/semanas/meses/horas/minutos,
          dias até próximo aniversário e signo do zodíaco.
        </div>
      </div>
    </div>
  );
};

export default CalculatorAge;