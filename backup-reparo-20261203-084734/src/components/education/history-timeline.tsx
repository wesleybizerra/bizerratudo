import React, { useState } from 'react'

type TimelineProblem = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const timelineProblems: TimelineProblem[] = [
  {
    question: 'Em que ordem cronológica ocorreram: Independência do Brasil, Proclamação da República, Abolição da Escravidão?',
    options: ['Independência (1822) → Abolição (1888) → República (1889)', 'Abolição (1888) → Independência (1822) → República (1889)', 'República (1889) → Independência (1822) → Abolição (1888)', 'Independência (1822) → República (1889) → Abolição (1888)'],
    answer: 0,
    explanation: 'Independência (7/9/1822) → Abolição (13/5/1888) → República (15/11/1889).'
  },
  {
    question: 'Qual evento marcou o fim da Era Vargas?',
    options: ['Suicídio de Getúlio Vargas (1954)', 'Golpe de 1964', 'Constituição de 1946', 'Eleição de JK'],
    answer: 0,
    explanation: 'Getúlio Vargas cometeu suicídio em 24/8/1954, encerrando seu segundo governo (Era Vargas).'
  },
  {
    question: 'O que aconteceu em 1500 no Brasil?',
    options: ['Chegada de Cabral', 'Independência', 'Proclamação da República', 'Abolição'],
    answer: 0,
    explanation: 'Pedro Álvares Cabral chegou ao Brasil em 22 de abril de 1500 (descobrimento oficial).'
  },
  {
    question: 'Qual a ordem dos governos: Império, República Velha, Era Vargas?',
    options: ['Império → República Velha → Era Vargas', 'República Velha → Império → Era Vargas', 'Era Vargas → Império → República Velha', 'Império → Era Vargas → República Velha'],
    answer: 0,
    explanation: 'Império (1822-1889) → República Velha (1889-1930) → Era Vargas (1930-1945/1951-1954).'
  },
  {
    question: 'Em que ano ocorreu a Constituição de 1988?',
    options: ['1985', '1988', '1989', '1990'],
    answer: 1,
    explanation: 'A Constituição Federal do Brasil foi promulgada em 5 de outubro de 1988.'
  }
]

const HistoryTimelineComponent: React.FC = () => {
  const [currentProblem, setCurrentProblem] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = timelineProblems[currentProblem]
  const totalProblems = timelineProblems.length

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
            {timelineProblems.map((problem, index) => (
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
          Linha do Tempo Histórica
        </label>
        <select
          value="history-timeline"
          className="input w-full"
        >
          <option value="history-timeline">Linha do Tempo Histórica</option>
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

export default HistoryTimelineComponent