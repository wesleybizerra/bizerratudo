import React, { useState, useRef } from 'react';
import { Copy, Download, X, Check } from 'lucide-react';

const generateWhatsappLink = (phone: string, message: string) => {
  const formattedNumber = phone.replace(/[^+\d]/g, '');
  const url = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
  return url;
};

export const WhatsappLink = () => {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value.replace(/[^+\d]/g, ''));
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
  };

  const generateLink = () => {
    if (!phone || !message) {
      setError('Preencha o número de telefone e a mensagem.');
      return;
    }

    setError('');
    setLoading(true);
    setMessage('');

    try {
      const url = generateWhatsappLink(phone, message);
      setLink(url);
    } catch (err) {
      console.error(err);
      setError('Erro ao gerar link.');
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    if (!link) return;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadLink = () => {
    if (!link) return;
    const a = document.createElement('a');
    a.href = link;
    a.download = 'whatsapp-link.txt';
    a.click();
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Gerador de link para WhatsApp</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Crie links diretos para o WhatsApp com número e mensagem pré-definidos.
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
        <input
          type="text"
          placeholder="Número (ex: +5511999999999)"
          value={phone}
          onChange={handlePhoneChange}
          className="w-full p-2 rounded border text-sm"
        />
        <input
          type="text"
          placeholder="Mensagem (ex: Olá, tudo bem?)"
          value={message}
          onChange={handleMessageChange}
          className="w-full p-2 rounded border text-sm"
        />
        <button
          onClick={generateLink}
          disabled={!phone || !message || loading}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2"
        >
          {loading ? 'Gerando...' : 'Gerar link'}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-100 text-red-800 rounded text-sm">
          {error}
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-100 text-red-800 rounded text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-4 mt-6">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Número</span>
            <input
              type="text"
              value={phone}
              onChange={handlePhoneChange}
              className="border rounded p-2 w-full"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Mensagem</span>
              <input
                type="text"
                value={message}
                onChange={handleMessageChange}
                className="border rounded p-2 w-full"
              />
            </div>
          </div>

          <button
            onClick={generateLink}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2"
          >
            {loading ? 'Gerando...' : 'Gerar link'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-100 text-red-800 rounded text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-4 mt-6">
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Link</span>
              <input
                type="text"
                value={link}
                readOnly
                className="border rounded p-2 w-full"
              />
            </div>
          </div>
          <div className="flex-1">
            <button
              onClick={copyLink}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {copied ? (
                <>
                  <Check className="mr-2" size={16} />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2" size={16} />
                  Copiar link
                </>
              )}
            </button>
            <button
              onClick={downloadLink}
              className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2"
            >
              <Download className="mr-2" size={16} />
              Baixar link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsappLink;