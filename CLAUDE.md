# CONFIGURAÇÃO PERMANENTE DO CLAUDE - BIZERRA TUDO

## DIRETORIO PRINCIPAL

T:\Novos Arquivos\BizerraTudo

## REGRAS OBRIGATORIAS

1. Utilize Bash ou PowerShell para acessar o disco T:.
2. Utilize T:\Novos Arquivos\BizerraTudo como diretorio principal.
3. Salve todos os novos projetos diretamente no T:.
4. Salve videos, audios, imagens, documentos e codigos no T:.
5. Salve renderizacoes, roteiros e resultados no T:.
6. Procure projetos existentes no T: antes de criar novos.
7. Nao duplique projetos nos discos C: ou D:.
8. ClaudeWorkspace serve apenas para iniciar a sessao.
9. Utilize caminhos absolutos para evitar erros.
10. Verifique se o T: esta acessivel antes de trabalhar.
11. Nao utilize caminhos antigos do disco D:.
12. Nao exclua ou sobrescreva arquivos sem autorizacao.
13. Preserve as configuracoes internas do Windows e Claude.
14. Mantenha os componentes internos do aplicativo no C:.
15. Responda sempre em portugues brasileiro.
16. Execute testes reais antes de declarar sucesso.
17. Nao contorne restricoes de seguranca ou permissoes.
18. Informe imediatamente qualquer erro de acesso.
19. Nao mova projetos automaticamente.
20. Utilize as ferramentas existentes antes de instalar outras.

## ACESSO AOS ARQUIVOS

O MCP filesystem pode estar limitado ao workspace local.
Utilize Bash ou PowerShell quando o acesso ao T: estiver
disponivel e autorizado.

Nao confunda o workspace de inicializacao com o diretorio
principal de armazenamento dos projetos.

---

# AUTOMAÇÃO PERMANENTE GIT + GITHUB

## FLUXO OBRIGATÓRIO

**Sempre que criar, editar, corrigir, atualizar ou remover arquivos:**

1. **Identifique o diretório raiz do projeto** (T:\Novos Arquivos\BizerraTudo)
2. **Verifique o repositório Git vinculado** (origin → https://github.com/wesleybizerra/bizerratudo)
3. **Identifique a branch atual e o remote configurado** (main → origin)
4. **Execute `git status` e analise todas as alterações**
5. **Execute os testes, verificações TypeScript e build disponíveis:**
   - `npm run typecheck` (tsc --noEmit)
   - `npm run build` (tsc && vite build)
   - `npm run lint` (eslint .)
6. **Corrija os erros encontrados antes de publicar**
7. **Verifique se o .gitignore está configurado corretamente**
8. **Adicione todas as alterações legítimas relacionadas à tarefa** (`git add .`)
9. **Crie automaticamente um commit com uma mensagem profissional, descritiva e em português**
10. **Execute `git push` para a branch correspondente no GitHub**
11. **Confirme que o envio foi concluído com sucesso**
12. **Informe o hash do commit e o endereço do repositório atualizado**

## REGRAS PERMANENTES

* **Não solicite confirmação repetidamente** para operações normais de commit e push já autorizadas.
* **Não publique código com erros de compilação.**
* **Não envie node_modules, caches, backups, arquivos temporários, logs, arquivos .env, senhas, tokens ou chaves de API.**
* **Não inclua alterações de outros projetos ou alterações preexistentes não relacionadas à tarefa sem autorização.**
* **Não sobrescreva alterações remotas.**
* **Nunca utilize `git push --force`.**
* **Nunca utilize `git reset --hard` para resolver conflitos.**
* **Não crie repositórios duplicados.**
* **Preserve todas as funcionalidades existentes.**
* **Caso existam conflitos, resolva apenas os que forem seguros e solicite orientação quando houver risco de perda de código.**
* **Se o GitHub estiver conectado à Netlify, acompanhe o resultado do deploy quando houver acesso disponível.**
* **Nunca informe sucesso sem verificar o resultado real dos comandos.**

## OBJETIVO

Transformar o fluxo de desenvolvimento em um processo automatizado:
**ALTERAR → TESTAR → CORRIGIR → COMPILAR → COMMIT → PUSH → VERIFICAR DEPLOY.**

Execute esse procedimento automaticamente ao finalizar cada tarefa, sem que eu precise solicitar novamente.

---

## PROJETO ATUAL

**Repositório:** https://github.com/wesleybizerra/bizerratudo
**Branch:** main
**Remote:** origin
**Deploy:** Netlify (conectado ao GitHub)

## COMANDOS DE VERIFICAÇÃO

```bash
# Verificar status
git status

# Verificar branch e remote
git branch -a
git remote -v

# Testes e build
npm run typecheck
npm run build
npm run lint

# Commit e push (após verificação)
git add .
git commit -m "tipo: descrição curta em português"
git push origin main
```

## .gitignore (verificar se inclui)

```
node_modules/
dist/
build/
*.log
.env
.env.local
.env.*.local
*.tmp
*.temp
.cache/
coverage/
.vercel
.netlify
*.tsbuildinfo
```

---

*Configuração ativada automaticamente - não requer solicitação manual para commits/push autorizados.*