import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

export const Base64Encoder = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    setError('');
  };

  const process = () => {
    if (!input.trim()) {
      setError('Digite um texto para processar.');
      return;
    }

    try {
      if (mode === 'encode') {
        const encoded = btoa(unescape(encodeURIComponent(input)));
        setOutput(encoded);
      } else {
        const decoded = decodeURIComponent(escape(atob(input)));
        setOutput(decoded);
      }
      setError('');
      setCopied(false);
    } catch (err) {
      console.error(err);
      setError(mode === 'encode' ? 'Erro ao codificar.' : 'Erro ao decodificar. Verifique se o texto é um Base64 válido.');
      setOutput('');
    }
  };

  const copyOutput = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadOutput = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = mode === 'encode' ? 'base64-encoded.txt' : 'base64-decoded.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Codificador/Decodificador Base64</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Converta texto para Base64 e vice-versa.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => { setMode('encode'); setOutput(''); setError(''); }}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'encode'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Codificar (Texto → Base64)
          </button>
          <button
            onClick={() => { setMode('decode'); setOutput(''); setError(''); }}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'decode'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Decodificar (Base64 → Texto)
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            {mode === 'encode' ? 'Texto original' : 'Texto Base64'}
          </label>
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder={mode === 'encode' ? 'Digite o texto para codificar...' : 'Cole o Base64 para decodificar...'}
            rows={6}
            className="input text-sm resize-y min-h-[120px] font-mono"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={process}
            className="btn-primary"
          >
            {mode === 'encode' ? 'Codificar' : 'Decodificar'}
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

        {output && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">
              {mode === 'encode' ? 'Resultado Base64' : 'Texto decodificado'}
            </label>
            <div className="relative">
              <textarea
                value={output}
                readOnly
                rows={6}
                className="input text-sm resize-y min-h-[120px] font-mono pr-12"
              />
              <button
                onClick={copyOutput}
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
                onClick={downloadOutput}
                className="btn-outline"
              >
                <Download className="mr-2" size={16} />
                Baixar .txt
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Base64Encoder;