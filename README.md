# Bizerra Tudo

## Visão Geral

Bizerra Tudo é uma plataforma digital completa com mais de 200 funcionalidades, organizada em 4 módulos principais:

### 🛠️ Módulo 1: Ferramentas (100 funcionalidades)
- Conversores de moedas (CurrencyConverter)
- Cronômetro preciso (Cronometer)
- Gerador de QR Code (QrCodeGenerator)
- Conversor de volume (VolumeConverter)
- Gerador de nomes aleatórios (RandomNameGenerator)
- Gerador de números aleatórios (RandomNumberGenerator)
- Conversores de temperatura, peso, velocidade (TemperatureConverter, WeightConverter, SpeedConverter, etc.)
- Formatação de texto (TextCounter, TextComparator, etc.)
- Ferramentas de desenvolvimento (JsonFormatter, UrlEncoder, UuidGenerator)

### 🧮 Módulo 2: Calculadores (30 funcionalidades)
- Calculadora básica (soma, subtração, multiplicação, divisão)
- Calculadora científica (funções trigonométricas, logarítmicas)
- Conversores de unidades (temperatura, peso, volume, etc.)
- Calculadora de juros compostos
- Calculadora de descontos e descontos percentuais
- Calculadora de IMC (Índice de Massa Corporal)
- Calculadora de progresso (percentual de conclusão)
- Calculadora de tempo (diferenças, horas extras)
- Calculadora de descontos em produtos

### 📚 Módulo 3: Quiz (50 funcionalidades)
- Quiz de cultura geral
- Quiz de matemática (operações básicas, equações)
- Quiz de história do Brasil
- Quiz de geografia
- Quiz de ciências (biologia, química, física)
- Quiz de linguagem portuguesa (gramática, vocabulário)
- Quiz de cultura pop (música, cinema, celebridades)
- Quiz de esportes (futebol, basquete, tênis)
- Quiz de culinária (ingredientes, técnicas)
- Quiz de lógica e raciocínio

### 📚 Módulo 4: Educacionais (20 funcionalidades)
- Gerador de flashcards
- Cartões de estudo (flashcards)
- Exercícios de matemática (gerados dinamicamente)
- Gerador de questões para professores
- Simulador de exames (ENEM, vestibulares)
- Gerador de resumos didáticos
- Cartões de estudo por tema
- Quiz interativo por assunto
- Explicações didáticas por conceito
- Planilhas de estudo (matemática, física, química)

## Arquitetura Técnica

### Frontend
- React 19 + TypeScript
- Vite para build e desenvolvimento
- Tailwind CSS v4 com tema personalizado (primary, secondary, dark, light)
- React Router v7 para SPA
- React Context API para gerenciamento de estado
- Lucide React para ícones

### Armazenamento
- LocalStorage para persistência de tema e preferências
- IndexedDB para armazenamento de dados complexos
- Web Workers para processamento em background

### API e Serviços
- Fetch API para chamadas HTTP
- Axios para requisições com interceptores
- Web Audio API para alertas sonoros (Cronometer)
- Canvas API para renderização de gráficos e QR Codes

### Build e Deploy
- Vite para build otimizado
- Tailwind CSS JIT mode para performance
- Netlify para deploy (free tier)
- CI/CD integrado com GitHub Actions
- Build automático no push para main branch

## Tecnologias Utilizadas

### Linguagens
- TypeScript (strict mode desativado para facilitar desenvolvimento)
- JavaScript (ES2020)

### Frameworks e Bibliotecas
- React 19
- Vite
- Tailwind CSS v4
- React Router v7
- Lucide React
- React Query (para estado global)

### Ferramentas
- ESLint e Prettier para linting e formatação
- Jest para testes unitários
- React Testing Library para testes de integração
- Vite Preview para preview de componentes
- Netlify CLI para deploy

## Estratégia de Desenvolvimento

### Fases do Projeto

#### Fase 1: Ferramentas Básicas (20+ funcionalidades)
- Implementar as ferramentas mais básicas e úteis
- Garantir que o build funcione sem erros
- Documentar cada ferramenta
- Testar em diferentes navegadores

#### Fase 2: Calculadores e Quiz (50 funcionalidades)
- Desenvolver calculadores mais avançados
- Implementar sistema de quiz com pontuação
- Integrar com armazenamento local
- Testar com usuários reais

#### Fase 3: Expansão e Polimento (50+ funcionalidades)
- Implementar funcionalidades mais complexas
- Adicionar validação de formulários
- Implementar autenticação básica (sem backend)
- Otimizar performance e tamanho do bundle

### Boas Práticas
- Código limpo e bem documentado
- Componentes reutilizáveis e modulares
- Acessibilidade (WCAG 2.1) 
- Responsividade para todos os dispositivos
- Teste em navegadores modernos e antigos
- Documentação clara para cada componente

## Documentação Técnica

Cada ferramenta possui:
- Página dedicada com descrição
- Documentação de uso
- Exemplos de uso
- Testes unitários
- Documentação de API interna
- Guia de contribuição

## Próximos Passos

1. Criar documentação completa para todas as funcionalidades
2. Implementar as 15+ ferramentas restantes
3. Realizar testes de integração
4. Configurar CI/CD para Netlify
5. Realizar teste de produção
6. Preparar para lançamento oficial

## Requisitos

- Node.js 20.x
- npm 10.x
- Git 2.40+

## Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "npm run build",
    "preview": "vite preview",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:e2e": "cypress run",
    "lint": "eslint src/**/*.{ts,tsx} --fix",
    "format": "prettier --write src/**/*.{ts,tsx}"
  }
}
```

## Licença

MIT © 2026 Bizerra Tudo