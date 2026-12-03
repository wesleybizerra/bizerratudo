import React from 'react'
import { Link } from 'react-router-dom'
import { SearchBar } from '../components/SearchBar'
import { ToolGrid } from '../components/ToolGrid'
import { CinematicBackground } from '../components/CinematicBackground'

export const ToolsPage = () => {
  return (
    <CinematicBackground intensity="medium">
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        {/* Page Header */}
        <div className="max-w-7xl mx-auto mb-10 md:mb-14 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-4 tracking-tight">
            200+ Ferramentas
          </h1>
          <p className="text-lg md:text-xl text-gray-400 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ferramentas profissionais para PDF, imagens, textos, programação, cálculos, quizzes e educação.
            Tudo em um só lugar, gratuito e sem cadastro.
          </p>
        </div>

        {/* Search Bar - Centered and Enhanced */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-12 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <SearchBar />
        </div>

        {/* Tools Grid */}
        <div className="max-w-7xl mx-auto">
          <ToolGrid />
        </div>
      </div>
    </CinematicBackground>
  )
}