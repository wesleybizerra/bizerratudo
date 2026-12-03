# PENDENCIAS.md

## Visão Geral

Este documento lista todas as pendências, bugs conhecidos, melhorias planejadas e itens de dívida técnica do projeto Bizerra Tudo.

---

## 🔴 Crítico (Bloqueadores)

### Build e Deploy
- [ ] Configurar CI/CD no GitHub Actions para deploy automático no Netlify
- [ ] Configurar variáveis de ambiente no Netlify
- [ ] Testar build em produção no Netlify
- [ ] Configurar domínio personalizado (se aplicável)

### Testes
- [ ] Configurar Jest + React Testing Library
- [ ] Implementar testes unitários para CurrencyConverter
- [ ] Implementar testes unitários para Cronometer
- [ ] Implementar testes unitários para QrCodeGenerator
- [ ] Implementar testes unitários para VolumeConverter
- [ ] Implementar testes unitários para Sorter
- [ ] Implementar testes unitários para LoremIpsumGenerator
- [ ] Configurar Cypress para testes E2E
- [ ] Alcançar 80% de cobertura de código

---

## 🟠 Alto (Importante)

### Funcionalidades Faltantes

#### Módulo Ferramentas (necessário 100, atual ~20)
- [ ] Base64 Encoder/Decoder
- [ ] Hash Generator (MD5, SHA1, SHA256)
- [ ] JWT Decoder
- [ ] Color Picker / Converter (HEX, RGB, HSL)
- [ ] CSS Minifier / Formatter
- [ ] JSON to CSV Converter
- [ ] CSV to JSON Converter
- [ ] XML to JSON Converter
- [ ] SQL Formatter
- [ ] Regex Tester
- [ ] UUID Generator (já existe)
- [ ] Password Generator
- [ ] Lorem Ipsum Generator (já existe)
- [ ] Fake Data Generator (nomes, emails, telefones)
- [ ] Image to Base64
- [ ] Base64 to Image
- [ ] QR Code Scanner (via camera)
- [ ] Barcode Generator
- [ ] Unit Converter (comprimento, área, volume, peso, temperatura, velocidade, tempo, dados, pressão, energia, potência, frequência)
- [ ] Date/Time Calculator
- [ ] Timezone Converter
- [ ] Age Calculator
- [ ] Countdown Timer
- [ ] Stopwatch (já existe - Cronometer)
- [ ] Pomodoro Timer
- [ ] Calendar Generator
- [ ] Holiday Checker
- [ ] Business Days Calculator
- [ ] Text Statistics (palavras, caracteres, linhas, parágrafos)
- [ ] Case Converter (já existe)
- [ ] Duplicate Remover (já existe)
- [ ] Text Comparator (já existe)
- [ ] Alphabetical Organizer (já existe)
- [ ] Word Counter (já existe)
- [ ] Duplicate Spaces Remover (já existe)
- [ ] Text Counter (já existe)

#### Módulo Calculadores (necessário 30)
- [ ] Calculadora Básica (4 operações)
- [ ] Calculadora Científica
- [ ] Calculadora de IMC
- [ ] Calculadora de Juros Compostos
- [ ] Calculadora de Descontos
- [ ] Calculadora de Porcentagem
- [ ] Calculadora de Regra de Três
- [ ] Calculadora de Área (círculo, retângulo, triângulo, etc.)
- [ ] Calculadora de Volume (esfera, cubo, cilindro, etc.)
- [ ] Calculadora de Velocidade Média
- [ ] Calculadora de Consumo de Combustível
- [ ] Calculadora de Salário Líquido (Brasil)
- [ ] Calculadora de INSS
- [ ] Calculadora de IRPF
- [ ] Calculadora de Férias
- [ ] Calculadora de 13º Salário
- [ ] Calculadora de Rescisão
- [ ] Calculadora de FGTS
- [ ] Calculadora de Aposentadoria
- [ ] Calculadora de Financiamento Imobiliário
- [ ] Calculadora de Empréstimo
- [ ] Calculadora de Investimentos (CDB, Tesouro, Poupança)
- [ ] Calculadora de Dividendos
- [ ] Calculadora de DRE (Demonstração de Resultado)
- [ ] Calculadora de Fluxo de Caixa
- [ ] Calculadora de Ponto de Equilíbrio
- [ ] Calculadora de Margem de Lucro
- [ ] Calculadora de Markup
- [ ] Calculadora de ROI

