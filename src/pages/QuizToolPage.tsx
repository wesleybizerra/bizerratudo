import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Quiz components - all quizzes
const QuizComponents: Record<string, () => Promise<{ default: React.ComponentType<object> }>> = {
  'math': () => import('../components/quizzes/math'),
  'science': () => import('../components/quizzes/science'),
  'history': () => import('../components/quizzes/history'),
  'geography': () => import('../components/quizzes/geography'),
  'literature': () => import('../components/quizzes/literature'),
  'art': () => import('../components/quizzes/art'),
  'music': () => import('../components/quizzes/music'),
  'sports': () => import('../components/quizzes/sports'),
  'technology': () => import('../components/quizzes/technology'),
  'pop-culture': () => import('../components/quizzes/pop-culture'),
  'general': () => import('../components/quizzes/general'),
  'brazilian': () => import('../components/quizzes/brazilian'),
  'international': () => import('../components/quizzes/international'),
}

export const QuizToolPage = () => {
  const { tool } = useParams<{ tool: string }>()
  const [Component, setComponent] = useState<React.ComponentType<object> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const importFn = QuizComponents[tool || '']
    if (!importFn) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)
    setComponent(null)

    let mounted = true

    importFn()
      .then((module) => {
        if (mounted) {
          setComponent(() => module.default)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err)
          setLoading(false)
        }
      })

    return () => {
      mounted = false
    }
  }, [tool])

  return (
    <CinematicBackground intensity="medium">
      <div className="min-h-screen bg-transparent">
        {Component ? (
          <Component />
        ) : loading ? (
          <div className="p-8 text-center">Carregando...</div>
        ) : error ? (
          <div className="max-w-4xl mx-auto p-6 text-center text-red-500">
            <h2 className="text-2xl font-bold mb-4">Erro ao carregar quiz</h2>
            <p>{error.message}</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Ferramenta de quiz não encontrada
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              A ferramenta "{tool}" não existe ou não foi implementada ainda.
            </p>
          </div>
        )}
      </div>
    </CinematicBackground>
  )
}

export default QuizToolPage