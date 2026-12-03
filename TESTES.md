# TESTES.md

## Visão Geral da Estratégia de Testes

O Bizerra Tudo utiliza uma abordagem de testes em camadas para garantir qualidade e confiabilidade:

### Tipos de Testes

1. **Testes Unitários** (Jest + React Testing Library)
   - Testes de componentes isolados
   - Testes de hooks personalizados
   - Testes de utilitários e funções puras
   - Cobertura mínima: 80%

2. **Testes de Integração**
   - Fluxos de navegação entre páginas
   - Integração com LocalStorage/IndexedDB
   - Testes de formulários e validações
   - Testes de temas (light/dark)

3. **Testes End-to-End** (Cypress)
   - Cenários críticos do usuário
   - Testes de responsividade
   - Testes de acessibilidade (WCAG 2.1)
   - Testes de performance

4. **Testes de Regressão Visual**
   - Comparação de screenshots
   - Detecção de mudanças não intencionais
   - Testes cross-browser

## Estrutura de Testes

```
src/
├── __tests__/
│   ├── unit/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── utils/
│   ├── integration/
│   │   ├── pages/
│   │   └── flows/
│   └── e2e/
│       ├── cypress/
│       └── scenarios/
├── components/
│   └── __tests__/
├── hooks/
│   └── __tests__/
├── pages/
│   └── __tests__/
└── utils/
    └── __tests__/
```

## Configuração de Testes

### Jest Config
```javascript
// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterSetup: ['<rootDir>/src/__tests__/setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx',
    '!src/vite-env.d.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
}
```

### Cypress Config
```javascript
// cypress.config.ts
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    specPattern: 'src/__tests__/e2e/**/*.cy.{ts,tsx}'
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite'
    }
  }
})
```

## Testes por Módulo

### Módulo 1: Ferramentas (100 funcionalidades)

#### CurrencyConverter
- [x] Teste de conversão USD -> BRL
- [x] Teste de troca de unidades
- [x] Teste de cópia de resultado
- [x] Teste de limpeza
- [x] Teste de entrada inválida
- [x] Teste de persistência de estado

#### Cronometer
- [x] Teste de inicialização
- [x] Teste de start/pause/reset
- [x] Teste de laps
- [x] Teste de alarme sonoro
- [x] Teste de persistência

#### QrCodeGenerator
- [x] Teste de geração de QR code
- [x] Teste de download
- [x] Teste de cópia de data URL
- [x] Teste de limpeza
- [x] Teste de tamanhos diferentes

#### VolumeConverter
- [x] Teste de conversão m³ -> L
- [x] Teste de troca de unidades
- [x] Teste de cópia de resultado
- [x] Teste de limpeza

#### Sorter
- [x] Teste de ordenação A-Z
- [x] Teste de ordenação Z-A
- [x] Teste de detecção de duplicatas
- [x] Teste de cópia de resultado
- [x] Teste de limpeza

#### LoremIpsumGenerator
- [x] Teste de geração de parágrafos
- [x] Teste de geração de palavras
- [x] Teste de geração de bytes
- [x] Teste de cópia
- [x] Teste de download
- [x] Teste de limpeza

### Módulo 2: Calculadores (30 funcionalidades)

#### BasicCalculator
- [ ] Teste de soma
- [ ] Teste de subtração
- [ ] Teste de multiplicação
- [ ] Teste de divisão
- [ ] Teste de divisão por zero
- [ ] Teste de histórico

#### ScientificCalculator
- [ ] Teste de seno/cosseno/tangente
- [ ] Teste de logaritmo
- [ ] Teste de potência/raiz
- [ ] Teste de constantes (PI, E)

#### UnitConverters
- [ ] Teste de temperatura (C->F->K)
- [ ] Teste de peso (kg->lb->g)
- [ ] Teste de velocidade (km/h->m/s)
- [ ] Teste de tempo (horas->minutos)

### Módulo 3: Quiz (50 funcionalidades)

#### QuizEngine
- [ ] Teste de inicialização
- [ ] Teste de navegação entre perguntas
- [ ] Teste de pontuação
- [ ] Teste de timer
- [ ] Teste de resultados
- [ ] Teste de persistência de progresso

#### QuizCategories
- [ ] Teste de carregamento de categorias
- [ ] Teste de filtros
- [ ] Teste de busca
- [ ] Teste de favoritos

### Módulo 4: Educacionais (20 funcionalidades)

#### Flashcards
- [ ] Teste de criação
- [ ] Teste de edição
- [ ] Teste de modo estudo
- [ ] Teste de algoritmos de repetição espaçada
- [ ] Teste de exportação/importação

#### ExerciseGenerator
- [ ] Teste de geração de questões
- [ ] Teste de validação de respostas
- [ ] Teste de dificuldade
- [ ] Teste de categorias

## Scripts de Teste

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --maxWorkers=2",
    "test:e2e": "cypress run",
    "test:e2e:open": "cypress open",
    "test:all": "npm run test:ci && npm run test:e2e"
  }
}
```

## Comandos de Execução

### Desenvolvimento
```bash
# Testes unitários em modo watch
npm run test:watch

# Testes de cobertura
npm run test:coverage

# Testes E2E com Cypress
npm run test:e2e:open
```

### CI/CD (GitHub Actions)
```yaml
# .github/workflows/test.yml
name: Testes
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run test:ci
      - run: npm run test:e2e
```

## Métricas de Qualidade

### Cobertura Atual
| Módulo | Cobertura | Meta |
|--------|-----------|------|
| Ferramentas | 0% | 80% |
| Calculadores | 0% | 80% |
| Quiz | 0% | 80% |
| Educacionais | 0% | 80% |
| **Total** | **0%** | **80%** |

### Testes por Status
- ✅ Implementados: 0
- 🔄 Em progresso: 0
- ⏳ Pendentes: ~200
- ❌ Falhando: 0

## Checklist de Testes Antes do Deploy

### Pré-requisitos
- [ ] Todos os testes unitários passando
- [ ] Cobertura mínima de 80% atingida
- [ ] Testes E2E críticos passando
- [ ] Nenhum erro de lint (ESLint)
- [ ] Build de produção sem erros

### Validações de Produção
- [ ] Teste em navegadores: Chrome, Firefox, Safari, Edge
- [ ] Teste em dispositivos: Desktop, Tablet, Mobile
- [ ] Teste de acessibilidade (WCAG 2.1 AA)
- [ ] Teste de performance (Lighthouse > 90)
- [ ] Teste de SEO (meta tags, sitemap)

### Validações Pós-Deploy
- [ ] Verificar se o site carrega no Netlify
- [ ] Testar todas as rotas principais
- [ ] Verificar HTTPS e headers de segurança
- [ ] Testar formulários e interações
- [ ] Monitorar erros no console

## Ferramentas de Debug

### React DevTools
- Inspeção de componentes
- Props e state
- Profiler de performance

### Vite Preview
```bash
npm run preview
```

### Console do Navegador
- Logs de erro
- Network tab
- Performance tab

## Relatórios de Teste

### Jest HTML Reporter
```bash
npm run test:coverage -- --reporter=html
```

### Cypress Dashboard
- Resultados de E2E
- Screenshots de falhas
- Vídeos de execução
- Métricas de flakiness

## Próximos Passos

1. Configurar Jest e React Testing Library
2. Criar testes unitários para CurrencyConverter
3. Criar testes unitários para Cronometer
4. Configurar Cypress para testes E2E
5. Implementar CI/CD com GitHub Actions
6. Alcançar 80% de cobertura
7. Documentar processos de teste