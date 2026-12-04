import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Settings, Sun, Moon, History, Star, Menu, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useFavorites } from '../hooks/useFavorites';
import { useHistory as useHistoryHook } from '../hooks/useHistory';
import { IconButton, PrimaryButton, GhostButton } from '../components/PremiumButtons';

const CATEGORIES = [
  { id: 'tools', label: 'Ferramentas', icon: '🔧', href: '/tools' },
  { id: 'calculators', label: 'Calculadoras', icon: '🧮', href: '/calculators' },
  { id: 'quizzes', label: 'Quizzes', icon: '❓', href: '/quizzes' },
  { id: 'education', label: 'Educação', icon: '🎓', href: '/education' },
];

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { history, addToHistory, clearHistory } = useHistoryHook();
  const location = useLocation();
  const navigate = useNavigate();

  const [showFavorites, setShowFavorites] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);

  // Update history when location changes
  useEffect(() => {
    if (location.pathname !== '/') {
      // Get page title from document
      const title = document.title.replace(' - Bizerra Tudo', '');
      addToHistory(title, location.pathname);
    }
  }, [location.pathname, addToHistory]);

  // Close categories dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setShowCategories(false);
      }
    };

    // Use 'click' instead of 'mousedown' to allow Link onClick to fire first
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results or filter current view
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
    setShowCategories(false);
  };

  return (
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
                      onClick={(e) => { e.stopPropagation(); setShowSearchResults(false); setSearchFocused(false); }}
                    >
                      Ver todas as ferramentas
                    </Link>
                    <Link
                      to={`/calculators?search=${encodeURIComponent(searchQuery)}`}
                      className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors"
                      onClick={(e) => { e.stopPropagation(); setShowSearchResults(false); setSearchFocused(false); }}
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
            <div className="relative" ref={categoriesRef}>
              <GhostButton
                leftIcon={<span className="text-lg">📚</span>}
                rightIcon={<ChevronDown className={`w-4 h-4 transition-transform ${showCategories ? 'rotate-180' : ''}`} />}
                onClick={() => setShowCategories(!showCategories)}
                className="group"
              >
                Categorias
              </GhostButton>
              {showCategories && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl z-50 animate-fade-in py-2">
                  {CATEGORIES.map(cat => (
                    <Link
                      key={cat.id}
                      to={cat.href}
                      onClick={(e) => { e.stopPropagation(); setShowCategories(false); }}
                      className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <span className="text-lg">{cat.icon}</span>
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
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
                    <button onClick={(e) => { e.stopPropagation(); setShowFavorites(false); }} className="text-gray-500 hover:text-white text-sm">Fechar</button>
                  </div>
                  {favorites.length === 0 ? (
                    <p className="px-4 py-8 text-center text-gray-500">Nenhum favorito ainda</p>
                  ) : (
                    <ul className="py-2">
                      {favorites.map((fav) => (
                        <li key={fav.url}>
                          <Link
                            to={fav.url}
                            onClick={(e) => { e.stopPropagation(); setShowFavorites(false); }}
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
                      ))}
                    </ul>
                  )}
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
                      <button onClick={(e) => { e.stopPropagation(); clearHistory(); }} className="text-xs text-gray-500 hover:text-white">Limpar</button>
                    )}
                  </div>
                  {history.length === 0 ? (
                    <p className="px-4 py-8 text-center text-gray-500">Nenhum histórico ainda</p>
                  ) : (
                    <ul className="py-2 overflow-y-auto">
                      {history.slice().reverse().map((item, i) => (
                        <li key={i}>
                          <Link
                            to={item.url}
                            onClick={(e) => { e.stopPropagation(); setShowHistory(false); }}
                            className={`block px-4 py-2 text-sm transition-colors flex items-center gap-2 ${item.url === location.pathname ? 'bg-primary-500/20 text-primary-400' : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'}`}
                          >
                            <History className="w-4 h-4 text-gray-500 flex-shrink-0" />
                            <span className="truncate">{item.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Support Creator Button */}
            <a
              href="https://livepix.gg/wesleybizerra22"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-orange-700 hover:shadow-xl hover:shadow-amber-500/50 transition-all duration-300 animate-pulse flex items-center gap-2"
              aria-label="Ajude o criador do site"
            >
              <span className="text-lg">❤️</span>
              AJUDE O CRIADOR DO SITE
            </a>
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
                    onClick={(e) => { e.stopPropagation(); setMobileMenuOpen(false); }}
                    className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-gray-800/50 hover:text-white transition-colors flex items-center gap-3"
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
                  onClick={(e) => { e.stopPropagation(); setShowFavorites(!showFavorites); setMobileMenuOpen(false); }}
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
                  onClick={(e) => { e.stopPropagation(); setShowHistory(!showHistory); setMobileMenuOpen(false); }}
                  aria-label="Histórico"
                  variant={showHistory ? 'primary' : 'ghost'}
                  size="md"
                  className="w-full justify-start"
                >
                  <History className="w-5 h-5" />
                  <span className="ml-2">Histórico ({history.length})</span>
                </IconButton>
              </div>

              {/* Support Creator Button */}
              <a
                href="https://livepix.gg/wesleybizerra22"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-orange-700 hover:shadow-xl hover:shadow-amber-500/50 transition-all duration-300 animate-pulse flex items-center gap-2"
                aria-label="Ajude o criador do site"
              >
                <span className="text-lg">❤️</span>
                AJUDE O CRIADOR DO SITE
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;