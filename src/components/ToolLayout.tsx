import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ChevronRight, Home, Settings, Sun, Moon, History, Star, Menu, X, ChevronDown, ArrowRight, Sparkles, Zap, Shield, Clock, Download, Eye, Copy, Check, ExternalLink, CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useFavorites } from '../hooks/useFavorites';
import { useHistory as useHistoryHook } from '../hooks/useHistory';
import { IconButton, PrimaryButton, GhostButton, DownloadButton, OutlineButton } from '../components/PremiumButtons';
import { CinematicBackground } from '../components/CinematicBackground';
import { Section } from './Section';

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  categoryColor?: string;
  badges?: { label: string; variant: 'popular' | 'new' | 'beta' | 'featured' }[];
  breadcrumbs?: { label: string; href?: string }[];
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  headerActions?: React.ReactNode;
  className?: string;
  backgroundIntensity?: 'low' | 'medium' | 'high';
}

const CATEGORIES = [
  { id: 'tools', label: 'Ferramentas', icon: '🔧', href: '/tools' },
  { id: 'calculators', label: 'Calculadoras', icon: '🧮', href: '/calculators' },
  { id: 'quizzes', label: 'Quizzes', icon: '❓', href: '/quizzes' },
  { id: 'education', label: 'Educação', icon: '🎓', href: '/education' },
];

// ============================================
// BREADCRUMB COMPONENT
// ============================================
interface BreadcrumbProps {
  items: { label: string; href?: string }[];
  className?: string;
}