#### Módulo Quiz (necessário 50)
- [ ] Quiz Engine (motor base)
- [ ] Quiz de Cultura Geral (10 quizzes)
- [ ] Quiz de Matemática (5 quizzes)
- [ ] Quiz de História do Brasil (5 quizzes)
- [ ] Quiz de Geografia (5 quizzes)
- [ ] Quiz de Ciências (5 quizzes)
- [ ] Quiz de Português (5 quizzes)
- [ ] Quiz de Inglês (3 quizzes)
- [ ] Quiz de Cultura Pop (3 quizzes)
- [ ] Quiz de Esportes (3 quizzes)
- [ ] Quiz de Lógica (3 quizzes)
- [ ] Sistema de pontuação
- [ ] Ranking local
- [ ] Modo desafio (timer)
- [ ] Modo estudo (sem timer)

#### Módulo Educacionais (necessário 20)
- [ ] Flashcard Generator
- [ ] Flashcard Study Mode
- [ ] Spaced Repetition Algorithm
- [ ] Exercise Generator (Matemática)
- [ ] Exercise Generator (Português)
- [ ] Exercise Generator (Inglês)
- [ ] Exam Simulator (ENEM)
- [ ] Exam Simulator (Vestibular)
- [ ] Summary Generator
- [ ] Mind Map Generator
- [ ] Study Planner
- [ ] Progress Tracker
- [ ] Note Taking App
- [ ] Citation Generator (ABNT)
- [ ] Bibliography Manager
- [ ] Research Organizer
- [ ] Thesis Outline Generator
- [ ] Presentation Generator
- [ ] Infographic Generator
- [ ] Timeline Generator

### Melhorias de UX/UI
- [ ] Implementar loading states em todas as ferramentas
- [ ] Adicionar skeleton loaders
- [ ] Implementar toast notifications
- [ ] Adicionar tooltips informativos
- [ ] Implementar onboarding para novos usuários
- [ ] Adicionar atalhos de teclado
- [ ] Implementar modo "foco" (fullscreen)
- [ ] Adicionar animações de transição suaves
- [ ] Implementar tema de alto contraste
- [ ] Adicionar suporte a idiomas (EN, ES)

### Performance
- [ ] Implementar code splitting por rota
- [ ] Adicionar lazy loading para componentes pesados
- [ ] Otimizar bundle size (atual: ~500KB gzipped)
- [ ] Implementar Service Worker para offline
- [ ] Adicionar cache estratégico
- [ ] Otimizar imagens (WebP, AVIF)
- [ ] Implementar virtualização para listas grandes
- [ ] Adicionar preload para rotas críticas

---

## 🟡 Médio (Desejável)

### Acessibilidade (WCAG 2.1 AA)
- [ ] Auditoria completa de acessibilidade
- [ ] Correção de contrastes de cor
- [ ] Adicionar labels ARIA em todos os inputs
- [ ] Implementar navegação por teclado completa
- [ ] Adicionar skip links
- [ ] Testar com leitores de tela (NVDA, JAWS)
- [ ] Documentar conformidade WCAG

### SEO
- [ ] Meta tags dinâmicas por página
- [ ] Sitemap.xml automático
- [ ] Robots.txt
- [ ] Schema.org markup
- [ ] Open Graph tags
- [ ] Twitter Cards
- [ ] Canonical URLs
- [ ] Performance Core Web Vitals

### PWA
- [ ] Manifest.json
- [ ] Service Worker
- [ ] Ícones PWA (192x192, 512x512)
- [ ] Splash screens
- [ ] Install prompt
- [ ] Background sync
- [ ] Push notifications (opcional)

### Internacionalização (i18n)
- [ ] Configurar react-i18next
- [ ] Traduzir para Inglês
- [ ] Traduzir para Espanhol
- [ ] Seletor de idioma no header
- [ ] Persistência de idioma
- [ ] Formatação de data/hora por locale
- [ ] Formatação de números por locale

---

## 🟢 Baixo (Nice to Have)

