import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Education components - all 20 education tools
const EducationComponents: Record<string, () => Promise<{ default: React.ComponentType<object> }>> = {
  'math': () => import('../components/education/math'),
  'science': () => import('../components/education/science'),
  'history': () => import('../components/education/history'),
  'geography': () => import('../components/education/geography'),
  'literature': () => import('../components/education/literature'),
  'art': () => import('../components/education/art'),
  'music': () => import('../components/education/music'),
  'sports': () => import('../components/education/sports'),
  'technology': () => import('../components/education/technology'),
  'mathematics': () => import('../components/education/mathematics'),
  'physics': () => import('../components/education/physics'),
  'chemistry': () => import('../components/education/chemistry'),
  'biology': () => import('../components/education/biology'),
  'math-problems': () => import('../components/education/mathematics-problems'),
  'logic': () => import('../components/education/logic'),
}

export const EducationToolPage = () => {
  const { tool } = useParams<{ tool: string }>()
  const [Component, setComponent] = useState<React.ComponentType<object> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const importFn = EducationComponents[tool || '']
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
            <h2 className="text-2xl font-bold mb-4">Erro ao carregar ferramenta educacional</h2>
            <p>{error.message}</p>
          </div>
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