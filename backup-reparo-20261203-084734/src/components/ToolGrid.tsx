import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ToolCard } from './PremiumCards'
import { useSearch } from '../hooks/useSearch'
import { ALL_TOOLS, CALCULATORS, QUIZZES, EDUCATION_TOOLS, TOOL_CATEGORIES } from '../tools/registry'

// Category configuration for visual identity
const CATEGORY_CONFIG: Record<string, {
  label: string
  icon: React.ReactNode
  color: string
  gradient: string
  accentColor: 'primary' | 'pdf' | 'images' | 'video' | 'audio' | 'documents' | 'text' | 'programming' | 'generators' | 'utilities' | 'calculators' | 'quiz' | 'education'
}> = {
  PDF: {
    label: 'Ferramentas PDF',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    color: 'red',
    gradient: 'from-red-500 to-pink-500',
    accentColor: 'pdf',
  },
  IMAGENS: {
    label: 'Ferramentas de Imagem',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
    accentColor: 'images',
  },
  TEXTOS: {
    label: 'Ferramentas de Texto',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 01-2-2V7a2 2 0 012-2h3a1 1 0 001-1V4z" />
      </svg>
    ),
    color: 'cyan',
    gradient: 'from-cyan-500 to-blue-500',
    accentColor: 'text',
  },
  PROGRAMAÇÃO: {
    label: 'Ferramentas de Programação',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    color: 'orange',
    gradient: 'from-orange-500 to-amber-500',
    accentColor: 'programming',
  },
  GERADORES: {
    label: 'Geradores',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'pink',
    gradient: 'from-pink-500 to-rose-500',
    accentColor: 'generators',
  },
  UTILIDADES: {
    label: 'Utilidades',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'slate',
    gradient: 'from-slate-500 to-gray-500',
    accentColor: 'utilities',
  },
  CALCULADORA: {
    label: 'Calculadoras',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    color: 'indigo',
    gradient: 'from-indigo-500 to-blue-500',
    accentColor: 'calculators',
  },
  QUIZ: {
    label: 'Quizzes e Desafios',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.5-3.146 2.5-1.95 0-3.1-1.176-3.1-2.5 0-1.18.727-2 1.474-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      </svg>
    ),
    color: 'yellow',
    gradient: 'from-yellow-500 to-amber-500',
    accentColor: 'quiz',
  },
  EDUCACIONAL: {
    label: 'Ferramentas Educacionais',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'teal',
    gradient: 'from-teal-500 to-cyan-500',
    accentColor: 'education',
  },
}

// Get all tools grouped by category
const getToolsByCategory = () => {
  const allTools = [
    ...ALL_TOOLS,
    ...CALCULATORS,
    ...QUIZZES,
    ...EDUCATION_TOOLS,
  ]

  const grouped: Record<string, typeof allTools> = {}

  allTools.forEach(tool => {
    if (!grouped[tool.category]) {
      grouped[tool.category] = []
    }
    grouped[tool.category].push(tool)
  })

  return grouped
}

interface ToolGridProps {
  categoryFilter?: string
}

export const ToolGrid = ({ categoryFilter }: ToolGridProps) => {
  const { results, query } = useSearch(categoryFilter)

  // Group tools by category
  const toolsByCategory = useMemo(() => {
    const grouped: Record<string, typeof results> = {}
    results.forEach(tool => {
      if (!grouped[tool.category]) {
        grouped[tool.category] = []
      }
      grouped[tool.category].push(tool)
    })
    return grouped
  }, [results])

  const categories = Object.keys(toolsByCategory).sort()

  // If searching, show flat list instead of categories
  if (query.trim()) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span>{results.length} resultado{results.length !== 1 ? 's' : ''} para &ldquo;{query}&rdquo;</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {results.map((tool, index) => (
            <ToolCard
              key={tool.id}
              title={tool.title}
              description={`${tool.category} • Clique para acessar`}
              icon={<span className="text-3xl" aria-hidden="true">{tool.icon}</span>}
              category={tool.category}
              categoryColor={CATEGORY_CONFIG[tool.category]?.accentColor || 'primary'}
              href={tool.url}
              variant="interactive"
              hoverEffect="lift"
              size="md"
              className={`animate-slide-up [animation-delay:${index * 30}ms]`}
            />
          ))}
        </div>
        {results.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-gray-600 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg text-gray-500 dark:text-gray-400">Nenhuma ferramenta encontrada</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Tente outra palavra-chave</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-16 animate-fade-in">
      {categories.map((categoryKey, catIndex) => {
        const config = CATEGORY_CONFIG[categoryKey] || {
          label: TOOL_CATEGORIES[categoryKey as keyof typeof TOOL_CATEGORIES] || categoryKey,
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          ),
          color: 'primary',
          gradient: 'from-primary-500 to-violet-500',
          accentColor: 'primary' as const,
        }

        const tools = toolsByCategory[categoryKey]

        return (
          <section key={categoryKey} className="animate-slide-up" style={{ animationDelay: `${catIndex * 100}ms` }}>
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white shadow-lg shadow-${config.color}-500/25 flex-shrink-0`}>
                {config.icon}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white">{config.label}</h2>
                <div className={`h-1 w-24 bg-gradient-to-r ${config.gradient} rounded-full mt-2`} aria-hidden="true" />
              </div>
              <span className="px-4 py-1.5 rounded-full text-sm font-medium text-gray-400 bg-gray-800/50 border border-gray-700/50">
                {tools.length} ferramenta{tools.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Tools Grid - Responsive CSS Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {tools.map((tool, index) => (
                <ToolCard
                  key={tool.id}
                  title={tool.title}
                  description={`${tool.category} • Clique para acessar`}
                  icon={<span className="text-3xl" aria-hidden="true">{tool.icon}</span>}
                  category={tool.category}
                  categoryColor={config.accentColor}
                  href={tool.url}
                  variant="interactive"
                  hoverEffect="lift"
                  size="md"
                  className={`animate-slide-up [animation-delay:${index * 30}ms]`}
                />
              ))}
            </div>
          </section>
        )
      })}

      {categories.length === 0 && (
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto text-gray-600 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-lg text-gray-500 dark:text-gray-400">Nenhuma ferramenta disponível</p>
        </div>
      )}
    </div>
  )
}

export default ToolGrid