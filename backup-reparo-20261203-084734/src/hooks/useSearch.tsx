import { useState, useEffect } from 'react'
import { ALL_TOOLS, CALCULATORS, QUIZZES, EDUCATION_TOOLS } from '../tools/registry'

export type Tool = {
  id: string
  title: string
  category: string
  icon: string
  url: string
}

type SearchResult = {
  id: string
  title: string
  category: string
  icon: string
  url: string
}

export const useSearch = (categoryFilter?: string) => {
  const [query, setQuery] = useState<string>('')
  const [results, setResults] = useState<SearchResult[]>([])

  const allTools: Tool[] = [
    ...ALL_TOOLS,
    ...CALCULATORS,
    ...QUIZZES,
    ...EDUCATION_TOOLS
  ]

  const tools = categoryFilter
    ? allTools.filter(t => t.category === categoryFilter)
    : allTools

  useEffect(() => {
    setResults(tools)
  }, [tools])

  const filterTools = () => {
    if (!query.trim()) {
      setResults(tools)
      return
    }

    const filtered = tools.filter(tool =>
      tool.title.toLowerCase().includes(query.toLowerCase()) ||
      tool.category.toLowerCase().includes(query.toLowerCase())
    )

    setResults(filtered)
  }

  const clearResults = () => {
    setResults([])
  }

  return {
    query,
    setQuery,
    results,
    clearResults,
    filterTools
  }
}