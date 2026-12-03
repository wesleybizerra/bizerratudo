import React, { useState } from 'react'

type CultureHistoryProblem = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const cultureHistoryProblems: CultureHistoryProblem[] = [
  {
    question: 'Qual foi o período da Semana de Arte Moderna?',
    options: ['1905-1906', '1910-1911', '1922', '1930-1931'],
    answer: 2,
    explanation: 'A Semana de Arte Moderna ocorreu em 1922, marcando o início do modernismo no Brasil.'
  },
  {
    question: 'Quem organizou a Semana de Arte Moderna?',
    options: ['Mario de Andrade', 'Anita Malfatti', 'Tarsila do Amaral', 'Oswald de Andrade'],
    answer: 0,
    explanation: 'Mario de Andrade foi o principal organizador da Semana de Arte Moderna de 1922.'
  },
  {
    question: 'Qual artista é conhecido por "Abaporu"?',
    options: ['Tarsila do Amaral', 'Anita Malfatti', 'Candida Höfer', 'Tarsila do Amaral'],
    answer: 3,
    explanation: 'Tarsila do Amaral pintou "Abaporu", que deu origem à Antropofagia.'
  },
  {
    question: 'O que é o modernismo brasileiro?',
    options: ['Movimento artístico e literário que surgiu no século XIX', 'Movimento político que derrubou o governo', 'Movimento religioso que promoveu a fé católica', 'Movimento de construção de cidades novas'],
    answer: 0,
    explanation: 'Modernismo brasileiro é um movimento artístico e literário que surgiu no século XIX, com foco na inovação e ruptura com o passado.'
  },
  {
    question: 'Qual artista é considerado o pai do modernismo brasileiro?',
    options: ['Tarsila do Amaral', 'Anita Malfatti', 'Mário de Andrade', 'Candida Höfer'],
    answer: 2,
    explanation: 'Mário de Andrade é considerado o principal articulador do Modernismo brasileiro, especialmente após a Semana de Arte Moderna de 1922.'
  }
]

const CultureHistoryComponent: React.FC = () => {
  const [currentProblem, setCurrentProblem] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = cultureHistoryProblems[currentProblem]
  const totalProblems = cultureHistoryProblems.length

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
            {cultureHistoryProblems.map((problem, index) => (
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
          História Cultural
        </label>
        <select
          value="culture-history"
          className="input w-full"
        >
          <option value="culture-history">História Cultural</option>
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

export default CultureHistoryComponent