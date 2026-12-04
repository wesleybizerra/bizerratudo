import React, { useState } from 'react'
import { Copy, X, Check, Download } from 'lucide-react'

const firstNames = ['Ana', 'Carlos', 'Maria', 'João', 'Pedro', 'Luiza', 'Rafael', 'Isabela', 'Thiago', 'Camila']
const lastNames = ['Silva', 'Santos', 'Oliveira', 'Ferreira', 'Pereira', 'Ramos', 'Almeida', 'Mendes', 'Lima', 'Costa']

export const RandomNameGenerator = () => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [fullName, setFullName] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    const randomFirst = firstNames[Math.floor(Math.random() * firstNames.length)]
    const randomLast = lastNames[Math.floor(Math.random() * lastNames.length)]
    setFirstName(randomFirst)
    setLastName(randomLast)
    setFullName(`${randomFirst} ${randomLast}`)
  }

  const copyResult = () => {
    if (!fullName) return
    navigator.clipboard.writeText(fullName)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Gerador de Nomes Aleatórios</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Gere nomes aleatórios combinando primeiro e último nome para testes, protótipos e mais.
        </p>

        <div className="space-y-4">
          <label className="block text-sm font-medium mb-2">Nome</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Nome"
                className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              />
            </div>
            <button
              onClick={generate}
              className="btn-primary text-sm px-4 py-2 rounded-md hover:bg-primary-600"
            >
              Gerar
            </button>
          </div>

          <div className="flex mt-4">
            <div className="flex-1">
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Sobrenome"
                className="input text-sm border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500"
              />
            </div>
            <button
              onClick={generate}
              className="btn-primary text-sm px-4 py-2 rounded-md hover:bg-primary-600"
            >
              Gerar
            </button>
          </div>
        </div>

        <div className="flex mt-4">
          <div className="flex-1">
            <input
              type="text"
              value={fullName}
              readOnly
              placeholder="Nome completo"
              className="input text-sm bg-gray-50 dark:bg-gray-700 rounded-md w-full"
            />
          </div>
          <button
            onClick={copyResult}
            className="btn-primary ml-2 text-sm px-4 py-2 rounded-md hover:bg-primary-600"
            disabled={!fullName}
          >
            {copied ? (
              <>
                <Check className="mr-2" size={16} />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="mr-2" size={16} />
                Copiar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
export default RandomNameGenerator
