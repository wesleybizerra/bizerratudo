import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Quiz components - all quizzes
const QuizComponents: Record<string, React.LazyExoticComponent<React.ComponentType<object>>> = {
  'math': lazy(() => import('../components/quizzes/math')),
  'science': lazy(() => import('../components/quizzes/science')),
  'history': lazy(() => import('../components/quizzes/history')),
  'geography': lazy(() => import('../components/quizzes/geography')),
  'literature': lazy(() => import('../components/quizzes/literature')),
  'art': lazy(() => import('../components/quizzes/art')),
  'music': lazy(() => import('../components/quizzes/music')),
  'sports': lazy(() => import('../components/quizzes/sports')),
  'technology': lazy(() => import('../components/quizzes/technology')),
  'pop-culture': lazy(() => import('../components/quizzes/pop-culture')),
  'general': lazy(() => import('../components/quizzes/general')),
  'brazilian': lazy(() => import('../components/quizzes/brazilian')),
  'international': lazy(() => import('../components/quizzes/international')),
  'math-problems': lazy(() => import('../components/education/mathematics-problems')),
  'logic': lazy(() => import('../components/education/logic')),
}

export const QuizToolPage = () => {
  const { tool } = useParams<{ tool: string }>()

  const Component = QuizComponents[tool || '']

  return (
    <CinematicBackground intensity="medium">
      <div className="min-h-screen bg-transparent">
        {Component ? (
          <Suspense fallback={<div className="p-8 text-center">Carregando...</div>}>
            <Component />
          </Suspense>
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