export const Breadcrumb = ({ items, className = '' }: BreadcrumbProps) => (
  <nav className={`flex items-center gap-2 text-sm ${className}`} aria-label="Breadcrumb">
    <ol className="flex items-center gap-2">
      {items.map((item, index) => (
        <li key={item.label} className="flex items-center gap-2">
          {index > 0 && (
            <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" aria-hidden="true" />
          )}
          {item.href ? (
            <Link
              to={item.href}
              className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-1"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-white font-medium flex items-center gap-1" aria-current="page">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

// ============================================
// TOOL HEADER
// ============================================
interface ToolHeaderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  categoryColor?: string;
  actions?: React.ReactNode;
  badges?: { label: string; variant: 'popular' | 'new' | 'beta' | 'featured' }[];
  className?: string;
}

export const ToolHeader = ({
  title,
  description,
  icon,
  category,
  categoryColor = 'primary',
  actions,
  badges = [],
  className = '',
}: ToolHeaderProps) => {
  const categoryColors = {
    primary: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
    pdf: 'bg-red-500/20 text-red-400 border-red-500/30',
    images: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    video: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
    audio: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    documents: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    text: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    programming: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    generators: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    utilities: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
    calculators: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
    quiz: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    education: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  };

  return (
    <header className={`relative space-y-6 ${className}`}>
      {/* Badges */}
      {badges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, i) => {
            const badgeStyles = {
              popular: 'bg-gradient-to-r from-red-500 to-pink-500 text-white animate-pulse-subtle',
              new: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white',
              beta: 'bg-gradient-to-r from-violet-500 to-purple-500 text-white',
              featured: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
            };
            return (
              <span
                key={i}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${badgeStyles[badge.variant]}`}
              >
                {badge.label}
              </span>
            );
          })}
        </div>
      )}

      {/* Main Header Content */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex items-start gap-5 space-y-4 lg:space-y-0">
          {/* Icon */}
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 border border-primary-500/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <div className="text-4xl">{icon}</div>
            </div>
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-2xl bg-primary-500/20 opacity-0 animate-ping pointer-events-none" aria-hidden="true" />
          </div>

          {/* Title & Description */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${categoryColors[categoryColor as keyof typeof categoryColors] || categoryColors.primary}`}>
                {category}
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
              {title}
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Actions */}
        {actions && (
          <div className="flex items-center gap-3 flex-wrap lg:flex-nowrap">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
};

export const ToolLayout = ({
  title,
  description,
  icon,
  category,
  categoryColor,
  badges,
  breadcrumbs = [{ label: 'Ferramentas', href: '/tools' }, { label: category }],
  children,
  sidebar,
  headerActions,
  className = '',
  backgroundIntensity = 'medium',
}: ToolLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { history, addToHistory, clearHistory } = useHistoryHook();

  const [showFavorites, setShowFavorites] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Update history when location changes
  useEffect(() => {
    if (location.pathname !== '/') {
      const pageTitle = document.title.replace(' - Bizerra Tudo', '');
      addToHistory(pageTitle, location.pathname);
    }
  }, [location.pathname, addToHistory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tools?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchResults(false);
      setSearchFocused(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setShowSearchResults(value.length > 0);
  };

  const closeAllDropdowns = () => {
    setShowFavorites(false);
    setShowHistory(false);
    setShowSearchResults(false);
  };

  const isCurrentFavorite = isFavorite(location.pathname);

  return (
    <CinematicBackground intensity={backgroundIntensity} className="min-h-screen">
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50 shadow-sm transition-all duration-300">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16 lg:h-18 gap-4">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 flex-shrink-0" aria-label="Bizerra Tudo - Início">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <span className="text-lg font-bold text-white">BZ</span>
                </div>
                <span className="hidden sm:block font-bold text-xl text-white">Bizerra Tudo</span>
              </Link>

              {/* Search */}
              <div className="flex-1 max-w-xl lg:max-w-md hidden lg:block">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 transition-colors group-focus-within:text-primary-400" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    onFocus={() => { setSearchFocused(true); setShowSearchResults(searchQuery.length > 0); }}
                    onBlur={() => { setTimeout(() => { setSearchFocused(false); setShowSearchResults(false); }, 200); }}
                    placeholder="Buscar ferramentas, calculadoras, quizzes..."
                    className={`w-full pl-12 pr-4 py-2.5 bg-gray-800/50 border rounded-xl text-white placeholder-gray-500 transition-all duration-200 focus:outline-none ${
                      searchFocused
                        ? 'border-primary-500/50 ring-2 ring-primary-500/20 bg-gray-800/80'
                        : 'border-gray-700/50 hover:border-gray-600/50'
                    }`}
                    aria-label="Buscar ferramentas"
                    autoComplete="off"
                    aria-expanded={showSearchResults}
                    aria-controls="search-results"
                  />
                  {showSearchResults && searchQuery && (
                    <div
                      id="search-results"
                      className="absolute top-full left-0 right-0 mt-2 bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl overflow-hidden z-50 animate-fade-in max-h-80 overflow-y-auto"
                    >
                      <div className="px-4 py-2 border-b border-gray-700/50">
                        <p className="text-sm font-medium text-gray-400">Resultados para &ldquo;{searchQuery}&rdquo;</p>
                      </div>
                      <div className="py-2">
                        <Link
                          to={`/tools?search=${encodeURIComponent(searchQuery)}`}
                          className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors"
                          onClick={() => { setShowSearchResults(false); setSearchFocused(false); }}
                        >
                          Ver todas as ferramentas
                        </Link>
                        <Link
                          to={`/calculators?search=${encodeURIComponent(searchQuery)}`}
                          className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors"
                          onClick={() => { setShowSearchResults(false); setSearchFocused(false); }}
                        >
                          Ver todas as calculadoras
                        </Link>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              {/* Desktop Actions */}
              <div className="hidden lg:flex items-center gap-2">
                {/* Categories Dropdown */}
                <div className="relative group">
                  <GhostButton
                    leftIcon={<span className="text-lg">📚</span>}
                    rightIcon={<ChevronDown className="w-4 h-4" />}
                    className="group"
                  >
                    Categorias
                  </GhostButton>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 animate-fade-in py-2">
                    {CATEGORIES.map(cat => (
                      <Link
                        key={cat.id}
                        to={cat.href}
                        className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors flex items-center gap-2"
                      >
                        <span className="text-lg">{cat.icon}</span>
                        <span className="font-medium">{cat.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Theme Toggle */}
                <IconButton
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
                  variant="ghost"
                  size="md"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </IconButton>

                {/* Favorites */}
                <div className="relative group">
                  <GhostButton
                    onClick={() => setShowFavorites(!showFavorites)}
                    aria-label="Favoritos"
                    variant={showFavorites ? 'primary' : 'ghost'}
                    size="md"
                    className="group"
                  >
                    <Star className={showFavorites ? 'fill-current text-amber-400' : 'w-5 h-5'} />
                  </GhostButton>
                  {showFavorites && (
                    <div className="absolute right-0 top-full mt-2 w-72 bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl z-50 animate-fade-in py-2">
                      <div className="px-4 py-2 border-b border-gray-700/50 flex items-center justify-between">
                        <h4 className="font-semibold text-white">Favoritos</h4>
                        <button onClick={() => setShowFavorites(false)} className="text-gray-500 hover:text-white text-sm">Fechar</button>
                      </div>
                      <ul className="py-2">
                        {favorites.length === 0 ? (
                          <p className="px-4 py-8 text-center text-gray-500">Nenhum favorito ainda</p>
                        ) : (
                          favorites.map((fav) => (
                            <li key={fav.url}>
                              <Link
                                to={fav.url}
                                onClick={() => setShowFavorites(false)}
                                className={`block px-4 py-2 text-sm transition-colors flex items-center gap-2 ${
                                  fav.url === location.pathname
                                    ? 'bg-primary-500/20 text-primary-400'
                                    : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                                }`}
                              >
                                <Star className="fill-current text-amber-400 w-4 h-4 flex-shrink-0" />
                                <span className="truncate">{fav.title}</span>
                              </Link>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  )}
                </div>

                {/* History */}
                <div className="relative group">
                  <GhostButton
                    onClick={() => setShowHistory(!showHistory)}
                    aria-label="Histórico"
                    variant={showHistory ? 'primary' : 'ghost'}
                    size="md"
                    className="group"
                  >
                    <History className="w-5 h-5" />
                  </GhostButton>
                  {showHistory && (
                    <div className="absolute right-0 top-full mt-2 w-72 bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl z-50 animate-fade-in py-2 max-h-60">
                      <div className="px-4 py-2 border-b border-gray-700/50 flex items-center justify-between">
                        <h4 className="font-semibold text-white">Histórico Recente</h4>
                        {history.length > 0 && (
                          <button onClick={clearHistory} className="text-xs text-gray-500 hover:text-white">Limpar</button>
                        )}
                      </div>
                      <ul className="py-2 overflow-y-auto">
                        {history.length > 0 && history.slice().reverse().map((item, i) => (
                          <li key={i}>
                            <Link
                              to={item.url}
                              onClick={() => setShowHistory(false)}
                              className={`block px-4 py-2 text-sm transition-colors flex items-center gap-2 ${item.url === location.pathname ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'}`}
                            >
                              <History className="w-4 h-4 text-gray-500 flex-shrink-0" />
                              <span className="truncate">{item.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 rounded-xl hover:bg-gray-800/50 transition-colors"
                onClick={() => { setMobileMenuOpen(!mobileMenuOpen); closeAllDropdowns(); }}
                aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="lg:hidden border-t border-gray-800/50 py-4 animate-slide-down">
                <div className="space-y-3">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => { setTimeout(() => setSearchFocused(false), 200); }}
                      placeholder="Buscar ferramentas..."
                      className="w-full pl-12 pr-4 py-2.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
                      aria-label="Buscar ferramentas"
                      autoComplete="off"
                    />
                  </form>

                  {/* Categories */}
                  <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                      <Link
                        key={cat.id}
                        to={cat.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors"
                      >
                        <span className="text-2xl">{cat.icon}</span>
                        <span className="font-medium">{cat.label}</span>
                      </Link>
                    ))}
                  </div>

                  {/* Theme Toggle */}
                  <div className="border-t border-gray-800/50 pt-3">
                    <IconButton
                      onClick={toggleTheme}
                      aria-label={theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
                      variant="ghost"
                      size="md"
                      className="w-full justify-start"
                    >
                      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                      <span className="ml-2">{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>
                    </IconButton>
                  </div>

                  {/* Favorites */}
                  <div className="border-t border-gray-800/50 pt-3">
                    <IconButton
                      onClick={() => { setShowFavorites(!showFavorites); setMobileMenuOpen(false); }}
                      aria-label="Favoritos"
                      variant={showFavorites ? 'primary' : 'ghost'}
                      size="md"
                      className="w-full justify-start"
                    >
                      <Star className={showFavorites ? 'fill-current text-amber-400' : 'w-5 h-5'} />
                      <span className="ml-2">Favoritos ({favorites.length})</span>
                    </IconButton>
                  </div>

                  {/* History */}
                  <div className="border-t border-gray-800/50 pt-3">
                    <IconButton
                      onClick={() => { setShowHistory(!showHistory); setMobileMenuOpen(false); }}
                      aria-label="Histórico"
                      variant={showHistory ? 'primary' : 'ghost'}
                      size="md"
                      className="w-full justify-start"
                    >
                      <History className="w-5 h-5" />
                      <span className="ml-2">Histórico ({history.length})</span>
                    </IconButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 pt-16 lg:pt-20 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            {/* Breadcrumbs */}
            {breadcrumbs && breadcrumbs.length > 0 && (
              <Breadcrumb items={breadcrumbs} className="mb-8" />
            )}

            {/* Tool Header */}
            <ToolHeader
              title={title}
              description={description}
              icon={icon}
              category={category}
              categoryColor={categoryColor}
              badges={badges}
              actions={headerActions}
            />

            {/* Content Grid */}
            <div className="mt-8">
              {sidebar ? (
                <div className="grid lg:grid-cols-4 gap-8">
                  <aside className="lg:col-span-1">{sidebar}</aside>
                  <div className="lg:col-span-3">{children}</div>
                </div>
              ) : (
                <div>{children}</div>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800/50 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
              <p>© 2025 Bizerra Tudo. Todas as ferramentas processam localmente no seu navegador.</p>
              <div className="flex items-center gap-6">
                <a href="/privacidade" className="hover:text-primary-400 transition-colors">Privacidade</a>
                <a href="/termos" className="hover:text-primary-400 transition-colors">Termos</a>
                <a href="/sobre" className="hover:text-primary-400 transition-colors">Sobre</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </CinematicBackground>
  );
};

export default ToolLayout;