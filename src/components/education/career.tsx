import React, { useState } from 'react'

type CareerProblem = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const careerProblems: CareerProblem[] = [
  {
    question: 'O que é networking profissional?',
    options: ['Trabalhar em rede social', 'Construir relacionamentos profissionais', 'Fazer currículo', 'Procurar emprego online'],
    answer: 1,
    explanation: 'Networking = criar e manter contatos profissionais para oportunidades e troca de conhecimento.'
  },
  {
    question: 'Qual a melhor forma de se preparar para entrevista?',
    options: ['Chegar atrasado', 'Pesquisar a empresa e praticar respostas', 'Não levar currículo', 'Usar roupa informal'],
    answer: 1,
    explanation: 'Pesquisar a empresa, conhecer a vaga, praticar respostas e vestir-se adequadamente.'
  },
  {
    question: 'O que significa "soft skills"?',
    options: ['Habilidades técnicas', 'Habilidades comportamentais/interpessoais', 'Habilidades de programação', 'Habilidades manuais'],
    answer: 1,
    explanation: 'Soft skills = competências socioemocionais: comunicação, trabalho em equipe, liderança, adaptabilidade.'
  },
  {
    question: 'Como deve ser um bom currículo?',
    options: ['Muito longo (5+ páginas)', 'Claro, conciso (1-2 páginas), sem erros', 'Apenas com foto', 'Sem informações de contato'],
    answer: 1,
    explanation: 'Currículo ideal: 1-2 páginas, objetivo claro, experiências recentes, sem erros, dados de contato.'
  },
  {
    question: 'O que é feedback construtivo?',
    options: ['Apenas críticas negativas', 'Elogios exagerados', 'Crítica específica + sugestão de melhoria', 'Ignorar problemas'],
    answer: 2,
    explanation: 'Feedback construtivo = aponta o que melhorar de forma específica + orienta como fazer melhor.'
  }
]

const CareerComponent: React.FC = () => {
  const [currentProblem, setCurrentProblem] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = careerProblems[currentProblem]
  const totalProblems = careerProblems.length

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
            {careerProblems.map((problem, index) => (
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
          Carreira e Profissionalismo
        </label>
        <select
          value="career"
          className="input w-full"
        >
          <option value="career">Carreira e Profissionalismo</option>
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

export default CareerComponent