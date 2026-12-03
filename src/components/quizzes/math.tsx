import React, { useState } from 'react'

type QuizProblem = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const mathQuiz: QuizProblem[] = [
  {
    question: 'Quanto é 12 × 8?',
    options: ['86', '96', '106', '98'],
    answer: 1,
    explanation: '12 × 8 = 96'
  },
  {
    question: 'Qual a raiz quadrada de 144?',
    options: ['10', '11', '12', '13'],
    answer: 2,
    explanation: '√144 = 12, pois 12 × 12 = 144'
  },
  {
    question: 'Se x + 15 = 37, qual o valor de x?',
    options: ['20', '22', '24', '18'],
    answer: 1,
    explanation: 'x = 37 - 15 = 22'
  },
  {
    question: 'Qual o resultado de 25% de 200?',
    options: ['40', '50', '60', '45'],
    answer: 1,
    explanation: '25% de 200 = 0,25 × 200 = 50'
  },
  {
    question: 'Qual a área de um retângulo 15m × 8m?',
    options: ['110 m²', '120 m²', '130 m²', '100 m²'],
    answer: 1,
    explanation: 'Área = base × altura = 15 × 8 = 120 m²'
  },
  {
    question: 'Quanto é 7² + 5²?',
    options: ['74', '64', '54', '44'],
    answer: 0,
    explanation: '7² + 5² = 49 + 25 = 74'
  },
  {
    question: 'Qual o valor de 100 - 37?',
    options: ['63', '73', '53', '83'],
    answer: 0,
    explanation: '100 - 37 = 63'
  },
  {
    question: 'Se dividirmos 144 por 12, qual o resultado?',
    options: ['10', '11', '12', '13'],
    answer: 2,
    explanation: '144 ÷ 12 = 12'
  },
  {
    question: 'Qual o próximo número na sequência: 2, 4, 8, 16, ?',
    options: ['24', '32', '30', '28'],
    answer: 1,
    explanation: 'A sequência dobra cada vez: 2, 4, 8, 16, 32'
  },
  {
    question: 'Qual o valor de 3³?',
    options: ['9', '27', '18', '21'],
    answer: 1,
    explanation: '3³ = 3 × 3 × 3 = 27'
  }
]

const MathQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)

  const question = mathQuiz[currentQuestion]
  const totalQuestions = mathQuiz.length

  const handleAnswer = (index: number) => {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)
    if (index === question.answer) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setAnswered(false)
      setSelectedAnswer(null)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Quiz de Matemática Finalizado!</h2>
        <p className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-4">
          {score} / {totalQuestions}
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Você acertou {Math.round((score / totalQuestions) * 100)}% das perguntas.
        </p>
        <button onClick={restart} className="btn btn-primary">
          Jogar Novamente
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Pergunta {currentQuestion + 1} de {totalQuestions}</span>
          <span>Pontuação: {score}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {question.question}
        </h3>
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                answered
                  ? index === question.answer
                    ? 'bg-green-100 border-green-500 text-green-800 dark:bg-green-900/30 dark:border-green-500 dark:text-green-200'
                    : index === selectedAnswer
                    ? 'bg-red-100 border-red-500 text-red-800 dark:bg-red-900/30 dark:border-red-500 dark:text-red-200'
                    : 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300'
                  : 'bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {answered && (
        <button
          onClick={nextQuestion}
          className="btn btn-primary w-full"
        >
          {currentQuestion < totalQuestions - 1 ? 'Próxima Pergunta' : 'Ver Resultado'}
        </button>
      )}
    </div>
  )
}

export default MathQuiz