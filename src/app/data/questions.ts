import { Question } from '../models/question.model';
import { EXTRA_QUESTIONS } from './questions-extra';

/**
 * Official CCAR-F Exam Guide §9 samples (IDs 1–12) + expanded bilingual study rationales.
 * Extra practice questions (IDs 13+) live in questions-extra.ts and are merged below.
 */
const BASE_QUESTIONS: Question[] = [
  {
    id: 1,
    scenario: {
      en: 'Customer Support Resolution Agent',
      pt: 'Agente de Resolução de Suporte ao Cliente',
    },
    stem: {
      en: 'Production data shows that in 12% of cases, your agent skips get_customer entirely and calls lookup_order using only the customer\'s stated name, occasionally leading to misidentified accounts and incorrect refunds. What change would most effectively address this reliability issue?',
      pt: 'Dados de produção mostram que em 12% dos casos o agente ignora get_customer por completo e chama lookup_order usando apenas o nome informado pelo cliente, o que ocasionalmente leva a contas identificadas erroneamente e reembolsos incorretos. Qual mudança abordaria esse problema de confiabilidade de forma mais eficaz?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add a programmatic prerequisite that blocks lookup_order and process_refund calls until get_customer has returned a verified customer ID.',
          pt: 'Adicionar um pré-requisito programático que bloqueia chamadas a lookup_order e process_refund até get_customer retornar um ID de cliente verificado.',
        },
        why: {
          en: 'Correct. Critical financial workflows need deterministic enforcement (hooks / gates). The model cannot “sometimes” skip identity verification when money is involved.',
          pt: 'Correta. Fluxos financeiros críticos exigem enforcement determinístico (hooks / gates). O modelo não pode “às vezes” pular verificação de identidade quando há dinheiro envolvido.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Enhance the system prompt to state that customer verification via get_customer is mandatory before any order operations.',
          pt: 'Melhorar o system prompt para afirmar que a verificação do cliente via get_customer é obrigatória antes de qualquer operação de pedido.',
        },
        why: {
          en: 'Incorrect here. Prompt instructions are probabilistic: the model may still skip the step under pressure, ambiguity, or conflicting cues — exactly the 12% failure mode.',
          pt: 'Incorreta neste caso. Instruções em prompt são probabilísticas: o modelo ainda pode pular o passo sob pressão, ambiguidade ou sinais conflitantes — exatamente a falha de 12%.',
        },
        howToMakeCorrect: {
          en: 'Would be stronger if the stem asked for a low-stakes guidance improvement (not refunds/identity) or explicitly said deterministic enforcement was unavailable.',
          pt: 'Ficaria mais forte se o stem pedisse melhoria de orientação em caso de baixo risco (não reembolsos/identidade) ou dissesse que enforcement determinístico não está disponível.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Add few-shot examples showing the agent always calling get_customer first, even when customers volunteer order details.',
          pt: 'Adicionar exemplos few-shot mostrando o agente sempre chamando get_customer primeiro, mesmo quando o cliente já informa detalhes do pedido.',
        },
        why: {
          en: 'Incorrect here. Few-shot improves tendencies but still relies on LLM compliance. It does not hard-block unsafe tool order.',
          pt: 'Incorreta neste caso. Few-shot melhora tendências, mas ainda depende de conformidade do LLM. Não bloqueia de forma rígida a ordem insegura de tools.',
        },
        howToMakeCorrect: {
          en: 'Could be right if the problem were inconsistent style/format of tool use and the stem asked for the best prompt-engineering first step with no hooks available.',
          pt: 'Poderia ser correta se o problema fosse inconsistência de estilo/formato no uso de tools e o stem pedisse o melhor first step de prompt engineering sem hooks disponíveis.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Implement a routing classifier that analyzes each request and enables only the subset of tools appropriate for that request type.',
          pt: 'Implementar um classificador de roteamento que analisa cada solicitação e habilita apenas o subconjunto de tools adequado àquele tipo de pedido.',
        },
        why: {
          en: 'Incorrect. Routing controls which tools exist for a turn, not the required ordering among tools that must both remain available (get_customer then lookup/refund).',
          pt: 'Incorreta. Roteamento controla quais tools existem no turno, não a ordem obrigatória entre tools que precisam continuar disponíveis (get_customer e depois lookup/refund).',
        },
        howToMakeCorrect: {
          en: 'Would fit a stem about tool overload / wrong tool families being enabled, not skipped prerequisite sequencing.',
          pt: 'Encaixaria em um stem sobre sobrecarga de tools / famílias erradas habilitadas, não sobre pré-requisito de sequência ignorado.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'When a specific tool sequence is required for critical business logic (like verifying customer identity before processing refunds), programmatic enforcement provides deterministic guarantees that prompt-based approaches cannot. Options B and C rely on probabilistic LLM compliance, which is insufficient when errors have financial consequences. Option D addresses tool availability rather than tool ordering, which is not the actual problem.',
      pt: 'Quando uma sequência específica de tools é exigida para lógica de negócio crítica (como verificar identidade antes de reembolsos), enforcement programático oferece garantias determinísticas que prompts não conseguem. B e C dependem de conformidade probabilística do LLM — insuficiente com impacto financeiro. D trata disponibilidade de tools, não a ordem de uso.',
    },
    workedExample: {
      en: 'Before: customer says “refund order 4451 for Ana Silva.” Agent skips get_customer, looks up by name, refunds the wrong Ana.\nAfter (gate): PreToolUse / prerequisite blocks lookup_order and process_refund until a verified customer_id exists from get_customer. Even if the model “wants” to skip, the runtime refuses the call and forces the safe path.',
      pt: 'Antes: cliente diz “reembolso do pedido 4451 da Ana Silva.” O agente pula get_customer, busca pelo nome e reembolsa a Ana errada.\nDepois (gate): PreToolUse / pré-requisito bloqueia lookup_order e process_refund até existir customer_id verificado de get_customer. Mesmo se o modelo “quiser” pular, o runtime recusa a chamada e força o caminho seguro.',
    },
    keyTakeaway: {
      en: 'Exam pattern: money / identity / policy-critical sequencing → programmatic hooks/gates beat prompts and few-shot.',
      pt: 'Padrão do exame: sequência crítica (dinheiro / identidade / política) → hooks/gates programáticos vencem prompts e few-shot.',
    },
    domainHint: {
      en: 'D1 · Programmatic prerequisites / hooks vs prompt guidance',
      pt: 'D1 · Pré-requisitos programáticos / hooks vs orientação por prompt',
    },
  },
  {
    id: 2,
    scenario: {
      en: 'Customer Support Resolution Agent',
      pt: 'Agente de Resolução de Suporte ao Cliente',
    },
    stem: {
      en: 'Production logs show the agent frequently calls get_customer when users ask about orders (e.g., "check my order #12345"), instead of calling lookup_order. Both tools have minimal descriptions ("Retrieves customer information" / "Retrieves order details") and accept similar identifier formats. What\'s the most effective first step to improve tool selection reliability?',
      pt: 'Logs de produção mostram que o agente frequentemente chama get_customer quando usuários perguntam sobre pedidos (ex.: "check my order #12345"), em vez de lookup_order. Ambas as tools têm descrições mínimas ("Retrieves customer information" / "Retrieves order details") e aceitam formatos de identificador semelhantes. Qual é o primeiro passo mais eficaz para melhorar a confiabilidade da seleção de tools?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5–8 examples showing order-related queries routing to lookup_order.',
          pt: 'Adicionar exemplos few-shot ao system prompt demonstrando padrões corretos de seleção, com 5–8 exemplos de consultas de pedido indo para lookup_order.',
        },
        why: {
          en: 'Incorrect as the first step. Few-shot can help later, but it adds tokens and leaves the root cause untouched: the model still cannot tell the tools apart from their descriptions.',
          pt: 'Incorreta como primeiro passo. Few-shot pode ajudar depois, mas adiciona tokens e não trata a causa raiz: o modelo ainda não distingue as tools pelas descrições.',
        },
        howToMakeCorrect: {
          en: 'Would fit if descriptions were already rich/clear and residual misrouting remained, or if the stem asked for consistency polish after descriptions were fixed.',
          pt: 'Encaixaria se as descrições já fossem ricas/claras e ainda houvesse misrouting residual, ou se o stem pedisse polimento de consistência após corrigir descrições.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Expand each tool\'s description to include input formats it handles, example queries, edge cases, and boundaries explaining when to use it versus similar tools.',
          pt: 'Expandir a descrição de cada tool com formatos de entrada, exemplos de consulta, edge cases e limites explicando quando usá-la vs tools semelhantes.',
        },
        why: {
          en: 'Correct. Tool descriptions are the primary selection signal. Minimal, overlapping descriptions are the classic root cause of get_customer vs lookup_order confusion.',
          pt: 'Correta. Descrições de tools são o sinal principal de seleção. Descrições mínimas e sobrepostas são a causa clássica da confusão get_customer vs lookup_order.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Implement a routing layer that parses user input before each turn and pre-selects the appropriate tool based on detected keywords and identifier patterns.',
          pt: 'Implementar uma camada de roteamento que analisa a entrada do usuário e pré-seleciona a tool com base em palavras-chave e padrões de identificador.',
        },
        why: {
          en: 'Incorrect as a first step. It is over-engineered, brittle (keywords), and bypasses the model’s natural language understanding when a description fix would likely suffice.',
          pt: 'Incorreta como primeiro passo. É over-engineering, frágil (keywords) e contorna o NLU do modelo quando corrigir descrições provavelmente basta.',
        },
        howToMakeCorrect: {
          en: 'Could be right in a stem where tool selection must be deterministic for compliance and description/prompt fixes already failed at scale.',
          pt: 'Poderia ser correta em um stem onde a seleção precisa ser determinística por compliance e correções de descrição/prompt já falharam em escala.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Consolidate both tools into a single lookup_entity tool that accepts any identifier and internally determines which backend to query.',
          pt: 'Consolidar ambas em uma única tool lookup_entity que aceita qualquer identificador e decide internamente qual backend consultar.',
        },
        why: {
          en: 'Incorrect as the first step. Consolidation can be a valid later architecture change, but it is more work than fixing inadequate descriptions when the stem asks for the most effective first step.',
          pt: 'Incorreta como primeiro passo. Consolidar pode ser arquitetura válida depois, mas dá mais trabalho do que corrigir descrições ruins quando o stem pede o first step mais eficaz.',
        },
        howToMakeCorrect: {
          en: 'Would fit if the stem said overlapping tools keep colliding even after excellent descriptions, and asked for a structural redesign.',
          pt: 'Encaixaria se o stem dissesse que tools sobrepostas continuam colidindo mesmo com ótimas descrições, e pedisse redesenho estrutural.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Tool descriptions are the primary mechanism LLMs use for tool selection. When descriptions are minimal, models lack the context to differentiate between similar tools. Option B directly addresses this root cause with a low-effort, high-leverage fix. Few-shot examples (A) add token overhead without fixing the underlying issue. A routing layer (C) is over-engineered. Consolidating tools (D) is valid architecturally but more effort than a "first step" when the immediate problem is inadequate descriptions.',
      pt: 'Descrições de tools são o mecanismo principal de seleção do LLM. Com descrições mínimas, o modelo não diferencia tools semelhantes. B ataca a causa raiz com baixo esforço e alto impacto. Few-shot (A) adiciona tokens sem corrigir a raiz. Roteamento (C) é over-engineering. Consolidar (D) pode ser válido, mas exige mais trabalho do que um “primeiro passo”.',
    },
    workedExample: {
      en: 'Before:\n- get_customer: “Retrieves customer information”\n- lookup_order: “Retrieves order details”\nUser: “check my order #12345” → model often picks get_customer.\n\nAfter richer descriptions:\n- lookup_order: “Use when the user mentions order #, tracking, shipment, or invoice ID. Input: order_id like #12345. Do NOT use for account profile updates.”\n- get_customer: “Use for account profile, email, address, or loyalty ID. Do NOT use when an order number is present.”\nSame query now reliably selects lookup_order.',
      pt: 'Antes:\n- get_customer: “Retrieves customer information”\n- lookup_order: “Retrieves order details”\nUsuário: “check my order #12345” → o modelo frequentemente escolhe get_customer.\n\nDepois, com descrições ricas:\n- lookup_order: “Use quando houver order #, tracking, shipment ou invoice ID. Entrada: order_id como #12345. NÃO use para atualizar perfil.”\n- get_customer: “Use para perfil, e-mail, endereço ou loyalty ID. NÃO use quando houver número de pedido.”\nA mesma query passa a selecionar lookup_order de forma confiável.',
    },
    keyTakeaway: {
      en: 'Exam pattern: ambiguous similar tools + “first step” → expand descriptions (inputs, examples, boundaries) before few-shot, routers, or merges.',
      pt: 'Padrão do exame: tools semelhantes ambíguas + “first step” → expandir descrições (inputs, exemplos, limites) antes de few-shot, routers ou merges.',
    },
    domainHint: {
      en: 'D2 · Tool descriptions as primary selection signal',
      pt: 'D2 · Descrições de tools como sinal principal de seleção',
    },
  },
  {
    id: 3,
    scenario: {
      en: 'Customer Support Resolution Agent',
      pt: 'Agente de Resolução de Suporte ao Cliente',
    },
    stem: {
      en: 'Your agent achieves 55% first-contact resolution, well below the 80% target. Logs show it escalates straightforward cases (standard damage replacements with photo evidence) while attempting to autonomously handle complex situations requiring policy exceptions. What\'s the most effective way to improve escalation calibration?',
      pt: 'Seu agente alcança 55% de resolução no primeiro contato, bem abaixo da meta de 80%. Os logs mostram que ele escala casos simples (substituições padrão de dano com foto) e tenta resolver sozinho situações complexas que exigem exceções de política. Qual é a forma mais eficaz de melhorar a calibração de escalonamento?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add explicit escalation criteria to your system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.',
          pt: 'Adicionar critérios explícitos de escalonamento ao system prompt com exemplos few-shot de quando escalar vs resolver de forma autônoma.',
        },
        why: {
          en: 'Correct. The failure mode is inverted judgment from unclear boundaries. Explicit criteria + contrastive few-shot is the proportionate first fix.',
          pt: 'Correta. O modo de falha é julgamento invertido por limites pouco claros. Critérios explícitos + few-shot contrastivo é a correção proporcional inicial.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Have the agent self-report a confidence score (1–10) before each response and automatically route requests to humans when confidence falls below a threshold.',
          pt: 'Fazer o agente reportar um score de confiança (1–10) antes de cada resposta e rotear automaticamente para humanos abaixo de um limiar.',
        },
        why: {
          en: 'Incorrect. LLM self-confidence is poorly calibrated — the agent is already overconfident on hard policy-exception cases and underconfident on easy ones.',
          pt: 'Incorreta. A auto-confiança do LLM é mal calibrada — o agente já está confiante demais nos casos difíceis de exceção e pouco confiante nos fáceis.',
        },
        howToMakeCorrect: {
          en: 'Would fit if you had an externally calibrated confidence model (validated on labeled tickets), not raw self-reported scores.',
          pt: 'Encaixaria se houvesse um modelo de confiança calibrado externamente (validado em tickets rotulados), não scores auto-reportados crus.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Deploy a separate classifier model trained on historical tickets to predict which requests need escalation before the main agent begins processing.',
          pt: 'Implantar um classificador separado treinado em tickets históricos para prever escalonamento antes do agente principal processar.',
        },
        why: {
          en: 'Incorrect as the first move. It needs labeled data and ML ops before you have tried the cheaper prompt/criteria fix the logs already point to.',
          pt: 'Incorreta como primeiro movimento. Exige dados rotulados e ML ops antes de tentar a correção mais barata de prompt/critérios que os logs já indicam.',
        },
        howToMakeCorrect: {
          en: 'Could be right after prompt criteria failed, or if the stem required pre-routing at high volume with labeled history available.',
          pt: 'Poderia ser correta depois que critérios em prompt falhassem, ou se o stem exigisse pré-roteamento em alto volume com histórico rotulado disponível.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Implement sentiment analysis to detect customer frustration levels and automatically escalate when negative sentiment exceeds a threshold.',
          pt: 'Implementar análise de sentimento para detectar frustração e escalar automaticamente quando o sentimento negativo ultrapassar um limiar.',
        },
        why: {
          en: 'Incorrect. Sentiment ≠ case complexity. A calm customer can need a policy exception; an upset customer can have a trivial replacement with photos.',
          pt: 'Incorreta. Sentimento ≠ complexidade do caso. Cliente calmo pode precisar de exceção de política; cliente irritado pode ter troca trivial com fotos.',
        },
        howToMakeCorrect: {
          en: 'Would fit a stem focused on customer experience / “customer asks for a human when frustrated,” not complexity miscalibration.',
          pt: 'Encaixaria em um stem focado em experiência / “cliente pede humano quando frustrado”, não em má calibração de complexidade.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Adding explicit escalation criteria with few-shot examples directly addresses the root cause: unclear decision boundaries. This is the proportionate first response before adding infrastructure. Option B fails because LLM self-reported confidence is poorly calibrated. Option C is over-engineered. Option D solves a different problem; sentiment doesn\'t correlate with case complexity.',
      pt: 'Critérios explícitos + few-shot atacam a causa raiz: limites de decisão pouco claros. É a resposta proporcional antes de infraestrutura. B falha porque a auto-confiança do LLM é mal calibrada. C é over-engineering. D resolve outro problema — sentimento ≠ complexidade.',
    },
    workedExample: {
      en: 'Write criteria like:\n- Resolve if: policy has a clear match AND required evidence is present (e.g., damage photo for standard replacement).\n- Escalate if: policy exception / goodwill override / conflicting policy / customer explicitly requests a human.\nThen add 2–4 few-shots: one easy resolve, one hard escalate, one “looks angry but is easy,” one “sounds calm but needs exception.” That directly fixes the inverted behavior.',
      pt: 'Escreva critérios assim:\n- Resolver se: política tem match claro E evidência necessária está presente (ex.: foto de dano para troca padrão).\n- Escalar se: exceção de política / goodwill / política conflitante / cliente pede humano.\nDepois 2–4 few-shots: um resolve fácil, um escala difícil, um “parece bravo mas é fácil”, um “parece calmo mas precisa de exceção”. Isso corrige o comportamento invertido.',
    },
    keyTakeaway: {
      en: 'Exam pattern: bad escalation calibration → explicit criteria + contrastive few-shot first; distrust raw self-confidence and sentiment proxies.',
      pt: 'Padrão do exame: má calibração de escalonamento → critérios explícitos + few-shot contrastivo primeiro; desconfie de auto-confiança crua e proxies de sentimento.',
    },
    domainHint: {
      en: 'D5 · Escalation criteria and calibration',
      pt: 'D5 · Critérios e calibração de escalonamento',
    },
  },
  {
    id: 4,
    scenario: {
      en: 'Code Generation with Claude Code',
      pt: 'Geração de Código com Claude Code',
    },
    stem: {
      en: 'You want to create a custom /review slash command that runs your team\'s standard code review checklist. This command should be available to every developer when they clone or pull the repository. Where should you create this command file?',
      pt: 'Você quer criar um slash command customizado /review que executa o checklist padrão de code review do time. Esse comando deve estar disponível para todo desenvolvedor ao clonar ou fazer pull do repositório. Onde você deve criar esse arquivo de comando?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'In the .claude/commands/ directory in the project repository',
          pt: 'No diretório .claude/commands/ dentro do repositório do projeto',
        },
        why: {
          en: 'Correct. Project-scoped commands live in `.claude/commands/`, are version-controlled, and ship to everyone on clone/pull.',
          pt: 'Correta. Comandos no escopo do projeto ficam em `.claude/commands/`, vão para o versionamento e chegam a todos no clone/pull.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'In ~/.claude/commands/ in each developer\'s home directory',
          pt: 'Em ~/.claude/commands/ no diretório home de cada desenvolvedor',
        },
        why: {
          en: 'Incorrect for team sharing. User-level commands are personal and not distributed by the repo.',
          pt: 'Incorreta para compartilhamento em time. Comandos no nível do usuário são pessoais e não vêm no repositório.',
        },
        howToMakeCorrect: {
          en: 'Would be right if the stem asked for a personal-only command that must not be shared.',
          pt: 'Seria correta se o stem pedisse um comando apenas pessoal que não deve ser compartilhado.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'In the CLAUDE.md file at the project root',
          pt: 'No arquivo CLAUDE.md na raiz do projeto',
        },
        why: {
          en: 'Incorrect. CLAUDE.md holds always-on project guidance/context, not slash-command definitions.',
          pt: 'Incorreta. CLAUDE.md guarda orientação/contexto sempre carregado do projeto, não definições de slash command.',
        },
        howToMakeCorrect: {
          en: 'Would fit a stem about documenting review standards for every session, not creating a `/review` command.',
          pt: 'Encaixaria em um stem sobre documentar padrões de review para toda sessão, não criar o comando `/review`.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'In a .claude/config.json file with a commands array',
          pt: 'Em um arquivo .claude/config.json com um array commands',
        },
        why: {
          en: 'Incorrect. That configuration mechanism does not exist for defining Claude Code slash commands.',
          pt: 'Incorreta. Esse mecanismo de configuração não existe para definir slash commands do Claude Code.',
        },
        howToMakeCorrect: {
          en: 'It would not become correct under current Claude Code conventions — the real location is `.claude/commands/`.',
          pt: 'Não se tornaria correta nas convenções atuais do Claude Code — o local real é `.claude/commands/`.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Project-scoped custom slash commands should be stored in the .claude/commands/ directory within the repository. These commands are version-controlled and automatically available to all developers when they clone or pull the repo. Option B is for personal commands. Option C is for project instructions/context. Option D describes a mechanism that doesn\'t exist.',
      pt: 'Slash commands no escopo do projeto ficam em .claude/commands/ no repositório — versionados e compartilhados no clone/pull. B é para comandos pessoais. C (CLAUDE.md) é contexto/instruções. D descreve um mecanismo que não existe.',
    },
    workedExample: {
      en: 'Create `.claude/commands/review.md` in the repo with your checklist prompt. Commit it. Teammates who pull the repo immediately get `/review` in Claude Code. Putting the same file only in `~/.claude/commands/` means only your machine has it — the stem’s “every developer” requirement fails.',
      pt: 'Crie `.claude/commands/review.md` no repo com o prompt do checklist. Faça commit. Colegas que derem pull passam a ter `/review` no Claude Code. Se o arquivo ficar só em `~/.claude/commands/`, só a sua máquina tem — falha o requisito “todo desenvolvedor”.',
    },
    keyTakeaway: {
      en: 'Exam pattern: shared team slash command → `.claude/commands/` in the project repo (not home dir, not CLAUDE.md).',
      pt: 'Padrão do exame: slash command compartilhado no time → `.claude/commands/` no repo do projeto (não home, não CLAUDE.md).',
    },
    domainHint: {
      en: 'D3 · Project vs user slash commands',
      pt: 'D3 · Slash commands de projeto vs usuário',
    },
  },
  {
    id: 5,
    scenario: {
      en: 'Code Generation with Claude Code',
      pt: 'Geração de Código com Claude Code',
    },
    stem: {
      en: 'You\'ve been assigned to restructure the team\'s monolithic application into microservices. This will involve changes across dozens of files and requires decisions about service boundaries and module dependencies. Which approach should you take?',
      pt: 'Você foi designado para reestruturar a aplicação monolítica do time em microserviços. Isso envolve dezenas de arquivos e decisões sobre limites de serviço e dependências entre módulos. Qual abordagem você deve tomar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Enter plan mode to explore the codebase, understand dependencies, and design an implementation approach before making changes.',
          pt: 'Entrar em plan mode para explorar o código, entender dependências e desenhar uma abordagem de implementação antes de alterar.',
        },
        why: {
          en: 'Correct. Large-scale, multi-file, architectural work with multiple valid designs is exactly what plan mode is for.',
          pt: 'Correta. Trabalho em larga escala, multi-arquivo e arquitetural, com vários desenhos válidos, é exatamente o caso de plan mode.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Start with direct execution and make changes incrementally, letting the implementation reveal the natural service boundaries.',
          pt: 'Começar com execução direta e mudar de forma incremental, deixando a implementação revelar os limites naturais dos serviços.',
        },
        why: {
          en: 'Incorrect. Discovering boundaries only while editing dozens of files invites costly rework and inconsistent cuts.',
          pt: 'Incorreta. Descobrir limites só enquanto edita dezenas de arquivos convida retrabalho caro e cortes inconsistentes.',
        },
        howToMakeCorrect: {
          en: 'Would fit a small, well-scoped refactor where boundaries are already known and risk is low.',
          pt: 'Encaixaria em um refactor pequeno e bem delimitado, com limites já conhecidos e baixo risco.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Use direct execution with comprehensive upfront instructions detailing exactly how each service should be structured.',
          pt: 'Usar execução direta com instruções abrangentes adiantadas detalhando exatamente como cada serviço deve ser estruturado.',
        },
        why: {
          en: 'Incorrect. It assumes you already know the right structure without exploring real dependencies in the codebase.',
          pt: 'Incorreta. Assume que você já conhece a estrutura certa sem explorar as dependências reais do código.',
        },
        howToMakeCorrect: {
          en: 'Could work if architecture was already decided and documented, and the task was only mechanical execution.',
          pt: 'Poderia funcionar se a arquitetura já estivesse decidida e documentada, e a tarefa fosse só execução mecânica.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Begin in direct execution mode and only switch to plan mode if you encounter unexpected complexity during implementation.',
          pt: 'Começar em execução direta e só mudar para plan mode se encontrar complexidade inesperada durante a implementação.',
        },
        why: {
          en: 'Incorrect. The complexity is already explicit in the stem (dozens of files + boundary decisions), so waiting to “discover” it is backwards.',
          pt: 'Incorreta. A complexidade já está explícita no stem (dezenas de arquivos + decisões de limite); esperar “descobrir” isso é inverter a lógica.',
        },
        howToMakeCorrect: {
          en: 'Would fit a stem that starts as a simple change and may grow — not one that already states architectural scale.',
          pt: 'Encaixaria em um stem que começa simples e pode crescer — não em um que já declara escala arquitetural.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Plan mode is designed for complex tasks involving large-scale changes, multiple valid approaches, and architectural decisions—exactly what monolith-to-microservices restructuring requires. It enables safe codebase exploration and design before committing to changes. Option B risks costly rework. Option C assumes you already know the right structure. Option D ignores that the complexity is already stated.',
      pt: 'Plan mode é para mudanças em larga escala, múltiplas abordagens válidas e decisões arquiteturais — exatamente monolito→microserviços. Permite explorar e desenhar antes de comprometer mudanças. B arrisca retrabalho. C assume estrutura já conhecida. D ignora complexidade já explícita.',
    },
    workedExample: {
      en: 'Plan-mode workflow: explore module graph → list candidate service cuts → note shared DB tables/circular imports → propose a migration sequence → only then edit files. Direct execution that “finds boundaries while coding” often splits the wrong seams and forces a second rewrite.',
      pt: 'Fluxo em plan mode: explorar grafo de módulos → listar cortes de serviço candidatos → notar tabelas compartilhadas/imports circulares → propor sequência de migração → só então editar. Execução direta que “acha limites enquanto codifica” costuma cortar nas costuras erradas e forçar um segundo rewrite.',
    },
    keyTakeaway: {
      en: 'Exam pattern: architectural / multi-file / multiple valid designs → plan mode first; direct execution for small, clear changes.',
      pt: 'Padrão do exame: arquitetural / multi-arquivo / vários desenhos válidos → plan mode primeiro; execução direta para mudanças pequenas e claras.',
    },
    domainHint: {
      en: 'D3 · Plan mode vs direct execution',
      pt: 'D3 · Plan mode vs execução direta',
    },
  },
  {
    id: 6,
    scenario: {
      en: 'Code Generation with Claude Code',
      pt: 'Geração de Código com Claude Code',
    },
    stem: {
      en: 'Your codebase has distinct areas with different coding conventions: React components use functional style with hooks, API handlers use async/await with specific error handling, and database models follow a repository pattern. Test files are spread throughout the codebase alongside the code they test (e.g., Button.test.tsx next to Button.tsx), and you want all tests to follow the same conventions regardless of location. What\'s the most maintainable way to ensure Claude automatically applies the correct conventions when generating code?',
      pt: 'Seu codebase tem áreas com convenções distintas: componentes React com hooks, handlers de API com async/await e tratamento de erro específico, e models de banco no padrão repository. Arquivos de teste ficam espalhados ao lado do código (ex.: Button.test.tsx ao lado de Button.tsx), e você quer que todos os testes sigam as mesmas convenções independentemente da localização. Qual é a forma mais maintainável de garantir que o Claude aplique automaticamente as convenções corretas ao gerar código?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Create rule files in .claude/rules/ with YAML frontmatter specifying glob patterns to conditionally apply conventions based on file paths',
          pt: 'Criar arquivos de regra em .claude/rules/ com YAML frontmatter especificando glob patterns para aplicar convenções conforme o caminho do arquivo',
        },
        why: {
          en: 'Correct. Path globs like `**/*.test.tsx` apply automatically wherever tests live — perfect for co-located tests across many directories.',
          pt: 'Correta. Globs como `**/*.test.tsx` aplicam automaticamente onde os testes estiverem — ideal para testes colocalizados em muitos diretórios.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Consolidate all conventions in the root CLAUDE.md file under headers for each area, relying on Claude to infer which section applies',
          pt: 'Consolidar todas as convenções no CLAUDE.md da raiz sob cabeçalhos por área, confiando que o Claude infira qual seção se aplica',
        },
        why: {
          en: 'Incorrect. Inference from headers is unreliable compared with explicit path matching, especially with co-located tests.',
          pt: 'Incorreta. Inferir a partir de cabeçalhos é pouco confiável comparado ao match explícito por path, sobretudo com testes colocalizados.',
        },
        howToMakeCorrect: {
          en: 'Might be acceptable for a tiny project with few conventions and no path-scattered rules requirement.',
          pt: 'Poderia servir em um projeto minúsculo, com poucas convenções e sem exigência de regras espalhadas por path.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Create skills in .claude/skills/ for each code type that include the relevant conventions in their SKILL.md files',
          pt: 'Criar skills em .claude/skills/ para cada tipo de código com as convenções relevantes em seus SKILL.md',
        },
        why: {
          en: 'Incorrect for “automatically.” Skills are on-demand workflows; they are not deterministically applied by file path unless invoked.',
          pt: 'Incorreta para “automaticamente.” Skills são workflows sob demanda; não são aplicadas de forma determinística por path sem invocação.',
        },
        howToMakeCorrect: {
          en: 'Would fit a stem about optional, manually invoked workflows (e.g., `/skill` for a special migration), not always-on conventions.',
          pt: 'Encaixaria em um stem sobre workflows opcionais invocados manualmente (ex.: skill de migração especial), não convenções always-on.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Place a separate CLAUDE.md file in each subdirectory containing that area\'s specific conventions',
          pt: 'Colocar um CLAUDE.md separado em cada subdiretório com as convenções específicas daquela área',
        },
        why: {
          en: 'Incorrect for tests spread everywhere. Directory-bound CLAUDE.md cannot cleanly cover `**/*.test.tsx` across the tree.',
          pt: 'Incorreta para testes espalhados. CLAUDE.md por diretório não cobre bem `**/*.test.tsx` pela árvore inteira.',
        },
        howToMakeCorrect: {
          en: 'Would fit conventions that are truly directory-local (one package folder) without cross-tree file-type rules.',
          pt: 'Encaixaria em convenções realmente locais a um diretório (um pacote), sem regras cross-tree por tipo de arquivo.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Option A is correct because .claude/rules/ with glob patterns allows conventions to be automatically applied based on file paths regardless of directory location—essential for test files spread throughout the codebase. Option B relies on inference. Option C requires manual invocation. Option D is directory-bound.',
      pt: 'A está correta porque .claude/rules/ com globs aplica convenções automaticamente pelo caminho, independentemente do diretório — essencial para testes espalhados. B depende de inferência. C exige invocação manual. D é limitado ao diretório.',
    },
    workedExample: {
      en: 'Add `.claude/rules/tests.md` with frontmatter `paths: ["**/*.test.tsx", "**/*.spec.ts"]` and your test conventions. Add separate rules for `**/components/**/*.tsx`, API handlers, and repositories. When Claude edits `src/ui/Button.test.tsx` or `src/api/orders.test.ts`, the same test rule loads automatically — no per-folder CLAUDE.md maze.',
      pt: 'Adicione `.claude/rules/tests.md` com frontmatter `paths: ["**/*.test.tsx", "**/*.spec.ts"]` e as convenções de teste. Crie rules separadas para `**/components/**/*.tsx`, handlers de API e repositories. Ao editar `src/ui/Button.test.tsx` ou `src/api/orders.test.ts`, a mesma rule de teste carrega automaticamente — sem labirinto de CLAUDE.md por pasta.',
    },
    keyTakeaway: {
      en: 'Exam pattern: same conventions by file type across folders → `.claude/rules/` + YAML path globs; skills ≠ automatic path rules.',
      pt: 'Padrão do exame: mesmas convenções por tipo de arquivo em várias pastas → `.claude/rules/` + globs YAML; skills ≠ rules automáticas por path.',
    },
    domainHint: {
      en: 'D3 · Path-scoped rules with glob patterns',
      pt: 'D3 · Rules com escopo por path / glob',
    },
  },
  {
    id: 7,
    scenario: {
      en: 'Multi-Agent Research System',
      pt: 'Sistema de Pesquisa Multi-Agente',
    },
    stem: {
      en: 'After running the system on the topic "impact of AI on creative industries," you observe that each subagent completes successfully: the web search agent finds relevant articles, the document analysis agent summarizes papers correctly, and the synthesis agent produces coherent output. However, the final reports cover only visual arts, completely missing music, writing, and film production. When you examine the coordinator\'s logs, you see it decomposed the topic into three subtasks: "AI in digital art creation," "AI in graphic design," and "AI in photography." What is the most likely root cause?',
      pt: 'Após rodar o sistema no tópico "impact of AI on creative industries", cada subagente completa com sucesso: busca encontra artigos, análise resume papers e síntese produz saída coerente. Porém os relatórios finais cobrem só artes visuais, omitindo música, escrita e cinema. Nos logs do coordenador, a decomposição foi: "AI in digital art creation," "AI in graphic design," e "AI in photography." Qual é a causa raiz mais provável?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The synthesis agent lacks instructions for identifying coverage gaps in the findings it receives from other agents.',
          pt: 'O agente de síntese carece de instruções para identificar lacunas de cobertura nos achados recebidos dos outros agentes.',
        },
        why: {
          en: 'Incorrect as the root cause. Synthesis can only work with what it was given; the logs show the gap started at decomposition.',
          pt: 'Incorreta como causa raiz. A síntese só trabalha com o que recebeu; os logs mostram que a lacuna começou na decomposição.',
        },
        howToMakeCorrect: {
          en: 'Would fit if decomposition covered all domains but synthesis silently dropped non-visual findings.',
          pt: 'Encaixaria se a decomposição cobrisse todos os domínios, mas a síntese descartasse silenciosamente achados não visuais.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The coordinator agent\'s task decomposition is too narrow, resulting in subagent assignments that don\'t cover all relevant domains of the topic.',
          pt: 'A decomposição de tarefas do coordenador é estreita demais, gerando atribuições que não cobrem todos os domínios relevantes do tópico.',
        },
        why: {
          en: 'Correct. Coordinator logs show visual-only subtasks. Subagents succeeded inside a too-narrow plan — classic decomposition coverage failure.',
          pt: 'Correta. Logs do coordenador mostram subtarefas só visuais. Subagentes tiveram sucesso dentro de um plano estreito demais — falha clássica de cobertura na decomposição.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The web search agent\'s queries are not comprehensive enough and need to be expanded to cover more creative industry sectors.',
          pt: 'As queries do agente de busca não são abrangentes o suficiente e precisam cobrir mais setores da indústria criativa.',
        },
        why: {
          en: 'Incorrect. Search was never assigned music/writing/film; expanding queries inside visual-only tasks would not recover missing domains.',
          pt: 'Incorreta. A busca nunca recebeu música/escrita/cinema; expandir queries dentro de tarefas só visuais não recupera domínios faltantes.',
        },
        howToMakeCorrect: {
          en: 'Would fit if the coordinator assigned all domains but search still returned only visual sources.',
          pt: 'Encaixaria se o coordenador tivesse atribuído todos os domínios, mas a busca ainda retornasse só fontes visuais.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The document analysis agent is filtering out sources related to non-visual creative industries due to overly restrictive relevance criteria.',
          pt: 'O agente de análise de documentos está filtrando fontes de indústrias criativas não visuais por critérios de relevância excessivamente restritivos.',
        },
        why: {
          en: 'Incorrect. Analysis never received non-visual assignments/sources to filter; blame belongs upstream at the coordinator.',
          pt: 'Incorreta. A análise nunca recebeu atribuições/fontes não visuais para filtrar; a culpa está upstream, no coordenador.',
        },
        howToMakeCorrect: {
          en: 'Would fit if non-visual docs were fetched but then dropped by overly strict relevance filters.',
          pt: 'Encaixaria se docs não visuais fossem buscados e depois descartados por filtros de relevância rígidos demais.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'The coordinator\'s logs reveal the root cause directly: it decomposed "creative industries" into only visual arts subtasks, completely omitting music, writing, and film. The subagents executed their assigned tasks correctly—the problem is what they were assigned. Options A, C, and D incorrectly blame downstream agents working correctly within scope.',
      pt: 'Os logs do coordenador revelam a causa: decompôs "creative industries" só em subtarefas de artes visuais, omitindo música, escrita e cinema. Os subagentes executaram corretamente o atribuído — o problema é a atribuição. A, C e D culpam agentes downstream corretos dentro do escopo.',
    },
    workedExample: {
      en: 'Symptom: all green checkmarks, incomplete report.\nDebug order: look at coordinator decomposition first. Here it planned only digital art / design / photography. Fix: require breadth checklist (music, writing, film, visual) + gap pass before synthesis. Do not “tune search” when search was never asked about music.',
      pt: 'Sintoma: todos os checks verdes, relatório incompleto.\nOrdem de debug: olhe primeiro a decomposição do coordenador. Aqui o plano foi só digital art / design / photography. Correção: checklist de amplitude (música, escrita, cinema, visual) + passe de lacunas antes da síntese. Não “ajuste a busca” se a busca nunca foi pedida sobre música.',
    },
    keyTakeaway: {
      en: 'Exam pattern: subagents succeed but coverage missing → blame coordinator decomposition first, not downstream agents.',
      pt: 'Padrão do exame: subagentes ok mas cobertura faltando → culpe a decomposição do coordenador primeiro, não os agentes downstream.',
    },
    domainHint: {
      en: 'D1 · Coordinator task decomposition coverage',
      pt: 'D1 · Cobertura da decomposição pelo coordenador',
    },
  },
  {
    id: 8,
    scenario: {
      en: 'Multi-Agent Research System',
      pt: 'Sistema de Pesquisa Multi-Agente',
    },
    stem: {
      en: 'The web search subagent times out while researching a complex topic. You need to design how this failure information flows back to the coordinator agent. Which error propagation approach best enables intelligent recovery?',
      pt: 'O subagente de web search dá timeout ao pesquisar um tópico complexo. Você precisa definir como essa falha flui de volta ao coordenador. Qual abordagem de propagação de erro melhor permite recuperação inteligente?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Return structured error context to the coordinator including the failure type, the attempted query, any partial results, and potential alternative approaches.',
          pt: 'Retornar ao coordenador um contexto de erro estruturado incluindo tipo de falha, query tentada, resultados parciais e abordagens alternativas.',
        },
        why: {
          en: 'Correct. Structured context lets the coordinator choose retry, alternate query, or continue with partials — intelligent recovery.',
          pt: 'Correta. Contexto estruturado permite ao coordenador escolher retry, query alternativa ou seguir com parciais — recuperação inteligente.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Implement automatic retry logic with exponential backoff within the subagent, returning a generic "search unavailable" status only after all retries are exhausted.',
          pt: 'Implementar retry automático com backoff exponencial no subagente, retornando apenas um status genérico "search unavailable" após esgotar as tentativas.',
        },
        why: {
          en: 'Incorrect as the best propagation design. Local retry can be fine, but a generic final status hides the context the coordinator needs.',
          pt: 'Incorreta como melhor desenho de propagação. Retry local pode ser ok, mas o status genérico final esconde o contexto que o coordenador precisa.',
        },
        howToMakeCorrect: {
          en: 'Closer to correct if retries stay local AND the eventual failure still returns structured metadata (not a generic string).',
          pt: 'Ficaria mais próxima se os retries fossem locais E a falha final ainda retornasse metadados estruturados (não uma string genérica).',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Catch the timeout within the subagent and return an empty result set marked as successful.',
          pt: 'Capturar o timeout no subagente e retornar um conjunto vazio marcado como sucesso.',
        },
        why: {
          en: 'Incorrect. Masking failure as success prevents recovery and risks a silently incomplete research report.',
          pt: 'Incorreta. Mascarar falha como sucesso impede recuperação e arrisca um relatório de pesquisa incompleto em silêncio.',
        },
        howToMakeCorrect: {
          en: 'Almost never correct for timeouts; empty success is only for true empty-but-valid results, which must be distinguished from access failures.',
          pt: 'Quase nunca correta para timeouts; “vazio com sucesso” só vale para resultado vazio legítimo, que deve ser distinto de falha de acesso.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Propagate the timeout exception directly to a top-level handler that terminates the entire research workflow.',
          pt: 'Propagar a exceção de timeout diretamente a um handler de topo que encerra todo o fluxo de pesquisa.',
        },
        why: {
          en: 'Incorrect. One search timeout should not kill the whole pipeline when partial progress and alternatives exist.',
          pt: 'Incorreta. Um timeout de busca não deve matar o pipeline inteiro quando há progresso parcial e alternativas.',
        },
        howToMakeCorrect: {
          en: 'Would fit only if the stem said the failed search was a hard dependency with no partial-value path.',
          pt: 'Encaixaria só se o stem dissesse que a busca falha era dependência dura, sem caminho de valor parcial.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Structured error context gives the coordinator the information it needs for intelligent recovery—retry with a modified query, try an alternative, or proceed with partial results. Option B\'s generic status hides context. Option C suppresses the error. Option D terminates unnecessarily.',
      pt: 'Contexto de erro estruturado permite recuperação inteligente: retry com query modificada, alternativa ou seguir com parciais. B esconde contexto. C mascara a falha. D encerra sem necessidade.',
    },
    workedExample: {
      en: 'Good return shape:\n`{ isError: true, errorCategory: "timeout", isRetryable: true, query: "...", partialHits: [...], alternatives: ["narrow query", "switch corpus"] }`\nCoordinator can then retry a narrower query, route to doc-analysis only, or annotate coverage gaps — instead of “search unavailable” or a hard crash.',
      pt: 'Bom formato de retorno:\n`{ isError: true, errorCategory: "timeout", isRetryable: true, query: "...", partialHits: [...], alternatives: ["narrow query", "switch corpus"] }`\nO coordenador pode retentar uma query mais estreita, ir só para análise de docs ou anotar lacunas — em vez de “search unavailable” ou crash duro.',
    },
    keyTakeaway: {
      en: 'Exam pattern: multi-agent failures → structured error context upward; never silent success; avoid whole-pipeline kill by default.',
      pt: 'Padrão do exame: falhas multi-agente → contexto de erro estruturado para cima; nunca sucesso silencioso; evite matar o pipeline inteiro por padrão.',
    },
    domainHint: {
      en: 'D5 / D2 · Structured error propagation',
      pt: 'D5 / D2 · Propagação estruturada de erros',
    },
  },
  {
    id: 9,
    scenario: {
      en: 'Multi-Agent Research System',
      pt: 'Sistema de Pesquisa Multi-Agente',
    },
    stem: {
      en: 'During testing, you observe that the synthesis agent frequently needs to verify specific claims while combining findings. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which invokes the web search agent, then re-invokes synthesis with results. This adds 2–3 round trips per task and increases latency by 40%. Your evaluation shows that 85% of these verifications are simple fact-checks (dates, names, statistics) while 15% require deeper investigation. What\'s the most effective approach to reduce overhead while maintaining system reliability?',
      pt: 'Nos testes, o agente de síntese frequentemente precisa verificar claims ao combinar achados. Hoje, a síntese devolve o controle ao coordenador, que chama web search e reinsere a síntese — 2–3 idas e voltas e +40% de latência. 85% das verificações são fact-checks simples; 15% exigem investigação mais profunda. Qual abordagem reduz overhead mantendo confiabilidade?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Give the synthesis agent a scoped verify_fact tool for simple lookups, while complex verifications continue delegating to the web search agent through the coordinator.',
          pt: 'Dar à síntese uma tool verify_fact com escopo limitado para lookups simples; verificações complexas continuam via coordenador → web search.',
        },
        why: {
          en: 'Correct. Least privilege for the common 85% case, keeping coordination for the hard 15%. Cuts latency without turning synthesis into a full searcher.',
          pt: 'Correta. Least privilege para o caso comum (85%), mantendo coordenação para o difícil (15%). Corta latência sem transformar a síntese em buscador completo.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end of its pass, which then sends them all to the web search agent at once.',
          pt: 'Fazer a síntese acumular todas as verificações e devolvê-las em lote ao coordenador no fim do passe, que então envia tudo ao web search de uma vez.',
        },
        why: {
          en: 'Incorrect. Later synthesis steps often depend on earlier verified facts; end-of-pass batching creates blocking dependencies and stalls reasoning.',
          pt: 'Incorreta. Passos posteriores da síntese costumam depender de fatos já verificados; batch no fim cria dependências bloqueantes e trava o raciocínio.',
        },
        howToMakeCorrect: {
          en: 'Would fit if verifications were independent and could safely wait until a final enrichment pass.',
          pt: 'Encaixaria se as verificações fossem independentes e pudessem esperar um passe final de enriquecimento com segurança.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Give the synthesis agent access to all web search tools so it can handle any verification need directly without round-trips through the coordinator.',
          pt: 'Dar à síntese acesso a todas as tools de web search para tratar qualquer verificação sem round-trips pelo coordenador.',
        },
        why: {
          en: 'Incorrect. Over-provisions synthesis, breaks separation of concerns, and increases tool-selection noise / misuse risk.',
          pt: 'Incorreta. Superprovisiona a síntese, quebra separação de responsabilidades e aumenta ruído/risco de mau uso de tools.',
        },
        howToMakeCorrect: {
          en: 'Would only fit if the architecture intentionally collapsed roles into one agent — opposite of the multi-agent design here.',
          pt: 'Só encaixaria se a arquitetura colapsasse papéis em um único agente — o oposto do desenho multi-agente deste stem.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Have the web search agent proactively cache extra context around each source during initial research, anticipating what the synthesis agent might need to verify.',
          pt: 'Fazer o web search cachear proativamente contexto extra em torno de cada fonte, antecipando o que a síntese poderia precisar verificar.',
        },
        why: {
          en: 'Incorrect. Speculative caching cannot reliably predict verification needs and wastes tokens/context.',
          pt: 'Incorreta. Cache especulativo não prevê bem as necessidades de verificação e desperdiça tokens/contexto.',
        },
        howToMakeCorrect: {
          en: 'Closer if the stem described a known, fixed verification checklist discoverable at fetch time — still weaker than a scoped tool.',
          pt: 'Ficaria mais próxima se o stem descrevesse um checklist fixo de verificação já conhecido na hora do fetch — ainda mais fraco que uma tool com escopo.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Option A applies least privilege by giving synthesis only what it needs for the 85% common case while preserving coordination for complex cases. Option B\'s batching creates blocking dependencies. Option C over-provisions synthesis. Option D relies on speculative caching.',
      pt: 'A aplica least privilege: só o necessário para o caso comum (85%), mantendo coordenação para o complexo. B cria dependências bloqueantes. C superprovisiona a síntese. D depende de cache especulativo.',
    },
    workedExample: {
      en: 'Give synthesis `verify_fact({ claim, expected_type: "date"|"name"|"stat" })` backed by a small lookup API.\n- “Was the paper published in 2019?” → local verify_fact (fast).\n- “What is the contested causal evidence across five studies?” → still escalate to coordinator → web search.\nResult: most round trips disappear without turning synthesis into a general researcher.',
      pt: 'Dê à síntese `verify_fact({ claim, expected_type: "date"|"name"|"stat" })` com uma API pequena de lookup.\n- “O paper foi publicado em 2019?” → verify_fact local (rápido).\n- “Qual a evidência causal contestada em cinco estudos?” → ainda escala ao coordenador → web search.\nResultado: a maioria dos round trips some sem transformar a síntese em pesquisador geral.',
    },
    keyTakeaway: {
      en: 'Exam pattern: high-frequency simple needs inside a specialist → scoped tool; keep rare complex work on the coordinator path.',
      pt: 'Padrão do exame: necessidade simples de alta frequência dentro de um especialista → tool com escopo; mantenha o complexo raro no caminho do coordenador.',
    },
    domainHint: {
      en: 'D2 · Least-privilege tool distribution',
      pt: 'D2 · Distribuição de tools com least privilege',
    },
  },
  {
    id: 10,
    scenario: {
      en: 'Claude Code for Continuous Integration',
      pt: 'Claude Code para Integração Contínua',
    },
    stem: {
      en: 'Your pipeline script runs claude "Analyze this pull request for security issues" but the job hangs indefinitely. Logs indicate Claude Code is waiting for interactive input. What\'s the correct approach to run Claude Code in an automated pipeline?',
      pt: 'Seu script de pipeline executa claude "Analyze this pull request for security issues", mas o job trava indefinidamente. Os logs indicam que o Claude Code está aguardando input interativo. Qual é a abordagem correta para rodar Claude Code em um pipeline automatizado?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add the -p flag: claude -p "Analyze this pull request for security issues"',
          pt: 'Adicionar a flag -p: claude -p "Analyze this pull request for security issues"',
        },
        why: {
          en: 'Correct. `-p` / `--print` is the documented non-interactive mode: run prompt, print to stdout, exit — what CI needs.',
          pt: 'Correta. `-p` / `--print` é o modo não interativo documentado: roda o prompt, imprime em stdout e sai — o que CI precisa.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Set the environment variable CLAUDE_HEADLESS=true before running the command',
          pt: 'Definir a variável de ambiente CLAUDE_HEADLESS=true antes de executar o comando',
        },
        why: {
          en: 'Incorrect. `CLAUDE_HEADLESS` is not a real Claude Code switch for this problem.',
          pt: 'Incorreta. `CLAUDE_HEADLESS` não é um switch real do Claude Code para este problema.',
        },
        howToMakeCorrect: {
          en: 'It would not become correct under current documented CLI flags — use `-p` instead.',
          pt: 'Não se tornaria correta com as flags documentadas atuais — use `-p`.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Redirect stdin from /dev/null: claude "Analyze this pull request for security issues" < /dev/null',
          pt: 'Redirecionar stdin de /dev/null: claude "Analyze this pull request for security issues" < /dev/null',
        },
        why: {
          en: 'Incorrect. A Unix workaround does not replace Claude Code’s required non-interactive flag/syntax.',
          pt: 'Incorreta. Workaround Unix não substitui a flag/sintaxe não interativa exigida pelo Claude Code.',
        },
        howToMakeCorrect: {
          en: 'Still not the recommended/correct approach even on Unix CI; the exam expects `-p`.',
          pt: 'Ainda assim não é a abordagem recomendada/correta mesmo em CI Unix; o exame espera `-p`.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Add the --batch flag: claude --batch "Analyze this pull request for security issues"',
          pt: 'Adicionar a flag --batch: claude --batch "Analyze this pull request for security issues"',
        },
        why: {
          en: 'Incorrect. `--batch` is not the Claude Code CLI non-interactive flag (and is easy to confuse with Message Batches API).',
          pt: 'Incorreta. `--batch` não é a flag não interativa do Claude Code CLI (e confunde fácil com a Message Batches API).',
        },
        howToMakeCorrect: {
          en: 'Would not become correct for this CLI hang; Message Batches is a different product surface.',
          pt: 'Não se tornaria correta para este hang de CLI; Message Batches é outra superfície de produto.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'The -p (or --print) flag is the documented way to run Claude Code in non-interactive mode. It processes the prompt, outputs to stdout, and exits without waiting for user input—exactly what CI/CD pipelines require. The other options reference non-existent features or inadequate workarounds.',
      pt: 'A flag -p (ou --print) é a forma documentada de rodar Claude Code em modo não interativo: processa o prompt, imprime em stdout e sai — exatamente o que CI/CD precisa. As outras opções citam features inexistentes ou workarounds inadequados.',
    },
    workedExample: {
      en: 'Broken CI step: `claude "Analyze this PR..."` → waits for a human TTY forever.\nFixed: `claude -p "Analyze this PR for security issues" --output-format json`\nOptionally add `--json-schema` so findings become machine-parseable PR comments. Remember: `-p` is CLI headless mode; Message Batches API is a separate cost/latency tradeoff (see Q11).',
      pt: 'Step de CI quebrado: `claude "Analyze this PR..."` → espera um TTY humano para sempre.\nCorrigido: `claude -p "Analyze this PR for security issues" --output-format json`\nOpcionalmente use `--json-schema` para findings virarem comentários de PR parseáveis. Lembre: `-p` é modo headless do CLI; Message Batches API é outro tradeoff de custo/latência (ver Q11).',
    },
    keyTakeaway: {
      en: 'Exam pattern: Claude Code in CI hangs → use `-p`/`--print`; ignore fake env vars and `--batch` lookalikes.',
      pt: 'Padrão do exame: Claude Code em CI trava → use `-p`/`--print`; ignore env vars falsas e lookalikes de `--batch`.',
    },
    domainHint: {
      en: 'D3 · Claude Code CLI non-interactive (-p)',
      pt: 'D3 · Claude Code CLI não interativo (-p)',
    },
  },
  {
    id: 11,
    scenario: {
      en: 'Claude Code for Continuous Integration',
      pt: 'Claude Code para Integração Contínua',
    },
    stem: {
      en: 'Your team wants to reduce API costs for automated analysis. Currently, real-time Claude calls power two workflows: (1) a blocking pre-merge check that must complete before developers can merge, and (2) a technical debt report generated overnight for review the next morning. Your manager proposes switching both to the Message Batches API for its 50% cost savings. How should you evaluate this proposal?',
      pt: 'Seu time quer reduzir custos de API na análise automatizada. Hoje, chamadas em tempo real alimentam: (1) um check bloqueante pré-merge e (2) um relatório de dívida técnica overnight. O gestor propõe migrar ambos para a Message Batches API pela economia de 50%. Como avaliar essa proposta?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Use batch processing for the technical debt reports only; keep real-time calls for pre-merge checks.',
          pt: 'Usar batch só para os relatórios de dívida técnica; manter tempo real nos checks pré-merge.',
        },
        why: {
          en: 'Correct. Batches save ~50% but may take up to 24h with no latency SLA — fine overnight, unacceptable for a merge gate.',
          pt: 'Correta. Batches economizam ~50%, mas podem levar até 24h sem SLA de latência — ok overnight, inaceitável para gate de merge.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Switch both workflows to batch processing with status polling to check for completion.',
          pt: 'Migrar ambos para batch com polling de status para verificar conclusão.',
        },
        why: {
          en: 'Incorrect. Polling does not create an SLA. Developers cannot wait on a possibly multi-hour batch for merge.',
          pt: 'Incorreta. Polling não cria SLA. Desenvolvedores não podem esperar um batch de horas para merge.',
        },
        howToMakeCorrect: {
          en: 'Would fit only if both jobs were latency-tolerant — which the pre-merge check is not.',
          pt: 'Encaixaria só se ambos os jobs tolerassem latência — o que o check pré-merge não tolera.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Keep real-time calls for both workflows to avoid batch result ordering issues.',
          pt: 'Manter tempo real em ambos para evitar problemas de ordenação dos resultados batch.',
        },
        why: {
          en: 'Incorrect rationale. Batch results correlate via `custom_id`; ordering fear is a misconception and wastes the overnight savings.',
          pt: 'Racional incorreto. Resultados batch correlacionam via `custom_id`; medo de ordenação é equívoco e desperdiça a economia overnight.',
        },
        howToMakeCorrect: {
          en: 'Keeping both real-time could be a cost-insensitive choice, but not for the stated reason, and it ignores a clear batch fit.',
          pt: 'Manter ambos em tempo real poderia ser escolha indiferente a custo, mas não pelo motivo citado, e ignora um fit claro de batch.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Switch both to batch processing with a timeout fallback to real-time if batches take too long.',
          pt: 'Migrar ambos para batch com fallback para tempo real se o batch demorar demais.',
        },
        why: {
          en: 'Incorrect. Extra complexity for the merge path when the simple answer is: match each API to its latency needs.',
          pt: 'Incorreta. Complexidade extra no caminho de merge quando a resposta simples é: casar cada API com sua necessidade de latência.',
        },
        howToMakeCorrect: {
          en: 'Might appear in a stem that forces a single pipeline with mixed SLAs — still usually worse than splitting workloads.',
          pt: 'Poderia aparecer em um stem que forçasse um único pipeline com SLAs mistos — ainda assim costuma ser pior do que separar workloads.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'The Message Batches API offers 50% cost savings but has processing times up to 24 hours with no guaranteed latency SLA. Unsuitable for blocking pre-merge checks; ideal for overnight jobs. Option B is wrong because "often faster" isn\'t acceptable for blocking workflows. Option C reflects a misconception—results correlate via custom_id. Option D adds unnecessary complexity.',
      pt: 'Message Batches dá 50% de economia, mas pode levar até 24h sem SLA — inadequado para pré-merge bloqueante; ideal para jobs overnight. B erra porque “às vezes mais rápido” não serve a fluxos bloqueantes. C é equívoco — correlacione via custom_id. D adiciona complexidade desnecessária.',
    },
    workedExample: {
      en: 'Split by SLA:\n1) Pre-merge security/review gate → real-time Messages API (developers waiting).\n2) Nightly tech-debt digest → Message Batches, each doc/PR with a `custom_id`, poll/webhook in the morning, resubmit only failures.\nManager gets the 50% savings where they are safe, without breaking merge velocity.',
      pt: 'Separe por SLA:\n1) Gate pré-merge de security/review → Messages API em tempo real (devs esperando).\n2) Digest noturno de dívida técnica → Message Batches, cada doc/PR com `custom_id`, poll/webhook de manhã, reenviar só falhas.\nO gestor ganha os 50% onde é seguro, sem quebrar a velocidade de merge.',
    },
    keyTakeaway: {
      en: 'Exam pattern: Batches = cheaper + up to 24h / no SLA → overnight OK, blocking gates not; correlate with `custom_id`.',
      pt: 'Padrão do exame: Batches = mais barato + até 24h / sem SLA → overnight OK, gates bloqueantes não; correlacione com `custom_id`.',
    },
    domainHint: {
      en: 'D4 · Message Batches API fitness for latency',
      pt: 'D4 · Adequação da Message Batches API à latência',
    },
  },
  {
    id: 12,
    scenario: {
      en: 'Claude Code for Continuous Integration',
      pt: 'Claude Code para Integração Contínua',
    },
    stem: {
      en: 'A pull request modifies 14 files across the stock tracking module. Your single-pass review analyzing all files together produces inconsistent results: detailed feedback for some files but superficial comments for others, obvious bugs missed, and contradictory feedback—flagging a pattern as problematic in one file while approving identical code elsewhere in the same PR. How should you restructure the review?',
      pt: 'Um PR modifica 14 arquivos no módulo de stock tracking. Uma revisão em passe único sobre todos os arquivos juntos gera resultados inconsistentes: feedback detalhado em alguns, superficial em outros, bugs óbvios perdidos e feedback contraditório — marcando um padrão como problema em um arquivo e aprovando o mesmo código em outro. Como reestruturar a revisão?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.',
          pt: 'Dividir em passes focados: analisar cada arquivo individualmente para issues locais e depois um passe de integração examinando fluxo cross-file.',
        },
        why: {
          en: 'Correct. Directly attacks attention dilution: per-file depth first, then a dedicated integration pass for cross-file issues.',
          pt: 'Correta. Ataca diretamente a diluição de atenção: profundidade por arquivo primeiro, depois um passe dedicado de integração cross-file.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Require developers to split large PRs into smaller submissions of 3–4 files before the automated review runs.',
          pt: 'Exigir que desenvolvedores dividam PRs grandes em submissões de 3–4 arquivos antes da revisão automatizada.',
        },
        why: {
          en: 'Incorrect. Shifts burden to developers instead of fixing the review architecture that is failing on legitimate large PRs.',
          pt: 'Incorreta. Transfere o ônus aos desenvolvedores em vez de corrigir a arquitetura de review que falha em PRs grandes legítimos.',
        },
        howToMakeCorrect: {
          en: 'May be a useful process guideline, but not the best answer when the stem asks how to restructure the review system.',
          pt: 'Pode ser guideline de processo útil, mas não a melhor resposta quando o stem pergunta como reestruturar o sistema de review.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Switch to a higher-tier model with a larger context window to give all 14 files adequate attention in one pass.',
          pt: 'Trocar para um modelo de tier superior com janela de contexto maior para dar atenção adequada aos 14 arquivos em um passe.',
        },
        why: {
          en: 'Incorrect. Bigger context ≠ better attention quality. Models can still skim unevenly and contradict themselves inside one huge pass.',
          pt: 'Incorreta. Contexto maior ≠ melhor qualidade de atenção. O modelo ainda pode ler de forma desigual e se contradizer em um passe gigante.',
        },
        howToMakeCorrect: {
          en: 'Would fit a stem about hard context overflow truncating inputs — not inconsistent attention/contradictions.',
          pt: 'Encaixaria em um stem sobre overflow duro de contexto truncando inputs — não atenção inconsistente/contradições.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Run three independent review passes on the full PR and only flag issues that appear in at least two of the three runs.',
          pt: 'Rodar três revisões independentes no PR completo e só sinalizar issues que apareçam em pelo menos duas das três execuções.',
        },
        why: {
          en: 'Incorrect. Consensus filtering suppresses intermittently caught real bugs and multiplies cost without fixing attention dilution.',
          pt: 'Incorreta. Filtro por consenso suprime bugs reais capturados só intermitentemente e multiplica custo sem corrigir a diluição de atenção.',
        },
        howToMakeCorrect: {
          en: 'Consensus ensembles can reduce false positives in other stems, but here the stated problem is missed bugs + contradictions from one fat pass.',
          pt: 'Ensembles por consenso podem reduzir falsos positivos em outros stems, mas aqui o problema declarado é bugs perdidos + contradições de um passe gordo.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Splitting reviews into focused passes directly addresses attention dilution when processing many files at once. File-by-file analysis ensures consistent depth; a separate integration pass catches cross-file issues. Option B shifts burden to developers. Option C misunderstands that larger context windows don\'t solve attention quality. Option D would suppress intermittently caught real bugs.',
      pt: 'Passes focados atacam a diluição de atenção ao processar muitos arquivos de uma vez. Análise arquivo a arquivo garante profundidade; o passe de integração pega issues cross-file. B transfere o ônus. C confunde janela maior com qualidade de atenção. D suprime bugs reais capturados só intermitentemente.',
    },
    workedExample: {
      en: 'Restructure:\nPass 1 (local): for each of the 14 files, run a focused review prompt (null checks, authz, local invariants).\nPass 2 (integration): feed summaries + interfaces/data-flow across the stock module; look for contract mismatches and duplicated contradictory advice.\nThis yields even depth and fewer self-contradictions than one mega-prompt over all 14 files.',
      pt: 'Reestruture:\nPasse 1 (local): para cada um dos 14 arquivos, rode um prompt focado (null checks, authz, invariantes locais).\nPasse 2 (integração): alimente resumos + interfaces/fluxo de dados do módulo de stock; procure mismatches de contrato e conselhos contraditórios.\nIsso dá profundidade uniforme e menos auto-contradições do que um mega-prompt nos 14 arquivos.',
    },
    keyTakeaway: {
      en: 'Exam pattern: inconsistent multi-file review → multi-pass (local then integration); larger context is not a substitute for attention design.',
      pt: 'Padrão do exame: review multi-arquivo inconsistente → multi-passe (local depois integração); contexto maior não substitui desenho de atenção.',
    },
    domainHint: {
      en: 'D4 · Multi-pass review vs attention dilution',
      pt: 'D4 · Revisão multi-passe vs diluição de atenção',
    },
  },
];

export const QUESTIONS: Question[] = [...BASE_QUESTIONS, ...EXTRA_QUESTIONS];

export const SCENARIOS = [
  'Customer Support Resolution Agent',
  'Code Generation with Claude Code',
  'Multi-Agent Research System',
  'Claude Code for Continuous Integration',
  'Developer Productivity with Claude',
  'Structured Data Extraction',
  'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
  'Airport Operations Control Agent',
] as const;
