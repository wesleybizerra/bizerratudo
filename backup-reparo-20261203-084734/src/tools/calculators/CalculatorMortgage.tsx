import React, { useState } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

type CalcType = 'payment' | 'principal' | 'rate' | 'term';

export const CalculatorMortgage = () => {
  const [calcType, setCalcType] = useState<CalcType>('payment');
  const [propertyPrice, setPropertyPrice] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [downPaymentPercent, setDownPaymentPercent] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [termYears, setTermYears] = useState('30');
  const [propertyTax, setPropertyTax] = useState('0');
  const [insurance, setInsurance] = useState('0');
  const [hoa, setHoa] = useState('0');
  const [payment, setPayment] = useState('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [schedule, setSchedule] = useState<{year: number, principal: number, interest: number, balance: number}[]>([]);

  const calculate = () => {
    const price = parseFloat(propertyPrice);
    const down = downPaymentPercent ? price * parseFloat(downPaymentPercent) / 100 : parseFloat(downPayment) || 0;
    const loan = parseFloat(loanAmount) || (price - down);
    const rate = parseFloat(interestRate) / 100 / 12;
    const years = parseInt(termYears);
    const months = years * 12;
    const tax = parseFloat(propertyTax) / 12;
    const ins = parseFloat(insurance) / 12;
    const hoaFee = parseFloat(hoa) / 12;
    const pmt = parseFloat(payment);
    setError('');
    setSchedule([]);

    try {
      let res = 0;
      let label = '';

      switch (calcType) {
        case 'payment':
          if (isNaN(loan) || isNaN(rate) || isNaN(months) || loan <= 0 || months <= 0) {
            setError('Preencha valor do imóvel, entrada, taxa e prazo.');
            return;
          }
          if (rate === 0) {
            res = loan / months;
          } else {
            res = loan * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
          }
          const totalMonthly = res + tax + ins + hoaFee;
          const totalPaid = totalMonthly * months;
          const totalInterest = (res * months) - loan;

          // Annual schedule
          let balance = loan;
          const sched = [];
          for (let y = 1; y <= years; y++) {
            let yearlyPrincipal = 0;
            let yearlyInterest = 0;
            for (let m = 0; m < 12; m++) {
              const interest = balance * rate;
              const principal = res - interest;
              balance -= principal;
              yearlyPrincipal += principal;
              yearlyInterest += interest;
            }
            sched.push({ year: y, principal: yearlyPrincipal, interest: yearlyInterest, balance: Math.max(0, balance) });
          }
          setSchedule(sched);

          label = `Financiamento: R$ ${loan.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Entrada: R$ ${down.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (${price > 0 ? ((down/price)*100).toFixed(1) : 0}%)
Parcelas: ${months} meses (${years} anos)
Taxa: ${parseFloat(interestRate).toFixed(2)}% a.a. (${(rate*100).toFixed(4)}% a.m.)

--- Pagamento Mensal ---
Principal + Juros: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
IPTU/taxas: R$ ${tax.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Seguro: R$ ${ins.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Condomínio: R$ ${hoaFee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Total mensal: R$ ${totalMonthly.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}

--- Totais ---
Total pago: R$ ${totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Total de juros: R$ ${totalInterest.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Custo total do imóvel: R$ ${(totalPaid + down).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
          break;

        case 'principal':
          if (isNaN(pmt) || isNaN(rate) || isNaN(months) || pmt <= 0 || months <= 0) {
            setError('Preencha parcela, taxa e prazo.');
            return;
          }
          if (rate === 0) {
            res = pmt * months;
          } else {
            res = pmt * (Math.pow(1 + rate, months) - 1) / (rate * Math.pow(1 + rate, months));
          }
          label = `Valor máximo do financiamento: R$ ${res.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Parcela (s/ taxas): R$ ${pmt.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
Prazo: ${years} anos`;
          break;

        case 'rate':
          if (isNaN(loan) || isNaN(pmt) || isNaN(months) || loan <= 0 || pmt <= 0 || months <= 0) {
            setError('Preencha financiamento, parcela e prazo.');
            return;
          }
          if (pmt * months <= loan) {
            setError('Parcela total deve ser maior que o financiamento.');
            return;
          }
          let guess = 0.01 / 12;
          for (let i = 0; i < 100; i++) {
            const f = loan * guess * Math.pow(1 + guess, months) / (Math.pow(1 + guess, months) - 1) - pmt;
            const df = loan * (Math.pow(1 + guess, months) - 1 - months * guess * Math.pow(1 + guess, months - 1)) / Math.pow(Math.pow(1 + guess, months) - 1, 2);
            const newGuess = guess - f / df;
            if (Math.abs(newGuess - guess) < 0.0000001) { guess = newGuess; break; }
            guess = newGuess;
          }
          res = guess * 12 * 100;
          label = `Taxa de juros: ${res.toFixed(4)}% a.a.\n(${res / 12}% a.m.)`;
          break;

        case 'term':
          if (isNaN(loan) || isNaN(rate) || isNaN(pmt) || loan <= 0 || rate <= 0 || pmt <= 0) {
            setError('Preencha financiamento, taxa e parcela.');
            return;
          }
          if (pmt <= loan * rate) {
            setError('Parcela deve ser maior que os juros mensais.');
            return;
          }
          res = Math.log(pmt / (pmt - loan * rate)) / Math.log(1 + rate);
          const yrs = res / 12;
          label = `Prazo: ${res.toFixed(1)} meses (${yrs.toFixed(1)} anos)\nParcela (s/ taxas): R$ ${pmt.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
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
    let content = result;
    if (schedule.length > 0) {
      content += '\n\n--- Resumo Anual ---\nAno | Principal | Juros | Saldo\n';
      schedule.forEach(s => {
        content += `${s.year} | R$ ${s.principal.toLocaleString('pt-BR', {minimumFractionDigits:2})} | R$ ${s.interest.toLocaleString('pt-BR', {minimumFractionDigits:2})} | R$ ${s.balance.toLocaleString('pt-BR', {minimumFractionDigits:2})}\n`;
      });
    }
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'calculadora-financiamento.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setPropertyPrice('');
    setDownPayment('');
    setDownPaymentPercent('');
    setLoanAmount('');
    setInterestRate('');
    setTermYears('30');
    setPropertyTax('0');
    setInsurance('0');
    setHoa('0');
    setPayment('');
    setResult('');
    setError('');
    setSchedule([]);
  };

  const handlePriceChange = (val: string) => {
    setPropertyPrice(val);
    if (downPaymentPercent) {
      const p = parseFloat(val);
      const perc = parseFloat(downPaymentPercent);
      setDownPayment((p * perc / 100).toFixed(2));
      setLoanAmount((p * (1 - perc / 100)).toFixed(2));
    }
  };

  const handleDownPercentChange = (val: string) => {
    setDownPaymentPercent(val);
    const price = parseFloat(propertyPrice);
    if (price && val) {
      const perc = parseFloat(val);
      setDownPayment((price * perc / 100).toFixed(2));
      setLoanAmount((price * (1 - perc / 100)).toFixed(2));
    }
  };

  const handleDownChange = (val: string) => {
    setDownPayment(val);
    const price = parseFloat(propertyPrice);
    if (price && val) {
      const down = parseFloat(val);
      setDownPaymentPercent(((down / price) * 100).toFixed(1));
      setLoanAmount((price - down).toFixed(2));
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Calculadora de Financiamento Imobiliário</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calcule parcelas, valor do financiamento, taxa ou prazo com IPTU, seguro e condomínio.
        </p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'payment', label: 'Parcela Mensal' },
            { id: 'principal', label: 'Valor Financiado' },
            { id: 'rate', label: 'Taxa de Juros' },
            { id: 'term', label: 'Prazo' },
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Valor do imóvel (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={propertyPrice}
              onChange={(e) => handlePriceChange(e.target.value)}
              placeholder="Ex: 500000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Entrada (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={downPayment}
              onChange={(e) => handleDownChange(e.target.value)}
              placeholder="Ex: 100000"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Entrada (%)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="100"
              value={downPaymentPercent}
              onChange={(e) => handleDownPercentChange(e.target.value)}
              placeholder="Ex: 20"
              className="input"
            />
          </div>
          {calcType === 'principal' || calcType === 'rate' || calcType === 'term' ? (
            <div>
              <label className="block text-sm font-medium mb-1">Valor do financiamento (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="Ex: 400000"
                className="input"
              />
            </div>
          ) : null}
          <div>
            <label className="block text-sm font-medium mb-1">Taxa de juros (% a.a.)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="30"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="Ex: 10.5"
              className="input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Prazo (anos)</label>
            <input
              type="number"
              step="1"
              min="1"
              max="40"
              value={termYears}
              onChange={(e) => setTermYears(e.target.value)}
              placeholder="Ex: 30"
              className="input"
            />
          </div>
          {calcType === 'payment' ? (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">IPTU/Taxas anuais (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={propertyTax}
                  onChange={(e) => setPropertyTax(e.target.value)}
                  placeholder="Ex: 2000"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Seguro anual (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={insurance}
                  onChange={(e) => setInsurance(e.target.value)}
                  placeholder="Ex: 1000"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Condomínio mensal (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={hoa}
                  onChange={(e) => setHoa(e.target.value)}
                  placeholder="Ex: 500"
                  className="input"
                />
              </div>
            </>
          ) : null}
          {calcType === 'principal' ? (
            <div>
              <label className="block text-sm font-medium mb-1">Parcela desejada (s/ taxas) (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                placeholder="Ex: 3000"
                className="input"
              />
            </div>
          ) : calcType === 'rate' ? (
            <div>
              <label className="block text-sm font-medium mb-1">Parcela (s/ taxas) (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                placeholder="Ex: 3000"
                className="input"
              />
            </div>
          ) : calcType === 'term' ? (
            <div>
              <label className="block text-sm font-medium mb-1">Parcela (s/ taxas) (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                placeholder="Ex: 3000"
                className="input"
              />
            </div>
          ) : null}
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
                rows={16}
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

        {schedule.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Resumo Anual (Principal + Juros)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300 dark:border-gray-600">
                    <th className="text-left p-2">Ano</th>
                    <th className="text-right p-2">Principal</th>
                    <th className="text-right p-2">Juros</th>
                    <th className="text-right p-2">Saldo Devedor</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map(s => (
                    <tr key={s.year} className="border-b border-gray-200 dark:border-gray-700">
                      <td className="p-2">{s.year}</td>
                      <td className="text-right p-2">R$ ${s.principal.toLocaleString('pt-BR', {minimumFractionDigits:2})}</td>
                      <td className="text-right p-2">R$ ${s.interest.toLocaleString('pt-BR', {minimumFractionDigits:2})}</td>
                      <td className="text-right p-2">R$ ${s.balance.toLocaleString('pt-BR', {minimumFractionDigits:2})}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalculatorMortgage;