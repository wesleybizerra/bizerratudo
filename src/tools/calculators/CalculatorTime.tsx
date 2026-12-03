import React, { useState } from 'react';
import { Copy, Download, X, Check, Clock } from 'lucide-react';

type TimeCalcType = 'add' | 'subtract' | 'convert' | 'between' | 'duration';

export const CalculatorTime = () => {
  const [calcType, setCalcType] = useState<TimeCalcType>('add');
  const [hours1, setHours1] = useState('');
  const [minutes1, setMinutes1] = useState('');
  const [seconds1, setSeconds1] = useState('');
  const [hours2, setHours2] = useState('');
  const [minutes2, setMinutes2] = useState('');
  const [seconds2, setSeconds2] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const parseTime = (h: string, m: string, s: string): number => {
    const hh = parseInt(h) || 0;
    const mm = parseInt(m) || 0;
    const ss = parseInt(s) || 0;
    return hh * 3600 + mm * 60 + ss;
  };

  const formatTime = (totalSeconds: number): string => {
    const sign = totalSeconds < 0 ? '-' : '';
    totalSeconds = Math.abs(totalSeconds);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${sign}${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const calculate = () => {
    setError('');
    try {
      let res = '';
      switch (calcType) {
        case 'add': {
          const t1 = parseTime(hours1, minutes1, seconds1);
          const t2 = parseTime(hours2, minutes2, seconds2);
          res = `Soma: ${formatTime(t1 + t2)} (${t1 + t2} segundos)`;
          break;
        }
        case 'subtract': {
          const t1 = parseTime(hours1, minutes1, seconds1);
          const t2 = parseTime(hours2, minutes2, seconds2);
          res = `Diferença: ${formatTime(t1 - t2)} (${t1 - t2} segundos)`;
          break;
        }
        case 'convert': {
          const t1 = parseTime(hours1, minutes1, seconds1);
          const totalHours = t1 / 3600;
          const totalMinutes = t1 / 60;
          res = `Tempo total: ${formatTime(t1)}
Total em horas: ${totalHours.toFixed(4)} h
Total em minutos: ${totalMinutes.toFixed(2)} min
Total em segundos: ${t1} s`;
          break;
        }
        case 'between': {
          const t1 = parseTime(hours1, minutes1, seconds1);
          const t2 = parseTime(hours2, minutes2, seconds2);
          const diff = Math.abs(t1 - t2);
          res = `Tempo entre: ${formatTime(diff)} (${diff} segundos)`;
          break;
        }
        case 'duration': {
          const t1 = parseTime(hours1, minutes1, seconds1);
          const days = Math.floor(t1 / 86400);
          const hours = Math.floor((t1 % 86400) / 3600);
          const mins = Math.floor((t1 % 3600) / 60);
          const secs = t1 % 60;
          res = `Duração: ${days}d ${hours}h ${mins}m ${secs}s
Total dias: ${(t1 / 86400).toFixed(4)}
Total horas: ${(t1 / 3600).toFixed(4)}
Total minutos: ${(t1 / 60).toFixed(2)}`;
          break;
        }
      }
      setResult(res);
      setCopied(false);
    } catch (err) {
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
    a.download = 'calculadora-tempo.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setHours1(''); setMinutes1(''); setSeconds1('');
    setHours2(''); setMinutes2(''); setSeconds2('');
    setResult(''); setError('');
  };

  const showSecondTime = calcType !== 'convert' && calcType !== 'duration';

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2"><Clock size={28} /> Calculadora de Tempo</h1>
        <p className="text-gray-600 dark:text-gray-400">Some, subtraia, converta e calcule durações de tempo.</p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'add', label: 'Somar tempos' },
            { id: 'subtract', label: 'Subtrair tempos' },
            { id: 'convert', label: 'Converter para h/min/s' },
            { id: 'between', label: 'Tempo entre dois horários' },
            { id: 'duration', label: 'Duração detalhada' },
          ].map(type => (
            <button
              key={type.id}
              onClick={() => { setCalcType(type.id as TimeCalcType); clearAll(); }}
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
          <div>
            <label className="block text-sm font-medium mb-1">Tempo 1</label>
            <div className="flex gap-2">
              <input type="number" min="0" max="999" value={hours1} onChange={(e) => setHours1(e.target.value)} placeholder="Horas" className="input w-20" />
              <input type="number" min="0" max="59" value={minutes1} onChange={(e) => setMinutes1(e.target.value)} placeholder="Min" className="input w-20" />
              <input type="number" min="0" max="59" value={seconds1} onChange={(e) => setSeconds1(e.target.value)} placeholder="Seg" className="input w-20" />
            </div>
          </div>
          {showSecondTime && (
            <div>
              <label className="block text-sm font-medium mb-1">Tempo 2</label>
              <div className="flex gap-2">
                <input type="number" min="0" max="999" value={hours2} onChange={(e) => setHours2(e.target.value)} placeholder="Horas" className="input w-20" />
                <input type="number" min="0" max="59" value={minutes2} onChange={(e) => setMinutes2(e.target.value)} placeholder="Min" className="input w-20" />
                <input type="number" min="0" max="59" value={seconds2} onChange={(e) => setSeconds2(e.target.value)} placeholder="Seg" className="input w-20" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={calculate} className="btn-primary"><Clock className="mr-2" size={16} /> Calcular</button>
          <button onClick={clearAll} className="btn-outline"><X className="mr-2" size={16} /> Limpar</button>
        </div>

        {error && <div className="p-3 bg-red-100 text-red-800 rounded text-sm">{error}</div>}

        {result && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">Resultado</label>
            <div className="relative">
              <textarea value={result} readOnly rows={6} className="input text-lg font-mono pr-12" />
              <button onClick={copyResult} className="absolute right-3 top-3 text-gray-500 hover:text-primary-500">
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex gap-2">
              <button onClick={downloadResult} className="btn-outline"><Download className="mr-2" size={16} /> Baixar .txt</button>
            </div>
          </div>
        )}

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
          <strong>Exemplos:</strong> 1h 30m + 2h 45m = 4h 15m | 10h - 3h 30m = 6h 30m
        </div>
      </div>
    </div>
  );
};

export default CalculatorTime;