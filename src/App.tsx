import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { SearchBar } from './components/SearchBar'
import { ThemeProvider } from './hooks/useTheme'
import { ThemeToggle } from './components/ThemeToggle'
import { HomePage } from './pages/HomePage'
import { ToolsPage } from './pages/ToolsPage'
import { CalculatorsPage } from './pages/CalculatorsPage'
import { QuizzesPage } from './pages/QuizzesPage'
import { EducationPage } from './pages/EducationPage'
import { ToolPage } from './pages/ToolPage'
import { QuizToolPage } from './pages/QuizToolPage'
import { EducationToolPage } from './pages/EducationToolPage'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

export const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <div className="bg-light dark:bg-gray-900 transition-colors duration-300">
          <Header />
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8">
              <SearchBar />
              <ThemeToggle />
            </div>

            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tools" element={<ToolsPage />} />
                <Route path="/tools/:toolId" element={<ToolPage />} />
                <Route path="/calculators" element={<CalculatorsPage />} />
                <Route path="/quizzes" element={<QuizzesPage />} />
                <Route path="/quizzes/:tool" element={<QuizToolPage />} />
                <Route path="/education" element={<EducationPage />} />
                <Route path="/education/:tool" element={<EducationToolPage />} />
              </Routes>
            </div>
          </div>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  )
}