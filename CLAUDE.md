<!-- regras-comuns:inicio v1 -->
<!-- Fonte: jamesystem-development-standards/templates/REGRAS_COMUNS.md. Não edite este bloco aqui:
     mude lá e rode scripts/atualizar-regras.sh. As regras DESTE projeto ficam abaixo do bloco. -->
## Regras comuns (JAMESYSTEM)

Juntam o vídeo do Diolinux (Git + testes, issues, documentação), o ERPCONTROLL (`.agents/AGENTS.md`) e o standards.

### Quem decide
- **James é o dono e tem a palavra final.** Ele não é programador: explique em português simples o que mudou e por quê.
- **Pedido claro e seguro** (texto, estilo, correção pontual, teste, documentação): o Claude executa e informa no fim.
- **Mudança grande ou pedido ambíguo** (banco/schema, RLS e permissões, login e sessão, pagamentos, deploy, rotas públicas,
  apagar dados, arquivos de regra): interpretar, dar de 2 a 5 opções já como pedido técnico e **esperar o James escolher**.
- Outras IAs (Codex, Cursor, Copilot...) só sugerem: perguntam ao James antes de editar.

### Antes de mexer
1. `git pull`: o James trabalha em dois PCs (X1 e Acer) e o outro pode ter mudado algo.
2. Ler este arquivo, o README/LEIA-ME e o `PRODUCT_MEMORY.md` (se existir).
3. **Análise de impacto:** não alterar olhando só o arquivo pedido. Ver quem usa o arquivo, rotas, menus, banco,
   offline/PWA, celular e testes afetados.
4. **Teste CONTROLL** antes de feature nova: resolve um problema frequente? A maioria vai usar? Dá para explicar em
   20 segundos? O James consegue manter sozinho por 5 anos? Continua funcionando se o fornecedor sumir? Não aumenta suporte?
   Funcional antes de perfeito.

### Ao terminar
1. **Rodar os testes** (seção "Comandos" deste projeto). Vermelho não sobe.
2. Mudou regra de negócio ou corrigiu bug: **acrescentar um teste** que pegaria o erro.
3. **Documentação na mesma tarefa:** o que ficou desatualizado, atualiza agora. Decisão importante vai para o
   `PRODUCT_MEMORY.md` (no topo, com data, motivo e status). Nada importante fica só na conversa.
4. Commit pequeno, mensagem em português dizendo o que muda para quem usa. Push no fim.
   Trabalho grande: 3 fases (base → funcionalidade → acabamento), cada uma com push.
5. Mudança em vários repositórios ou que pode conflitar com o outro PC: branch + pull request.

### Segurança
- Nunca versionar `.env*` (só `.env.example`), chaves, tokens, banco ou backup real, dados de clientes ou pessoais.
- Chave secreta só no servidor: nunca com prefixo `NEXT_PUBLIC_`, nunca no app do usuário.
- Tabela nova nasce com RLS ligado e política explícita.
- Erro para o usuário: mensagem amigável em português, com o que fazer em seguida. Detalhe técnico só no log.

### Lei, fiscal, LGPD e conteúdo jurídico
- **IA não homologa regra legal.** Só com fonte oficial (link e data de coleta) e revisão do James.
  Nunca escrever lei, súmula, gabarito ou cálculo legal de memória.

### Visual, celular e acessibilidade
- Toda tela funciona **e fica bonita** no celular (a partir de 360 px) e no computador. Conferir os dois antes de entregar.
- Botões e áreas de toque com pelo menos 44 px; texto base de 16 px; contraste AA; funciona só com teclado.
- Anti-Vibe Design (`templates/DESIGN_PRINCIPLES.md` do standards): sem cara de template genérico de IA.

### Tarefas e testes automáticos
- Bugs e ideias viram **issues** no GitHub (modelos em `.github/ISSUE_TEMPLATE`). Commit que resolve: `Fecha #N`.
- Os testes rodam no GitHub a cada envio (`.github/workflows/testes.yml`). Ficou vermelho: consertar antes de seguir.
<!-- regras-comuns:fim -->


## Este projeto

jamesoliveira

- Stack: HTML, CSS e JS
- Regras próprias, decisões e telas importantes: acrescente aqui (o bloco comum acima é atualizado pelo standards).
- Página `/apps`: papel de parede em `img/fundo.svg` (morros de Minas, com o pingo da marca como sol). O sol é um pouco mais escuro que o pingo para o nome do app continuar legível em cima dele. Busca, barra de baixo e janelas são translúcidas; os ícones não.
- Trocou o logo de um app? Atualize `img/apps/<app>.webp`, `<app>-tela.webp` e `og.png` na mesma tarefa.
- LiftTrove, MendAtlas, LessonTrail, RitualGrid e NearDeck entraram em 29/12/2026, a pedido do James, em `apps.html`, `index.html` e `curriculo.html`. App novo entra nos três.
- Cada app diz onde funciona: `data-onde` em `apps.html` e `<p class="onde">` em `index.html`. Não abre no celular? Use também `data-aviso`. Confira no app antes de escrever.
- Comandos: `npm test` (todo app novo precisa de `data-pasta`, ícone e tela).
- `/apps` abre em pastas com nome em português (aprovado pelo James em 29/12/2026); os apps mantêm o nome original. "Todos os apps" mostra a grade completa e a busca procura em todos.
