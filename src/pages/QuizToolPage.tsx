import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Quiz components - all quizzes
const QuizComponents: Record<string, React.LazyExoticComponent<React.ComponentType<object>>> = {
  'math': lazy(() => import('../components/quizzes/math').then(m => ({ default: m.default }))),
  'science': lazy(() => import('../components/quizzes/science').then(m => ({ default: m.default }))),
  'history': lazy(() => import('../components/quizzes/history').then(m => ({ default: m.default }))),
  'geography': lazy(() => import('../components/quizzes/geography').then(m => ({ default: m.default }))),
  'literature': lazy(() => import('../components/quizzes/literature').then(m => ({ default: m.default }))),
  'art': lazy(() => import('../components/quizzes/art').then(m => ({ default: m.default }))),
  'music': lazy(() => import('../components/quizzes/music').then(m => ({ default: m.default }))),
  'sports': lazy(() => import('../components/quizzes/sports').then(m => ({ default: m.default }))),
  'technology': lazy(() => import('../components/quizzes/technology').then(m => ({ default: m.default }))),
  'pop-culture': lazy(() => import('../components/quizzes/pop-culture').then(m => ({ default: m.default }))),
  'general': lazy(() => import('../components/quizzes/general').then(m => ({ default: m.default }))),
  'brazilian': lazy(() => import('../components/quizzes/brazilian').then(m => ({ default: m.default }))),
  'international': lazy(() => import('../components/quizzes/international').then(m => ({ default: m.default }))),
  'math-problems': lazy(() => import('../components/education/mathematics-problems').then(m => ({ default: m.default }))),
  'logic': lazy(() => import('../components/education/logic').then(m => ({ default: m.default }))),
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