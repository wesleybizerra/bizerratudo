import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Education components - all 20 education tools
const EducationComponents: Record<string, React.LazyExoticComponent<React.ComponentType<object>>> = {
  'math': lazy(() => import('../components/education/math')),
  'science': lazy(() => import('../components/education/science')),
  'history': lazy(() => import('../components/education/history')),
  'geography': lazy(() => import('../components/education/geography')),
  'literature': lazy(() => import('../components/education/literature')),
  'art': lazy(() => import('../components/education/art')),
  'music': lazy(() => import('../components/education/music')),
  'sports': lazy(() => import('../components/education/sports')),
  'technology': lazy(() => import('../components/education/technology')),
  'mathematics': lazy(() => import('../components/education/mathematics')),
  'physics': lazy(() => import('../components/education/physics')),
  'chemistry': lazy(() => import('../components/education/chemistry')),
  'biology': lazy(() => import('../components/education/biology')),
  'math-problems': lazy(() => import('../components/education/mathematics-problems')),
  'logic': lazy(() => import('../components/education/logic')),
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