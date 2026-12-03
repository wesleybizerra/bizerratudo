import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ToolCard } from '../components/PremiumCards';
import { CinematicBackground } from '../components/CinematicBackground';
import { Section } from '../components/Section';
import { ToolLayout } from '../components/ToolLayout';
import { useTheme } from '../hooks/useTheme';
import { useFavorites } from '../hooks/useFavorites';
import { useHistory } from '../hooks/useHistory';

interface ToolItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  categoryColor: string;
  href: string;
  badges: { label: string; variant: 'popular' | 'new' | 'beta' | 'featured' }[];
}

export const HomePage = () => {
  const { theme, toggleTheme } = useTheme();
  const [showFavorites, setShowFavorites] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const history = useHistory();

  const [tools, setTools] = useState<ToolItem[]>([
    {
      title: 'Juntar PDFs',
      description: 'Combine múltiplos arquivos PDF em um único documento',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600 flex items-center justify-center"><div className="text-4xl">📄</div></div>,
      category: 'PDF',
      categoryColor: 'primary',
      href: '/tools/pdf-join',
      badges: [{ label: 'Popular', variant: 'popular' }],
    },
    {
      title: 'Dividir PDF',
      description: 'Divida um PDF em páginas individuais',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600 flex items-center justify-center"><div className="text-4xl">✂️</div></div>,
      category: 'PDF',
      categoryColor: 'pdf',
      href: '/tools/pdf-split',
      badges: [{ label: 'Popular', variant: 'popular' }],
    },
    {
      title: 'Comprimir PDF',
      description: 'Reduza o tamanho do arquivo PDF sem perder qualidade',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-500/20 to-gray-600 flex items-center justify-center"><div className="text-4xl">📦</div></div>,
      category: 'PDF',
      categoryColor: 'primary',
      href: '/tools/pdf-compress',
      badges: [],
    },
    {
      title: 'Convertendo PDF para Imagem',
      description: 'Extraia páginas de PDF como imagens PNG ou JPG',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600 flex items-center justify-center"><div className="text-4xl">🖼️</div></div>,
      category: 'PDF',
      categoryColor: 'pdf',
      href: '/tools/pdf-pdf',
      badges: [],
    },
    {
      title: 'Calculadora de Tempo',
      description: 'Some, subtraia, converta e calcule durações de tempo',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-indigo-600 flex items-center justify-center"><div className="text-4xl">⏰</div></div>,
      category: 'Calculators',
      categoryColor: 'calculators',
      href: '/tools/calculator-time',
      badges: [{ label: 'Novo', variant: 'new' }],
    },
    {
      title: 'Calculadora Estatística',
      description: 'Média, mediana, moda, desvio padrão e mais',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-indigo-600 flex items-center justify-center"><div className="text-4xl">📊</div></div>,
      category: 'Calculators',
      categoryColor: 'calculators',
      href: '/tools/calculator-statistics',
      badges: [],
    },
    {
      title: 'Calculadora Financeira',
      description: 'Juros compostos, empréstimos e impostos',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600 flex items-center justify-center"><div className="text-4xl">💰</div></div>,
      category: 'Calculators',
      categoryColor: 'calculators',
      href: '/tools/calculator-financial',
      badges: [],
    },
    {
      title: 'Quiz de Matemática',
      description: 'Teste seu conhecimento com perguntas de matemática',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600 flex items-center justify-center"><div className="text-4xl">📚</div></div>,
      category: 'Quiz',
      categoryColor: 'quiz',
      href: '/quizzes/math',
      badges: [],
    },
    {
      title: 'Calculadora de IMC',
      description: 'Calcule seu Índice de Massa Corporal',
      icon: <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600 flex items-center justify-center"><div className="text-4xl">⚖️</div></div>,
      category: 'Calculators',
      categoryColor: 'calculators',
      href: '/tools/calculator-bmi',
      badges: [],
    },
  ]);

  const [selectedTool, setSelectedTool] = useState(null);

  useEffect(() => {
    // This would fetch from API in real app
    // For now it's static data
  }, []);

  const handleToolClick = (tool) => {
    setSelectedTool(tool);
  };

  return (
    <ToolLayout
      title="200 possibilidades. Uma única plataforma."
      description="Transforme arquivos, crie conteúdos, faça cálculos e descubra ferramentas incríveis em um só lugar."
      icon={<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-violet-600 flex items-center justify-center"><div className="text-4xl">BZ</div></div>}
      category="home"
      categoryColor="primary"
      badges={[
        { label: 'Popular', variant: 'popular' },
        { label: 'Novo', variant: 'new' },
      ]}
      className="bg-gradient-to-br from-gray-900/90 to-gray-800/80"
      backgroundIntensity="medium"
    >
      <Section title="Ferramentas Populares" description="As ferramentas mais usadas por nossa comunidade">
        <div className="grid lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <ToolCard
              key={tool.href}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              category={tool.category}
              categoryColor={tool.categoryColor}
              href={tool.href}
              badges={tool.badges}
              variant="interactive"
              hoverEffect="lift"
              size="md"
              onClick={() => handleToolClick(tool)}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/70 border border-gray-700/30 group-hover:shadow-xl group-hover:shadow-primary-500/20"
            />
          ))}
        </div>
      </Section>

      <Section title="Ferramentas Destacadas" description="Ferramentas que você vai amar">
        <div className="grid lg:grid-cols-3 gap-6">
          <ToolCard
            title="Calculadora Estatística"
            description="Média, mediana, moda, desvio padrão e mais"
            icon={<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-indigo-600 flex items-center justify-center"><div className="text-4xl">📊</div></div>}
            category="Calculators"
            categoryColor="calculators"
            href="/tools/calculator-statistics"
            variant="interactive"
            hoverEffect="lift"
            size="lg"
            className="bg-gradient-to-br from-indigo-900/80 to-indigo-800/70 border border-indigo-500/30 group-hover:shadow-xl group-hover:shadow-primary-10"
          />
          <ToolCard
            title="Quiz de Matemática"
            description="Teste seu conhecimento com perguntas de matemática"
            icon={<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600 flex items-center justify-center"><div className="text-4xl">📚</div></div>}
            category="Quiz"
            categoryColor="quiz"
            href="/quizzes/math"
            variant="interactive"
            hoverEffect="lift"
            size="lg"
            className="bg-gradient-to-br from-yellow-900/80 to-yellow-800/70 border border-yellow-500/30 group-hover:shadow-xl group-hover:shadow-yellow-500/20"
          />
          <ToolCard
            title="Calculadora Financeira"
            description="Juros compostos, empréstimos e impostos"
            icon={<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600 flex items-center justify-center"><div className="text-4xl">💰</div></div>}
            category="Calculators"
            categoryColor="calculators"
            href="/tools/calculator-financial"
            variant="interactive"
            hoverEffect="lift"
            size="lg"
            className="bg-gradient-to-br from-amber-900/80 to-amber-800/70 border border-amber-500/30 group-hover:shadow-xl group-hover:shadow-amber-500/10"
          />
        </div>
      </Section>

      <Section title="Ferramentas Favoritas" description="Ferramentas que você usa com frequência">
        <div className="grid lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard
              key={tool.href}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              category={tool.category}
              categoryColor={tool.categoryColor}
              href={tool.href}
              badges={tool.badges}
              variant="interactive"
              hoverEffect="lift"
              size="md"
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/70 border border-gray-700/30 group-hover:shadow-xl group-hover:shadow-primary-500/20"
            />
          ))}
        </div>
      </Section>

      <Section title="Ferramentas Recentemente Usadas" description="Ferramentas que você acessou recentemente">
        <div className="grid lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <ToolCard
              key={tool.href}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              category={tool.category}
              categoryColor={tool.categoryColor}
              href={tool.href}
              badges={tool.badges}
              variant="interactive"
              hoverEffect="lift"
              size="md"
              onClick={() => setSelectedTool(tool)}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/70 border border-gray-700/30 group-hover:shadow-xl group-hover:shadow-primary-500/20"
            />
          ))}
        </div>
      </Section>
    </ToolLayout>
  );
};