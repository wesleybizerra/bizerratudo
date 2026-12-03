import React, { useState, useRef, useEffect } from 'react'
import { Search, X, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSearch } from '../hooks/useSearch'

export const SearchBar = () => {
  const { query, setQuery, results, clearResults } = useSearch()
  const [showResults, setShowResults] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleFocus = () => {
    setIsFocused(true)
    if (query.trim()) {
      setShowResults(true)
    }
  }

  const handleBlur = () => {
    setIsFocused(false)
    // Delay to allow click on results
    setTimeout(() => setShowResults(false), 200)
  }

  const handleInputChange = (value: string) => {
    setQuery(value)
    if (value.trim()) {
      setShowResults(true)
    } else {
      clearResults()
      setShowResults(false)
    }
  }

  return (
    <div className="relative w-full" ref={inputRef}>
      <label htmlFor="search" className="sr-only">Pesquisar ferramentas</label>
      <div className="relative">
        {/* Background glow on focus */}
        <div
          className="absolute inset-0 bg-transparent"
          aria-hidden="true"
        />

        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 transition-colors group-focus-within:text-primary-400"
            aria-hidden="true"
          />
          <input
            type="search"
            id="search"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => { setIsFocused(true); setShowResults(query.trim().length > 0); }}
            onBlur={() => { setIsFocused(false); setShowResults(false); }}
            placeholder="Buscar ferramentas"
            className="w-full pl-12 pr-4 py-2.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
            aria-label="Buscar ferramentas"
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  )
}