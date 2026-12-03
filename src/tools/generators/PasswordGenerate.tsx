import React, { useState } from 'react';
import { Copy, Check, X } from 'lucide-react';

export const PasswordGenerate = () => {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = '';
    if (includeUppercase) chars += uppercase;
    if (includeLowercase) chars += lowercase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    if (!chars) {
      setPassword('');
      return;
    }

    let result = '';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      result += chars[array[i] % chars.length];
    }

    setPassword(result);
    setCopied(false);
  };

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Gerador de senhas seguras</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Gere senhas aleatórias e seguras com opções personalizáveis.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Maiúsculas (A-Z)</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Minúsculas (a-z)</span>
          </label>
        </div>
        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Números (0-9)</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Símbolos (!@#$...)</span>
          </label>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Comprimento da senha: {length}
          </label>
          <input
            type="range"
            min="4"
            max="64"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <button
          onClick={generatePassword}
          className="w-full btn-primary"
        >
          Gerar Senha
        </button>

        {password && (
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-1">Senha gerada:</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                readOnly
                className="input font-mono text-base pr-12"
              />
              <button
                onClick={copyPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary-500"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span className="sr-only">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    <span className="sr-only">Copiar senha</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {copied ? 'Senha copiada para a área de transferência!' : 'Clique no ícone para copiar'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PasswordGenerate;