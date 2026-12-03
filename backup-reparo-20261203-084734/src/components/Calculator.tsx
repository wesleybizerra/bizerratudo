import React from 'react'

type CalculatorProps = {
  title: string
  id: string
}

const Calculator: React.FC<CalculatorProps> = ({ title, id }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 transition-shadow duration-300 hover:shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
        <button
          className="btn btn-primary"
          onClick={() => window.location.href = `/tools/${id}`}
        >
          Abrir
        </button>
      </div>
      <div className="text-center text-gray-500 dark:text-gray-400">
        <p>Calculadora interativa para {title.toLowerCase()}</p>
      </div>
    </div>
  )
}

export default Calculator