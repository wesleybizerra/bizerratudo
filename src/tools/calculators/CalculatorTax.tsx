import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type TaxType = 'iss' | 'icms' | 'ipi' | 'pis_cofins' | 'simple_national' | 'lucro_presumido';

export const CalculatorTax = () => {
  const [taxType, setTaxType] = useState<TaxType>('iss');
  const [revenue, setRevenue] = useState('');
  const [rate, setRate] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Typical rates by tax type
  const defaultRates: Record<TaxType, number> = {
    iss: 5, // 2-5% typical
    icms: 18, // 12-25% varies by state
    ipi: 10, // varies by product
    pis_cofins: 9.25, // 3.65% + 5.6% cumulative, or 9.25% non-cumulative
    simple_national: 6, // varies by bracket
    lucro_presumido: 11.33, // IRPJ 4.8% + CSLL 2.88% + PIS/COFINS 3.65%
  };

  const taxNames: Record<TaxType, string> = {
    iss: 'ISS (Serviços)',
    icms: 'ICMS (Circulação de Mercadorias)',
    ipi: 'IPI (Produtos Industrializados)',
    pis_cofins: 'PIS/COFINS',
    simple_national: 'Simples Nacional',
    lucro_presumido: 'Lucro Presumido',
  };

  const calculate = () => {
    const rev = parseFloat(revenue);
    const r = parseFloat(rate) || defaultRates[taxType];
    setError('');

    if (isNaN(rev) || rev < 0) {
      setError('Informe a receita/faturamento.');
      return;
    }

    try {
      let tax = 0;
      let label = '';

      switch (taxType) {
        case 'iss':
          tax = rev * r / 100;
          label = `${taxNames[taxType]}: R$ ${tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Faturamento: R$ ${rev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Alíquota: ${r}%
Base de cálculo: Faturamento bruto
${municipality ? `Município: ${municipality}` : ''}
Observação: Alíquota varia 2-5% conforme município`;
          break;

        case 'icms':
          tax = rev * r / 100;
          label = `${taxNames[taxType]}: R$ ${tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Faturamento: R$ ${rev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Alíquota: ${r}%
Observação: Alíquota interestadual 7%/12%, interna varia por estado (17-25%)`;
          break;

        case 'ipi':
          tax = rev * r / 100;
          label = `${taxNames[taxType]}: R$ ${tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Faturamento: R$ ${rev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Alíquota: ${r}%
Observação: Alíquota varia por NCM do produto (0-30%+)`;
          break;

        case 'pis_cofins':
          // Non-cumulative regime
          tax = rev * r / 100;
          const pis = rev * 1.65 / 100;
          const cofins = rev * 7.6 / 100;
          label = `${taxNames[taxType]} (Não Cumulativo): R$ ${tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  PIS (1,65%): R$ ${pis.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  COFINS (7,6%): R$ ${cofins.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Faturamento: R$ ${rev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Cumulativo seria: PIS 0,65% + COFINS 3% = 3,65%`;
          break;

        case 'simple_national':
          // Simplified - Annex III (Services) as example
          let annex = 'Anexo III (Serviços)';
          let effectiveRate = r;
          if (rev <= 180000) { effectiveRate = 6; annex = 'Faixa 1 (até R$ 180k)'; }
          else if (rev <= 360000) { effectiveRate = 11.2; annex = 'Faixa 2'; }
          else if (rev <= 720000) { effectiveRate = 13.5; annex = 'Faixa 3'; }
          else if (rev <= 1800000) { effectiveRate = 16; annex = 'Faixa 4'; }
          else if (rev <= 3600000) { effectiveRate = 21; annex = 'Faixa 5'; }
          else { effectiveRate = 33; annex = 'Faixa 6 (acima de R$ 3,6M)'; }
          tax = rev * effectiveRate / 100;
          label = `${taxNames[taxType]} (${annex}): R$ ${tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Faturamento anual: R$ ${rev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Alíquota efetiva: ${effectiveRate}%
Inclui: IRPJ + CSLL + PIS + COFINS + CPP + ICMS/ISS`;
          break;

        case 'lucro_presumido':
          const irpj = rev * 0.048;
          const csll = rev * 0.0288;
          const pisLP = rev * 0.0065;
          const cofinsLP = rev * 0.03;
          const total = irpj + csll + pisLP + cofinsLP;
          label = `${taxNames[taxType]} (Presumido 32% para serviços): R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Receita bruta: R$ ${rev.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  IRPJ (15% s/ 32%): R$ ${irpj.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  CSLL (9% s/ 32%): R$ ${csll.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  PIS (0,65%): R$ ${pisLP.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
  COFINS (3%): R$ ${cofinsLP.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Alíquota efetiva total: ~11,33%`;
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
    a.download = 'calculadora-impostos.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setRevenue('');
    setRate('');
    setMunicipality('');
    setResult('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Impostos (Brasil)</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Estime ISS, ICMS, IPI, PIS/COFINS, Simples Nacional ou Lucro Presumido.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'iss', label: 'ISS' },
            { id: 'icms', label: 'ICMS' },
            { id: 'ipi', label: 'IPI' },
            { id: 'pis_cofins', label: 'PIS/COFINS' },
            { id: 'simple_national', label: 'Simples Nacional' },
            { id: 'lucro_presumido', label: 'Lucro Presumido' },
          ].map(type => (
            <button
              key={type.id}
              onClick={() => { setTaxType(type.id as TaxType); clearAll(); setRate(defaultRates[type.id].toString()); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                taxType === type.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type.id === 'pis_cofins' ? 'PIS/COFINS' : type.id === 'simple_national' ? 'Simples' : type.id === 'lucro_presumido' ? 'Lucro Pres.' : type.id.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Faturamento/Receita (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              placeholder="Ex: 100000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Alíquota (%) - opcional</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder={`Padrão: ${defaultRates[taxType]}%`}
              className="input"
            />
          </div>
          {taxType === 'iss' && (
            <div>
              <label className="block text-sm font-medium mb-1">Município - opcional</label>
              <input
                type="text"
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                placeholder="Ex: São Paulo"
                className="input"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={calculate}
            className="btn-primary"
          >
            Calcular Imposto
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
          <strong>Observações importantes:</strong><br />
          • Valores são estimativas simplificadas para planejamento<br />
          • Alíquotas variam por município, estado, atividade e regime tributário<br />
          • Simples Nacional tem faixas progressivas por anexo (I a VI)<br />
          • Lucro Presumido: base 32% serviços, 8% comércio/indústria<br />
          • Consulte contador para cálculos oficiais e obrigações acessórias
        </div>
      </div>
    </div>
  );
};

export default CalculatorTax;