import React, { useState } from 'react'

type FitnessProblem = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const fitnessProblems: FitnessProblem[] = [
  {
    question: 'Quantos dias por semana recomenda-se treino de força?',
    options: ['1 dia', '2-3 dias', '5-6 dias', 'Todos os dias'],
    answer: 1,
    explanation: 'Recomenda-se treino de força 2-3 vezes por semana, com descanso entre sessões.'
  },
  {
    question: 'O que é aquecimento antes do exercício?',
    options: ['Alongamento estático', 'Movimentos leves para preparar o corpo', 'Treino pesado', 'Descanso total'],
    answer: 1,
    explanation: 'Aquecimento: atividades leves (5-10 min) que aumentam temperatura e fluxo sanguíneo.'
  },
  {
    question: 'Qual a frequência cardíaca máxima estimada?',
    options: ['220 - idade', '200 - idade', '180 - idade', '150 + idade'],
    answer: 0,
    explanation: 'FC máx estimada = 220 - idade (em anos). Ex: 30 anos = 190 bpm.'
  },
  {
    question: 'O que é hipertrofia muscular?',
    options: ['Perda de massa muscular', 'Aumento do tamanho das fibras musculares', 'Lesão muscular', 'Alongamento excessivo'],
    answer: 1,
    explanation: 'Hipertrofia = aumento do volume das células musculares por treino de força progressivo.'
  },
  {
    question: 'Quantas repetições para força máxima?',
    options: ['15-20', '8-12', '1-6', '25-30'],
    answer: 2,
    explanation: 'Força máxima: 1-6 repetições com carga alta (85-100% 1RM). Hipertrofia: 8-12 rep.'
  }
]

const FitnessComponent: React.FC = () => {
  const [currentProblem, setCurrentProblem] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = fitnessProblems[currentProblem]
  const totalProblems = fitnessProblems.length

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(index)

    if (index === current.answer) {
      setScore(score + 1)
    }

    setTimeout(() => {
      setFinished(true)
    }, 1500)
  }

  const nextProblem = () => {
    if (currentProblem < totalProblems - 1) {
      setCurrentProblem(currentProblem + 1)
      setSelectedAnswer(null)
      setFinished(false)
    }
  }

  const restart = () => {
    setCurrentProblem(0)
    setSelectedAnswer(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Quiz Finalizado!</h2>
        <p className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-4">
          {score} / {totalProblems}
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Você acertou {Math.round((score / totalProblems) * 100)}% das perguntas.
        </p>
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Questões:</h3>
          <ol className="list-decimal list-inside space-y-2">
            {fitnessProblems.map((problem, index) => (
              <li key={index}>
                {problem.question} - {problem.explanation}
              </li>
            ))}
          </ol>
        </div>
        <button
          onClick={restart}
          className="btn btn-primary mt-4"
        >
          Jogar Novamente
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Fitness e Treino
        </label>
        <select
          value="fitness"
          className="input w-full"
        >
          <option value="fitness">Fitness e Treino</option>
        </select>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          {current.question}
        </h2>

        <div className="space-y-2">
          {current.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                selectedAnswer !== null
                  ? index === current.answer
                    ? 'bg-green-100 border-green-500 text-green-800 dark:bg-green-900/30 dark:border-green-500 dark:text-green-200'
                    : index === selectedAnswer
                    ? 'bg-red-100 border-red-500 text-red-800 dark:bg-red-900/30 dark:border-red-500 dark:text-red-200'
                    : 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700'
                  : 'bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {selectedAnswer !== null && (
          <div className="mt-4">
            <div className={`p-3 rounded ${selectedAnswer === current.answer ? 'bg-green-100' : 'bg-red-100'}`}>
              {selectedAnswer === current.answer ? 'Correto!' : 'Errado'}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              {current.explanation}
            </p>
          </div>
        )}

        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Questão {currentProblem + 1} de {totalProblems}</span>
            <span>Pontuação: {score}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentProblem + 1) / totalProblems) * 100}%` }}
            />
          </div>
        </div>

        {finished ? (
          <button
            onClick={nextProblem}
            className="btn btn-primary w-full"
          >
            Próxima Questão
          </button>
        ) : (
          <button
            onClick={restart}
            className="btn btn-outline w-full"
          >
            Reiniciar
          </button>
        )}
      </div>
    </div>
  )
}

export default FitnessComponent