### Features Avançadas
- [ ] Modo escuro automático (prefers-color-scheme)
- [ ] Temas personalizados pelo usuário
- [ ] Exportar/Importar configurações
- [ ] Sincronização na nuvem (Firebase/Supabase)
- [ ] Compartilhamento de resultados
- [ ] Histórico de uso
- [ ] Favoritos
- [ ] Modo apresentação
- [ ] Impressão otimizada
- [ ] Modo offline completo

### Analytics e Monitoramento
- [ ] Google Analytics / Plausible
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring
- [ ] User feedback widget
- [ ] A/B testing framework

### Developer Experience
- [ ] Storybook para componentes
- [ ] Documentação automática (TypeDoc)
- [ ] Visual regression testing (Chromatic)
- [ ] Dependency update automation (Dependabot)
- [ ] Commit message validation (Husky)
- [ ] Pre-commit hooks (lint-staged)

---

## 📋 Dívida Técnica

### Código
- [ ] Remover `any` types onde possível
- [ ] Ativar `strict: true` no tsconfig.json gradualmente
- [ ] Remover `noUnusedLocals: false` e `noUnusedParameters: false`
- [ ] Padronizar nomenclatura de componentes
- [ ] Extrair hooks customizados reutilizáveis
- [ ] Criar design system component library
- [ ] Implementar error boundaries
- [ ] Adicionar PropTypes / Zod validation

### Arquitetura
- [ ] Implementar estado global (React Context + useReducer ou Zustand)
- [ ] Separar lógica de negócio de UI
- [ ] Criar camada de serviços para APIs
- [ ] Implementar repository pattern para storage
- [ ] Adicionar testes de contrato
- [ ] Documentar arquitetura (ADR)

### Build e Deploy
- [ ] Otimizar build time
- [ ] Configurar cache de dependências
- [ ] Implementar preview deployments
- [ ] Configurar rollback automático
- [ ] Adicionar health checks
- [ ] Configurar monitoring de uptime

---

## 📅 Roadmap por Sprint

### Sprint 1 (Semana 1-2) - Fundação
- [ ] Configurar CI/CD
- [ ] Configurar testes (Jest + Cypress)
- [ ] Implementar 5 testes unitários
- [ ] Corrigir dívida técnica crítica
- [ ] Deploy no Netlify

### Sprint 2 (Semana 3-4) - Ferramentas Core
- [ ] Implementar 10 ferramentas faltantes
- [ ] Testes para novas ferramentas
- [ ] Melhorias de UX (loading, toast)
- [ ] Code splitting

### Sprint 3 (Semana 5-6) - Calculadores
- [ ] Implementar 15 calculadores
- [ ] Testes unitários
- [ ] Validação de formulários

### Sprint 4 (Semana 7-8) - Quiz
- [ ] Implementar Quiz Engine
- [ ] Criar 20 quizzes
- [ ] Sistema de pontuação

### Sprint 5 (Semana 9-10) - Educacionais
- [ ] Implementar 10 ferramentas educacionais
- [ ] Flashcards com spaced repetition
- [ ] Gerador de exercícios

### Sprint 6 (Semana 11-12) - Polimento
- [ ] Acessibilidade completa
- [ ] SEO otimizado
- [ ] PWA configurado
- [ ] Performance otimizada
- [ ] Documentação completa
- [ ] Launch preparation

---

## 📊 Métricas de Acompanhamento

| Métrica | Atual | Meta | Status |
|---------|-------|------|--------|
| Ferramentas implementadas | ~20 | 100 | 🔴 |
| Calculadores implementados | 0 | 30 | 🔴 |
| Quizzes implementados | 0 | 50 | 🔴 |
| Educacionais implementados | 0 | 20 | 🔴 |
| Cobertura de testes | 0% | 80% | 🔴 |
| Build time | ~10s | <30s | ✅ |
| Bundle size (gzipped) | ~500KB | <300KB | 🟡 |
| Lighthouse Performance | N/A | >90 | 🔴 |
| Lighthouse Accessibility | N/A | >95 | 🔴 |
| Lighthouse SEO | N/A | >90 | 🔴 |

---

## 📝 Notas

- Priorizar funcionalidades que geram mais valor para usuários brasileiros
- Manter zero custo de servidor (client-side only)
- Focar em qualidade sobre quantidade
- Documentar tudo para facilitar manutenção
- Revisar este documento semanalmente