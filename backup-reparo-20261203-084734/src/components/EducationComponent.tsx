import React, { useState } from 'react'

type EducationType = 'math' | 'science' | 'history' | 'geography' | 'literature' | 'art' | 'music' | 'sports' | 'technology'

const educationContent: Record<EducationType, { title: string; content: string; examples: string[] }> = {
  math: {
    title: 'Matemática Interativa',
    content: 'A matemática é a ciência dos números, quantidades e formas. Aqui você pode aprender conceitos básicos e avançados.',
    examples: ['Aritmética', 'Álgebra', 'Geometria', 'Cálculo', 'Estatística'],
  },
  science: {
    title: 'Ciência Divertida',
    content: 'Explore os princípios da ciência através de experimentos virtuais e explicações interativas.',
    examples: ['Física', 'Química', 'Biologia', 'Astronomia', 'Ciência da Terra'],
  },
  history: {
    title: 'História do Brasil',
    content: 'Conheça a história do Brasil desde o período pré-colonial até os dias atuais.',
    examples: ['Brasil Colônia', 'Brasil Império', 'República Velha', 'Era Vargas', 'Brasil Contemporâneo'],
  },
  geography: {
    title: 'Geografia Interativa',
    content: 'Aprenda sobre mapas, relevo, clima, população e muito mais.',
    examples: ['Mapas', 'Relevo', 'Clima', 'População', 'Economia'],
  },
  literature: {
    title: 'Literatura Brasileira',
    content: 'Descubra os grandes autores e obras da literatura brasileira.',
    examples: ['Machado de Assis', 'Clarice Lispector', 'Graciliano Ramos', 'Guimarães Rosa', 'Cecília Meireles'],
  },
  art: {
    title: 'Arte e Cultura',
    content: 'Explore a história da arte, movimentos artísticos e artistas famosos.',
    examples: ['Renascimento', 'Barroco', 'Impressionismo', 'Modernismo', 'Arte Contemporânea'],
  },
  music: {
    title: 'Música e Som',
    content: 'Aprenda teoria musical, história da música e instrumentos.',
    examples: ['Teoria Musical', 'História da Música', 'Instrumentos', 'Compositores', 'Gêneros Musicais'],
  },
  sports: {
    title: 'Esportes e Atividade Física',
    content: 'Conheça diferentes esportes, regras e benefícios da atividade física.',
    examples: ['Futebol', 'Basquete', 'Vôlei', 'Natação', 'Atletismo'],
  },
  technology: {
    title: 'Tecnologia e Inovação',
    content: 'Explore conceitos de programação, inteligência artificial e inovação tecnológica.',
    examples: ['Programação', 'IA', 'Robótica', 'Internet', 'Futuro da Tecnologia'],
  },
}

const EducationComponent: React.FC = () => {
  const [type, setType] = useState<EducationType>('math')

  const currentContent = educationContent[type]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tópico Educacional
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as EducationType)}
          className="input w-full"
        >
          <option value="math">Matemática</option>
          <option value="science">Ciências</option>
          <option value="history">História do Brasil</option>
          <option value="geography">Geografia</option>
          <option value="literature">Literatura Brasileira</option>
          <option value="art">Arte e Cultura</option>
          <option value="music">Música e Som</option>
          <option value="sports">Esportes</option>
          <option value="technology">Tecnologia</option>
        </select>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {currentContent.title}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          {currentContent.content}
        </p>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Subtópicos disponíveis:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentContent.examples.map((example, index) => (
              <div
                key={index}
                className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors cursor-pointer"
              >
                <p className="font-medium text-gray-900 dark:text-white">{example}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Clique para explorar {example.toLowerCase()}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Atividades Interativas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button className="btn btn-primary">
              Exercícios Práticos
            </button>
            <button className="btn btn-secondary">
              Quiz de Fixação
            </button>
            <button className="btn btn-outline">
              Material de Apoio
            </button>
            <button className="btn btn-ghost">
              Vídeo Aula
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EducationComponent