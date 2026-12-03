import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Education components - all 20 education tools
const EducationComponents: Record<string, React.LazyExoticComponent<React.ComponentType<object>>> = {
  'math': lazy(() => import('../components/education/math').then(m => ({ default: m.default }))),
  'science': lazy(() => import('../components/education/science').then(m => ({ default: m.default }))),
  'history': lazy(() => import('../components/education/history').then(m => ({ default: m.default }))),
  'geography': lazy(() => import('../components/education/geography').then(m => ({ default: m.default }))),
  'literature': lazy(() => import('../components/education/literature').then(m => ({ default: m.default }))),
  'art': lazy(() => import('../components/education/art').then(m => ({ default: m.default }))),
  'music': lazy(() => import('../components/education/music').then(m => ({ default: m.default }))),
  'sports': lazy(() => import('../components/education/sports').then(m => ({ default: m.default }))),
  'technology': lazy(() => import('../components/education/technology').then(m => ({ default: m.default }))),
  'mathematics': lazy(() => import('../components/education/mathematics').then(m => ({ default: m.default }))),
  'physics': lazy(() => import('../components/education/physics').then(m => ({ default: m.default }))),
  'chemistry': lazy(() => import('../components/education/chemistry').then(m => ({ default: m.default }))),
  'biology': lazy(() => import('../components/education/biology').then(m => ({ default: m.default }))),
  'math-problems': lazy(() => import('../components/education/mathematics-problems').then(m => ({ default: m.default }))),
  'logic': lazy(() => import('../components/education/logic').then(m => ({ default: m.default }))),
}

export const EducationToolPage = () => {
  const { tool } = useParams<{ tool: string }>()

  const Component = EducationComponents[tool || '']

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
              Ferramenta educacional não encontrada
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

export default EducationToolPage