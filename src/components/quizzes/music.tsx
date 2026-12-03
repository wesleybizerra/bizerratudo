import React, { useState } from 'react'

type QuizProblem = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const musicQuiz: QuizProblem[] = [
  {
    question: 'Quantas notas musicais existem na escala diatônica?',
    options: ['5', '7', '8', '12'],
    answer: 1,
    explanation: 'A escala diatônica tem 7 notas: Dó, Ré, Mi, Fá, Sol, Lá, Si.'
  },
  {
    question: 'Qual instrumento é de cordas?',
    options: ['Flauta', 'Trompete', 'Violino', 'Bateria'],
    answer: 2,
    explanation: 'O violino é um instrumento de cordas friccionadas (arco).'
  },
  {
    question: 'Quem compôs a "Sinfonia nº 5"?',
    options: ['Mozart', 'Beethoven', 'Bach', 'Chopin'],
    answer: 1,
    explanation: 'Ludwig van Beethoven compôs a famosa Sinfonia nº 5 em Dó menor, Op. 67.'
  },
  {
    question: 'O que é um acorde?',
    options: ['Uma nota só', 'Três ou mais notas simultâneas', 'O ritmo da música', 'A velocidade da música'],
    answer: 1,
    explanation: 'Um acorde é a combinação de três ou mais notas tocadas simultaneamente.'
  },
  {
    question: 'Qual ritmo é originário do Brasil?',
    options: ['Tango', 'Salsa', 'Samba', 'Reggae'],
    answer: 2,
    explanation: 'O Samba é um gênero musical e ritmo de origem afro-brasileira, símbolo do Brasil.'
  }
]

const MusicQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)

  const question = musicQuiz[currentQuestion]
  const totalQuestions = musicQuiz.length

  const handleAnswer = (index: number) => {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)
    if (index === question.answer) {
      setScore(score + 1)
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
        <h2 className="text-2xl font-bold mb-4">Quiz de Música Finalizado!</h2>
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
                selectedAnswer !== null
                  ? index === question.answer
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
      </div>

      {answered && (
        <div className="mt-4">
          <div className={`p-3 rounded ${selectedAnswer === question.answer ? 'bg-green-100' : 'bg-red-100'}`}>
            {selectedAnswer === question.answer ? 'Correto!' : 'Errado'}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  )
}

export default MusicQuiz