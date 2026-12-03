import React from 'react'
import { useState } from 'react'

export const SignatureGenerator = () => {
  const [text, setText] = useState('')
  const [signature, setSignature] = useState('')
  const [style, setStyle] = useState('')

  const generateSignature = () => {
    if (!text) {
      setSignature('')
      return
    }

    // Simple signature generation - in a real app, this would be more sophisticated
    setSignature(text.toUpperCase() + ' ' + new Date().toLocaleDateString())
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Gerador de Assinaturas</h3>
      <div className="space-y-4">
        <div className="flex">
          <div className="w-2/3">
            <label className="block text-sm font-medium mb-1">Texto da Assinatura</label>
            <input
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setSignature('')
              }}
              className="input font-mono text-base w-full"
              placeholder="Digite o texto para a assinatura..."
            />
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium mb-1">Estilo:</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="input w-full"
            >
              <option value="normal">Normal</option>
              <option value="handwritten">Handwritten</option>
              <option value="digital">Digital</option>
            </select>
          </div>
        </div>
        <button
          onClick={generateSignature}
          className="btn-primary w-full"
        >
          Gerar Assinatura
        </button>
        <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-900 rounded">
          <div className="flex items-center justify-between">
            <span className="text-sm">Assinatura:</span>
            <span className="font-mono">{signature || 'Nenhuma assinatura gerada'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignatureGenerator