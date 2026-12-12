import { Question } from '../models/question.model';

/** Questões extras de treino (IDs 13+), no mesmo formato de questions.ts. */
export const EXTRA_QUESTIONS: Question[] = [
  {
    id: 13,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A coordinator that uses the Claude Agent SDK delegates a refactoring task to a code reviewer, a test generator, and a documentation writer in parallel. All three agents work from the original code. The code reviewer recommends significant changes. Once these changes are applied, the tests and documentation generated against the old API become invalid. Wall-clock time for the three agents\' work must also be kept as short as possible. What architectural fix prevents this?',
      pt: 'Um coordenador que usa o Claude Agent SDK delega uma tarefa de refatoração a um revisor de código, um gerador de testes e um redator de documentação, em paralelo. Os três agentes trabalham a partir do código original. O revisor de código recomenda mudanças significativas. Depois que elas são aplicadas, os testes e a documentação gerados com base na API antiga ficam inválidos. O tempo total de execução (wall-clock) do trabalho dos três agentes também precisa ser o mais curto possível. Qual correção arquitetural impede isso?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Instruct the coordinator to always run the three agents strictly one at a time, in sequence, regardless of whether their tasks actually depend on each other.',
          pt: 'Instruir o coordenador a sempre executar os três agentes estritamente um por vez, em sequência, independentemente de as tarefas realmente dependerem umas das outras.',
        },
        why: {
          en: 'Incorrect. Always-sequential execution takes longer than the dependencies require, which the scenario rules out. The test generator and documentation writer do not depend on each other, so they can run in parallel after the code reviewer completes. Parallelize independent tasks while respecting real dependencies.',
          pt: 'Incorreta. A execução sempre sequencial demora mais do que as dependências exigem, e o cenário descarta isso. O gerador de testes e o redator de documentação não dependem um do outro, então podem rodar em paralelo depois que o revisor terminar. Paralelize tarefas independentes, respeitando as dependências reais.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the three tasks formed a true dependency chain (each one needing the previous output) and wall-clock time were not a constraint.',
          pt: 'Ficaria correta se as três tarefas formassem uma cadeia de dependências reais (cada uma precisando da saída da anterior) e o tempo total não fosse uma restrição.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Let all three agents finish, then check that tests and documentation match the final code.',
          pt: 'Deixar os três agentes terminarem e, depois, verificar se os testes e a documentação correspondem ao código final.',
        },
        why: {
          en: 'Incorrect. Post-hoc validation detects the problem but does not prevent it. The tests and documentation must be rewritten entirely, wasting the initial parallel execution. The correct fix is to order the dependencies properly from the start.',
          pt: 'Incorreta. A validação posterior detecta o problema, mas não o impede. Testes e documentação precisariam ser reescritos por completo, desperdiçando a execução paralela inicial. A correção certa é ordenar as dependências desde o início.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the stem asked for detection rather than prevention, for example a final consistency check in a pipeline where rework is acceptable.',
          pt: 'Ficaria correta se o enunciado pedisse detecção em vez de prevenção, por exemplo uma verificação final de consistência em um pipeline onde retrabalho é aceitável.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Run the code reviewer first, then the test generator and documentation writer in parallel on the reviewed code.',
          pt: 'Executar primeiro o revisor de código e, depois, o gerador de testes e o redator de documentação em paralelo, sobre o código já revisado.',
        },
        why: {
          en: 'Correct. The code reviewer\'s output changes the code that tests and documentation must target, so the reviewer must run first. Once the reviewed code is stable, the test generator and documentation writer are independent of each other and can run in parallel. This is a hybrid pattern: sequential, then parallel.',
          pt: 'Correta. A saída do revisor altera o código que testes e documentação precisam refletir, então ele precisa rodar primeiro. Com o código revisado estável, o gerador de testes e o redator de documentação são independentes entre si e podem rodar em paralelo. É um padrão híbrido: sequencial, depois paralelo.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Have all three agents share memory so they can see each other\'s outputs in real time.',
          pt: 'Fazer os três agentes compartilharem memória para que vejam as saídas uns dos outros em tempo real.',
        },
        why: {
          en: 'Incorrect. Subagents do not share memory. This is a fundamental architectural constraint. Even if they could, real-time sharing would create race conditions and ordering dependencies that are hard to manage.',
          pt: 'Incorreta. Subagentes não compartilham memória. Essa é uma restrição arquitetural fundamental. Mesmo que pudessem, o compartilhamento em tempo real criaria condições de corrida e dependências de ordem difíceis de gerenciar.',
        },
        howToMakeCorrect: {
          en: 'Would only be a sound design in a system that shares state between agents with proper concurrency control, and even then it would not by itself fix the ordering of dependent tasks.',
          pt: 'Só seria um desenho sólido em um sistema que compartilhasse estado entre agentes com controle de concorrência adequado, e ainda assim não resolveria, sozinho, a ordem das tarefas dependentes.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'The coordinator must respect real data dependencies. The code reviewer changes the code that tests and documentation target, so it runs first. The test generator and documentation writer are independent of each other, so they run in parallel afterward. Always-sequential execution wastes wall-clock time, post-hoc validation detects stale outputs without preventing them, and subagents do not share memory.',
      pt: 'O coordenador precisa respeitar as dependências reais de dados. O revisor altera o código que testes e documentação precisam refletir, então roda primeiro. Gerador de testes e redator de documentação são independentes entre si, então rodam em paralelo depois. A execução sempre sequencial desperdiça tempo de parede (wall-clock), a validação posterior detecta saídas desatualizadas sem impedi-las, e subagentes não compartilham memória.',
    },
    workedExample: {
      en: 'Before: the coordinator launches the code reviewer, test generator, and documentation writer at the same time. The reviewer then changes the code, so the tests and docs written against the old API are invalid and must be redone, wasting the parallel run.\nAfter: the coordinator enforces the dependency. The reviewer runs first. Only when its changes are stable do the test generator and documentation writer start, in parallel, on the same final code. Nothing is generated against stale code, and the only serialized step is the one that truly depends on another.',
      pt: 'Antes: o coordenador dispara ao mesmo tempo o revisor, o gerador de testes e o redator de documentação. O revisor muda o código, então os testes e a documentação escritos sobre a API antiga ficam inválidos e precisam ser refeitos, desperdiçando a execução paralela.\nDepois: o coordenador impõe a dependência. O revisor roda primeiro. Só quando as mudanças estiverem estáveis, o gerador de testes e o redator de documentação começam, em paralelo, sobre o mesmo código final. Nada é gerado sobre código desatualizado, e a única etapa serializada é aquela que depende de outra de fato.',
    },
    keyTakeaway: {
      en: 'Exam pattern: serialize only real dependencies → producer task first (e.g., code changes), then independent consumers in parallel; blanket sequencing and post-hoc checks are both wrong.',
      pt: 'Padrão do exame: serialize só dependências reais → tarefa produtora primeiro (ex.: mudanças no código), depois consumidores independentes em paralelo; sequência total e checagem posterior estão ambas erradas.',
    },
    domainHint: {
      en: 'D1 · 1.4 Workflow enforcement and handoff',
      pt: 'D1 · 1.4 Imposição de fluxo e transferência (handoff)',
    },
  },
  {
    id: 14,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'The platform team\'s automated code review runs three specialist subagents under a coordinator: one for security, one for style, one for test coverage. Each subagent currently posts its own findings straight to the pull request. As a result, authors see three comment sets that overlap and sometimes contradict one another. The authors have started ignoring all of them. The whole review has to finish inside the pipeline\'s ten-minute budget, and the platform team cannot change the PR comment API. Where should the merging of findings happen?',
      pt: 'A equipe de plataforma tem uma revisão automática de código que roda três subagentes especialistas sob um coordenador: um para segurança, um para estilo e um para cobertura de testes. Atualmente, cada subagente publica seus próprios achados diretamente no pull request. Como resultado, os autores veem três conjuntos de comentários que se sobrepõem e, às vezes, se contradizem. Os autores começaram a ignorar todos eles. A revisão inteira precisa terminar dentro do orçamento de dez minutos do pipeline, e a equipe de plataforma não pode alterar a API de comentários do PR. Onde a unificação dos achados deve acontecer?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Run the three subagents in sequence, pass each the earlier findings, and let it merge overlaps before posting.',
          pt: 'Executar os três subagentes em sequência, passar a cada um os achados anteriores e deixar que ele mescle as sobreposições antes de publicar.',
        },
        why: {
          en: 'Incorrect. Sequencing trades the parallel run for three round trips inside a ten-minute budget. It also spreads the merging across subagents that were built for one concern each, instead of the coordinator that already sees all three result sets.',
          pt: 'Incorreta. A sequência troca a execução paralela por três idas e voltas dentro de um orçamento de dez minutos. Ela também espalha a unificação entre subagentes criados para uma única preocupação cada, em vez de no coordenador, que já vê os três conjuntos de resultados.',
        },
        howToMakeCorrect: {
          en: 'Would fit only if each subagent needed the previous one\'s findings to do its own analysis, and the ten-minute budget were not a constraint.',
          pt: 'Serviria apenas se cada subagente precisasse dos achados do anterior para fazer a própria análise, e se o orçamento de dez minutos não fosse uma restrição.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Keep the direct posting but prefix each comment with the subagent\'s name, so the pull request\'s authors can tell which review it came from.',
          pt: 'Manter a publicação direta, mas prefixar cada comentário com o nome do subagente, para que os autores do pull request saibam de qual revisão ele veio.',
        },
        why: {
          en: 'Incorrect. Labels make the duplication visible rather than removing it. The subagents still bypass the coordinator on the way out, which breaks the hub-and-spoke rule on information routing.',
          pt: 'Incorreta. Rótulos tornam a duplicação visível, em vez de eliminá-la. Os subagentes continuam contornando o coordenador na saída, o que quebra a regra de roteamento de informação do hub-and-spoke.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the stem asked only for attribution or traceability, not for removing duplicates or contradictions.',
          pt: 'Ficaria correta se o enunciado pedisse apenas atribuição ou rastreabilidade, e não a eliminação de duplicatas ou contradições.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Have the coordinator collect the three result sets, merge and rank them, and post one unified review back to the pull request thread itself.',
          pt: 'Fazer o coordenador coletar os três conjuntos de resultados, mesclar e ordenar os achados, e publicar uma única revisão unificada na própria thread do pull request.',
        },
        why: {
          en: 'Correct. Result aggregation is a coordinator responsibility. It receives every subagent\'s output, resolves overlaps and contradictions once, and keeps the outward route through itself, which is what hub-and-spoke routing is for.',
          pt: 'Correta. A agregação de resultados é responsabilidade do coordenador. Ele recebe a saída de cada subagente, resolve sobreposições e contradições uma única vez e mantém a rota de saída passando por ele, que é justamente o objetivo do roteamento hub-and-spoke.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Add a fourth subagent, spawned by the coordinator, whose only job is to read the three comment sets after they post and delete duplicates.',
          pt: 'Adicionar um quarto subagente, criado pelo coordenador, cuja única função é ler os três conjuntos de comentários depois que forem publicados e apagar as duplicatas.',
        },
        why: {
          en: 'Incorrect. A clean-up subagent works on comments that have already reached authors and adds a hop and a context copy. The coordinator holds all three result sets before anything is posted, so the merge belongs there.',
          pt: 'Incorreta. Um subagente de limpeza atua sobre comentários que já chegaram aos autores e adiciona um salto e uma cópia de contexto. O coordenador já tem os três conjuntos de resultados antes de qualquer publicação, então a unificação pertence a ele.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the duplicates came from an external source after posting, where cleanup is the only available step and prevention is not possible.',
          pt: 'Ficaria correta se as duplicatas viessem de uma fonte externa após a publicação, onde a limpeza fosse o único passo disponível e a prevenção não fosse possível.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'In a hub-and-spoke system, the coordinator owns result aggregation and information routing. Subagents return their findings to it, and it produces the single unified output. Sequencing breaks the time budget, labels leave the duplication in place, and a clean-up agent acts too late, after authors have already seen the noise.',
      pt: 'Em um sistema hub-and-spoke, o coordenador é dono da agregação de resultados e do roteamento de informação. Os subagentes devolvem seus achados a ele, e ele produz a saída única e unificada. A sequência estoura o orçamento de tempo, os rótulos mantêm a duplicação, e um agente de limpeza atua tarde demais, depois que os autores já viram o ruído.',
    },
    workedExample: {
      en: 'Before: each of the three subagents posts straight to the pull request. Authors receive three overlapping and sometimes contradictory comment sets and start ignoring them all.\nAfter: the subagents return their findings to the coordinator only. It collects all three result sets, resolves overlaps and contradictions once, ranks what remains, and posts one unified review to the pull request thread. The parallel run stays inside the ten-minute budget, and the platform team never has to change the PR comment API.',
      pt: 'Antes: cada um dos três subagentes publica diretamente no pull request. Os autores recebem três conjuntos de comentários sobrepostos e, às vezes, contraditórios, e acabam ignorando todos.\nDepois: os subagentes devolvem seus achados somente ao coordenador. Ele coleta os três conjuntos, resolve sobreposições e contradições uma única vez, ordena o que sobrou e publica uma revisão unificada na thread do pull request. A execução paralela continua dentro dos dez minutos, e a equipe nunca precisa alterar a API de comentários do PR.',
    },
    keyTakeaway: {
      en: 'Exam pattern: parallel subagents with overlapping output → the coordinator aggregates once, before anything reaches the outside; in hub-and-spoke, outputs return to the hub, not straight to the world.',
      pt: 'Padrão do exame: subagentes paralelos com saídas sobrepostas → o coordenador agrega uma vez, antes de qualquer coisa chegar ao lado de fora; no hub-and-spoke, as saídas voltam ao hub, não vão direto ao destino final.',
    },
    domainHint: {
      en: 'D1 · 1.2 Multi-agent orchestration',
      pt: 'D1 · 1.2 Orquestração multiagente',
    },
  },
  {
    id: 15,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer-tool agent working in a version-controlled project has two guardrails: a PreToolUse hook blocking file writes outside the project directory (enforced 100% of the time), and a system prompt instruction “Always create a backup before overwriting existing files” (followed 88% of the time). Writes outside the project directory cannot be undone, every overwritten file is restorable from version control, and each hook costs time to maintain. The team can afford to maintain only one hook. A senior engineer wants all guardrails converted to hooks for consistency. What is the correct assessment?',
      pt: 'Um agente de ferramenta para desenvolvedores, trabalhando em um projeto versionado, tem duas salvaguardas: um hook PreToolUse que bloqueia escritas de arquivos fora do diretório do projeto (aplicado 100% das vezes), e uma instrução no system prompt, “Sempre crie um backup antes de sobrescrever arquivos existentes” (seguida em 88% das vezes). Escritas fora do diretório do projeto não podem ser desfeitas, todo arquivo sobrescrito pode ser restaurado pelo controle de versão, e cada hook custa tempo de manutenção. A equipe só pode manter um hook. Um engenheiro sênior quer converter todas as salvaguardas em hooks, por consistência. Qual é a avaliação correta?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The senior engineer is correct: every guardrail, including the recoverable backup rule, should be converted to a deterministic hook for maximum reliability.',
          pt: 'O engenheiro sênior está certo: toda salvaguarda, inclusive a regra de backup, que é recuperável, deve virar um hook determinístico para máxima confiabilidade.',
        },
        why: {
          en: 'Incorrect. The team can maintain only one hook, and a missed backup in a version-controlled project is restorable, so the one hook belongs on the irreversible rule. Converting every guardrail trades maintenance the question says the team cannot afford for reliability it does not need.',
          pt: 'Incorreta. A equipe só consegue manter um hook, e um backup perdido em um projeto versionado é restaurável, então o único hook deve ficar na regra irreversível. Converter todas as salvaguardas troca uma manutenção que a equipe não pode arcar por uma confiabilidade que não é necessária.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if overwritten files could not be restored, for example outside version control, and the team could afford to maintain a second hook.',
          pt: 'Ficaria correta se arquivos sobrescritos não pudessem ser restaurados, por exemplo fora do controle de versão, e se a equipe pudesse manter um segundo hook.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The directory restriction is rightly a hook, while the backup instruction can stay a prompt because a missed backup is recoverable.',
          pt: 'A restrição de diretório está certa como hook, enquanto a instrução de backup pode continuar como prompt, porque um backup perdido é recuperável.',
        },
        why: {
          en: 'Correct. The guardrail strategy should match the severity of the consequence. Writing outside the project directory could damage the host system, so it demands deterministic enforcement via a hook. Missing a backup is inconvenient but recoverable, since files are in version control. The 88% compliance rate from the prompt is acceptable for a non-critical best practice.',
          pt: 'Correta. A estratégia de salvaguardas deve acompanhar a gravidade da consequência. Escrever fora do diretório do projeto pode danificar o sistema hospedeiro, então exige aplicação determinística via hook. Esquecer um backup é inconveniente, mas recuperável, já que os arquivos estão no controle de versão. Os 88% de conformidade do prompt são aceitáveis para uma boa prática não crítica.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The backup instruction should be converted to a hook, because a 12% failure rate on any stated guardrail is too high to leave to the prompt.',
          pt: 'A instrução de backup deve virar um hook, porque uma taxa de falha de 12% em qualquer salvaguarda declarada é alta demais para deixar no prompt.',
        },
        why: {
          en: 'Incorrect. Converting the backup rule needs a second hook the team cannot maintain, and a missed backup in a version-controlled project is restorable. The 12% matters where the damage would last, and here it does not.',
          pt: 'Incorreta. Converter a regra de backup exige um segundo hook que a equipe não consegue manter, e um backup perdido em um projeto versionado é restaurável. Os 12% importam onde o dano seria duradouro, e aqui não é o caso.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the team could maintain a second hook and missed backups could not be recovered, making the 12% failure rate a lasting risk.',
          pt: 'Ficaria correta se a equipe pudesse manter um segundo hook e os backups perdidos não pudessem ser recuperados, tornando os 12% de falha um risco duradouro.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Both guardrails should be prompt instructions, since one enforcement mechanism is simpler to maintain than a mix of hooks and prompt rules.',
          pt: 'As duas salvaguardas devem ser instruções de prompt, já que um único mecanismo de aplicação é mais simples de manter do que uma mistura de hooks e regras de prompt.',
        },
        why: {
          en: 'Incorrect. Prompt instructions for the directory restriction would have a non-zero failure rate for a safety-critical boundary. Writing outside the project directory could cause system damage. Safety-critical requirements must use deterministic hooks, not probabilistic prompts.',
          pt: 'Incorreta. Instruções de prompt para a restrição de diretório teriam uma taxa de falha diferente de zero em um limite crítico para a segurança. Escrever fora do diretório do projeto pode causar danos ao sistema. Requisitos críticos para a segurança devem usar hooks determinísticos, e não prompts probabilísticos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the directory restriction were not safety-critical, for example a style preference about where files are placed.',
          pt: 'Ficaria correta apenas se a restrição de diretório não fosse crítica para a segurança, por exemplo uma preferência de estilo sobre onde os arquivos ficam.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Match enforcement to the severity of the consequence. The directory restriction protects the host system and cannot be undone, so it must be a deterministic PreToolUse hook. The backup rule is a best practice whose misses are recoverable from version control, so the team\'s single hook budget belongs on the directory restriction, and the prompt can carry the backup rule at 88% compliance.',
      pt: 'Ajuste a aplicação à gravidade da consequência. A restrição de diretório protege o sistema hospedeiro e não pode ser desfeita, então precisa ser um hook PreToolUse determinístico. A regra de backup é uma boa prática cujas falhas são recuperáveis pelo controle de versão, então o único hook da equipe deve ficar na restrição de diretório, e o prompt pode levar a regra de backup com 88% de conformidade.',
    },
    workedExample: {
      en: 'Before: the senior engineer converts both guardrails to hooks for consistency. The team can maintain only one, so the backup hook goes unmaintained, or the team spends its budget on upkeep instead of on the rule that cannot be undone.\nAfter: the PreToolUse hook blocks 100% of writes outside the project directory, which matters because that damage cannot be undone. The backup instruction stays in the system prompt. It is followed 88% of the time, and a missed backup is recovered from version control. The one hook goes where an irreversible failure would sit.',
      pt: 'Antes: o engenheiro sênior converte as duas salvaguardas em hooks, por consistência. A equipe só consegue manter um, então o hook de backup fica sem manutenção, ou o orçamento de manutenção é gasto ali, em vez de na regra que não pode ser desfeita.\nDepois: o hook PreToolUse bloqueia 100% das escritas fora do diretório do projeto, o que importa porque esse dano não pode ser desfeito. A instrução de backup continua no system prompt. Ela é seguida em 88% das vezes, e um backup esquecido é recuperado pelo controle de versão. O único hook fica onde estaria uma falha irreversível.',
    },
    keyTakeaway: {
      en: 'Exam pattern: match enforcement to consequence → irreversible or safety-critical rules get deterministic hooks; recoverable best practices can stay as prompts when the hook budget is limited.',
      pt: 'Padrão do exame: ajuste a aplicação à consequência → regras irreversíveis ou críticas para a segurança recebem hooks determinísticos; boas práticas recuperáveis podem ficar em prompts quando o orçamento de hooks é limitado.',
    },
    domainHint: {
      en: 'D1 · 1.5 Agent SDK hooks',
      pt: 'D1 · 1.5 Hooks do Agent SDK',
    },
  },
  {
    id: 16,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'The codebase-exploration agent on a developer productivity platform holds five tools: search_symbols, find_references, read_file, list_directory and get_git_blame. Sprint traces show that when a developer asks where a function is used, the agent calls search_symbols instead of find_references about one time in six. The agent chooses the other three tools correctly. The platform lead wants the misrouting gone before the agent is wired into CI. The lead will not accept extra agents or servers to run. A documentation agent calls the same five tools by name and must not need any change. What should the architect change first?',
      pt: 'O agente de exploração de código em uma plataforma de produtividade para desenvolvedores tem cinco tools: search_symbols, find_references, read_file, list_directory e get_git_blame. Traces de sprint mostram que, quando um desenvolvedor pergunta onde uma função é usada, o agente chama search_symbols em vez de find_references cerca de uma vez em seis. O agente escolhe corretamente as outras três tools. O líder da plataforma quer eliminar esse roteamento errado antes de o agente ser integrado ao CI. O líder não aceita agentes ou servidores extras para rodar. Um agente de documentação chama as mesmas cinco tools pelo nome e não pode precisar de nenhuma mudança. O que o arquiteto deve mudar primeiro?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Consolidate search_symbols and find_references into one lookup tool with a mode parameter that selects definitions or usages.',
          pt: 'Consolidar search_symbols e find_references em uma única tool de busca, com um parâmetro de modo que selecione definições ou usos.',
        },
        why: {
          en: 'Incorrect. A merged tool would break the documentation agent, which the question says calls these two by name. Consolidation earns its place when many tools share one shape and the count itself is the problem, and here the count is fine.',
          pt: 'Incorreta. Uma tool unificada quebraria o agente de documentação, que, segundo o enunciado, chama essas duas pelo nome. A consolidação se justifica quando muitas tools compartilham a mesma forma e a quantidade é o problema, e aqui a quantidade está bem.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the tool count were the real problem, with many tools sharing one shape, and the documentation agent were free to change.',
          pt: 'Ficaria correta se a quantidade de tools fosse o problema real, com muitas tools compartilhando uma mesma forma, e se o agente de documentação pudesse mudar.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Move search_symbols and find_references onto a second MCP server so the agent sees them apart from the three file tools.',
          pt: 'Mover search_symbols e find_references para um segundo servidor MCP, para que o agente as veja separadas das três tools de arquivo.',
        },
        why: {
          en: 'Incorrect. The model still sees one list of tools: a server boundary only shows as a prefix on each tool name, mcp__<server>__<tool>. The agent would face the same five tools and the same two similar descriptions, plus a server the lead does not want.',
          pt: 'Incorreta. O modelo continua vendo uma única lista de tools: a fronteira do servidor aparece apenas como prefixo no nome de cada tool, mcp__<servidor>__<tool>. O agente enfrentaria as mesmas cinco tools e as mesmas duas descrições parecidas, além de um servidor que o líder não quer.',
        },
        howToMakeCorrect: {
          en: 'Would be a real fix only if the model were shown tools grouped by server, which it is not, and the lead accepted another server to run.',
          pt: 'Seria uma correção real apenas se o modelo visse as tools agrupadas por servidor, o que não acontece, e se o líder aceitasse mais um servidor para rodar.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Split the agent into a search agent and a navigation agent holding two or three tools each, and route between them.',
          pt: 'Dividir o agente em um agente de busca e um agente de navegação, com duas ou três tools cada, e rotear entre eles.',
        },
        why: {
          en: 'Incorrect. Splitting by role targets an agent that holds too many tools, and five tools is a small set. The problem here is two overlapping descriptions, not the agent\'s size, and a second agent the lead has ruled out would not fix that.',
          pt: 'Incorreta. Dividir por papel resolve um agente com tools demais, e cinco tools é um conjunto pequeno. O problema aqui são duas descrições sobrepostas, não o tamanho do agente, e um segundo agente que o líder já descartou não resolveria isso.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the agent held many more tools (real tool overload), so that splitting by role cut the count to a manageable scope.',
          pt: 'Ficaria correta se o agente tivesse bem mais tools (sobrecarga real), de modo que dividir por papel reduzisse a quantidade a um escopo gerenciável.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Rewrite the search_symbols and find_references descriptions so each states its question and when to use the other.',
          pt: 'Reescrever as descrições de search_symbols e find_references para que cada uma diga qual pergunta responde e quando usar a outra.',
        },
        why: {
          en: 'Correct. Five tools is well within the range where descriptions carry the decision, so a confusion between two of them is a description problem, not a count problem. Sharper descriptions fix the misrouting without adding an agent or a server.',
          pt: 'Correta. Cinco tools está bem dentro da faixa em que as descrições determinam a escolha, então a confusão entre duas delas é um problema de descrição, não de quantidade. Descrições mais precisas corrigem o roteamento errado sem adicionar agente nem servidor.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Count the tools before choosing the remedy. Five tools is a small set, so the misrouting is a description problem: search_symbols and find_references overlap in what they appear to do. Sharpen both descriptions so each states its question and when to use the other. This needs no new agent or server, and it keeps the tool names intact, so the documentation agent does not change.',
      pt: 'Conte as tools antes de escolher o remédio. Cinco tools é um conjunto pequeno, então o roteamento errado é um problema de descrição: search_symbols e find_references se sobrepõem no que parecem fazer. Torne as duas descrições mais precisas, para que cada uma diga qual pergunta responde e quando usar a outra. Isso não exige agente nem servidor novo e mantém os nomes das tools intactos, então o agente de documentação não muda.',
    },
    workedExample: {
      en: 'Before: the descriptions of search_symbols and find_references do not say which question each one answers. A developer asks where a function is used, and about one time in six the agent picks search_symbols.\nAfter: each description states its own question and points to the other tool for the other question. For "where is this used?", the description of find_references is now the obvious match. The agent routes the usage question correctly, and nothing else changes: no merged tool, no second server, no new agent. The documentation agent still calls both tools by name.',
      pt: 'Antes: as descrições de search_symbols e find_references não dizem qual pergunta cada uma responde. Um desenvolvedor pergunta onde uma função é usada, e cerca de uma vez em seis o agente escolhe search_symbols.\nDepois: cada descrição diz qual pergunta responde e aponta a outra tool para a outra pergunta. Para "onde esta função é usada?", a descrição de find_references passa a ser a correspondência óbvia. O agente roteia a pergunta de uso corretamente, e nada mais muda: sem tool unificada, sem segundo servidor, sem agente novo. O agente de documentação continua chamando as duas tools pelo nome.',
    },
    keyTakeaway: {
      en: 'Exam pattern: confusion between two similar tools in a small set → a description problem; sharpen descriptions first, before splitting agents, merging tools, or adding servers.',
      pt: 'Padrão do exame: confusão entre duas tools parecidas em um conjunto pequeno → problema de descrição; refine as descrições primeiro, antes de dividir agentes, unificar tools ou adicionar servidores.',
    },
    domainHint: {
      en: 'D2 · 2.3 Tool distribution and tool choice',
      pt: 'D2 · 2.3 Distribuição de tools e escolha de tool',
    },
  },
  {
    id: 17,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer productivity platform has a code review agent with 18 tools. The tools cover code analysis, documentation lookup, test generation, dependency checking, security scanning, and deployment validation. Reviews are slow and the agent frequently selects the wrong tool. What is the most effective architectural change?',
      pt: 'Uma plataforma de produtividade para desenvolvedores tem um agente de revisão de código com 18 tools. As tools cobrem análise de código, consulta de documentação, geração de testes, verificação de dependências, varredura de segurança e validação de deploy. As revisões são lentas, e o agente escolhe a tool errada com frequência. Qual é a mudança arquitetural mais eficaz?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Switch tool_choice from “auto” to “any” so the model is forced to select a tool on every turn.',
          pt: 'Trocar tool_choice de “auto” para “any”, para que o modelo seja obrigado a selecionar uma tool em todo turno.',
        },
        why: {
          en: 'Incorrect. Forcing tool selection does not help when the agent cannot reliably choose among 18 options. The problem is selection accuracy due to overload, not whether the model calls a tool at all. The guide defines “any” as guaranteeing that a tool is called, while the model still chooses which one.',
          pt: 'Incorreta. Forçar a seleção não ajuda quando o agente não consegue escolher com segurança entre 18 opções. O problema é a precisão da escolha, causada pela sobrecarga, e não se o modelo chama alguma tool. O guia define “any” como a garantia de que uma tool será chamada, mas o modelo continua escolhendo qual.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the agent often replied with plain text instead of calling any tool, since “any” guarantees that a tool is called.',
          pt: 'Ficaria correta se o agente costumasse responder com texto puro em vez de chamar tool alguma, já que “any” garante que uma tool será chamada.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Implement a routing classifier that pre-selects the appropriate tool before each agent turn.',
          pt: 'Implementar um classificador de roteamento que pré-seleciona a tool adequada antes de cada turno do agente.',
        },
        why: {
          en: 'Incorrect. A routing classifier adds infrastructure complexity and bypasses the model\'s own natural language understanding. The root cause is too many tools in one agent, not inadequate routing. The guide\'s own sample questions also treat a routing layer as over-engineered for this kind of problem.',
          pt: 'Incorreta. Um classificador de roteamento adiciona complexidade de infraestrutura e contorna a compreensão de linguagem natural do próprio modelo. A causa raiz são tools demais em um único agente, e não um roteamento inadequado. As questões de exemplo do guia também tratam uma camada de roteamento como excesso de engenharia para esse tipo de problema.',
        },
        howToMakeCorrect: {
          en: 'Would be a reasonable step only after the tools were already scoped by role, if the agent still picked the wrong one for requests whose intent the model could not read.',
          pt: 'Seria um passo razoável apenas depois que as tools já estivessem separadas por papel, se o agente ainda escolhesse a errada em pedidos cuja intenção o modelo não conseguisse interpretar.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Rewrite all 18 tool descriptions with explicit boundaries and “use this when” guidance so the agent can tell them apart.',
          pt: 'Reescrever as 18 descrições de tools com limites explícitos e orientações “use quando”, para que o agente consiga diferenciá-las.',
        },
        why: {
          en: 'Incorrect. Better descriptions help, but they leave the decision among 18 options in place. The guide ties selection reliability to how many tools one agent holds, so scoping each agent to its role addresses the cause directly.',
          pt: 'Incorreta. Descrições melhores ajudam, mas mantêm a decisão entre 18 opções. O guia relaciona a confiabilidade da escolha à quantidade de tools que um agente tem, então restringir cada agente ao seu papel ataca a causa diretamente.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the agent already held a small, role-scoped set and the descriptions of similar tools were still ambiguous.',
          pt: 'Ficaria correta se o agente já tivesse um conjunto pequeno, restrito ao seu papel, e as descrições de tools parecidas ainda fossem ambíguas.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Split the agent into role-specific agents with 4-5 tools each, scoped to their specialisation.',
          pt: 'Dividir o agente em agentes específicos por papel, com 4 a 5 tools cada, restritos à sua especialização.',
        },
        why: {
          en: 'Correct. The guide says giving an agent too many tools degrades selection reliability by increasing decision complexity, and it says to give agents only the tools they need for their role. Separate agents for code analysis, security scanning, and test generation each keep a narrow tool set, which reduces decision complexity and stops tools from being misused outside their specialisation.',
          pt: 'Correta. O guia diz que dar tools demais a um agente degrada a confiabilidade da escolha, por aumentar a complexidade da decisão, e que cada agente deve ter apenas as tools necessárias ao seu papel. Agentes separados para análise de código, varredura de segurança e geração de testes mantêm um conjunto estreito de tools, o que reduz a complexidade da decisão e evita o uso indevido de tools fora da especialização.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'The stem is a count and role problem. One agent holds 18 tools covering six unrelated jobs, so every choice carries more decision complexity, and the wrong picks follow from that. The guide ties selection reliability to how many tools an agent holds and says to scope tools to each agent\'s role. Splitting into role-specific agents, each with a small tool set, addresses the cause. Forcing tool calls, adding a routing layer, and rewording descriptions each leave the 18-option decision in place.',
      pt: 'O enunciado é um problema de quantidade e de papel. Um agente tem 18 tools que cobrem seis tarefas sem relação entre si, então cada escolha exige mais complexidade de decisão, e as escolhas erradas decorrem disso. O guia relaciona a confiabilidade da escolha à quantidade de tools que um agente tem e manda restringir as tools ao papel de cada agente. Dividir em agentes por papel, cada um com seu conjunto pequeno de tools, ataca a causa. Forçar chamadas, adicionar uma camada de roteamento ou melhorar a redação deixam a decisão entre 18 opções intacta.',
    },
    workedExample: {
      en: 'Before: one code review agent holds 18 tools across code analysis, documentation lookup, test generation, dependency checking, security scanning, and deployment validation. Every turn it weighs all 18 options, and it often picks a tool from the wrong area.\nAfter: the work is split into role-specific agents. The analysis agent holds only its analysis tools, the security agent only its scanning tools, and the test agent only its generation tools. Each decision now sits among a small, relevant set, and no agent has a tool from another specialisation to misuse.',
      pt: 'Antes: um agente de revisão tem 18 tools que cobrem análise de código, consulta de documentação, geração de testes, verificação de dependências, varredura de segurança e validação de deploy. A cada turno ele pondera as 18 opções e, com frequência, escolhe uma tool de outra área.\nDepois: o trabalho é dividido em agentes por papel. O agente de análise tem só as tools de análise, o de segurança só as de varredura e o de testes só as de geração. Cada decisão passa a ser feita entre um conjunto pequeno e relevante, e nenhum agente tem uma tool de outra especialização para usar indevidamente.',
    },
    keyTakeaway: {
      en: 'Exam pattern: too many tools for one agent → degraded selection; scope tools per role across specialised agents, and do not fix it with forced calls, routers, or better wording alone.',
      pt: 'Padrão do exame: tools demais para um agente → escolha degradada; restrinja as tools por papel em agentes especializados, e não corrija só com chamadas forçadas, roteadores ou redação melhor.',
    },
    domainHint: {
      en: 'D2 · 2.3 Tool distribution and tool choice',
      pt: 'D2 · 2.3 Distribuição de tools e escolha de tool',
    },
  },
  {
    id: 18,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A team\'s agent must generate a weekly report on the first turn of each conversation by calling generate_report. With tool_choice: “auto”, the agent sometimes responds with a text summary instead. The team wants to guarantee generate_report is called on turn one while allowing normal tool selection afterwards. What is the correct configuration?',
      pt: 'O agente de uma equipe precisa gerar um relatório semanal no primeiro turno de cada conversa, chamando generate_report. Com tool_choice: “auto”, o agente às vezes responde com um resumo em texto. A equipe quer garantir que generate_report seja chamada no primeiro turno, mantendo a seleção normal de tools nos turnos seguintes. Qual é a configuração correta?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Set tool_choice to forced selection of generate_report for the first turn, then switch to “auto” for subsequent turns.',
          pt: 'Definir tool_choice como seleção forçada de generate_report no primeiro turno e, depois, trocar para “auto” nos turnos seguintes.',
        },
        why: {
          en: 'Correct. Forced selection with the specific tool name guarantees that generate_report is called on the first turn. Switching back to “auto” afterwards restores normal behavior, where the model decides whether and which tools to call. The guide lists forced selection as a way to make a specific tool run first, then process the later steps in follow-up turns.',
          pt: 'Correta. A seleção forçada com o nome específico da tool garante que generate_report seja chamada no primeiro turno. Voltar para “auto” depois restaura o comportamento normal, em que o modelo decide se e quais tools chamar. O guia lista a seleção forçada como forma de fazer uma tool específica rodar primeiro e, nos turnos seguintes, processar as etapas posteriores.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Remove all tools except generate_report from the first turn’s tool list, then add the remaining tools for subsequent turns.',
          pt: 'Remover todas as tools, exceto generate_report, da lista do primeiro turno e, depois, adicionar as demais tools nos turnos seguintes.',
        },
        why: {
          en: 'Incorrect. This would work, but changing the tool list between turns is unnecessarily complex. Forced tool_choice selection gives the same guarantee with a simpler configuration change.',
          pt: 'Incorreta. Isso funcionaria, mas alterar a lista de tools entre os turnos é desnecessariamente complexo. A seleção forçada por tool_choice dá a mesma garantia com uma mudança de configuração mais simples.',
        },
        howToMakeCorrect: {
          en: 'Would be a valid approach only if forced tool_choice were unavailable, so that limiting the tool list was the only way to constrain the first turn.',
          pt: 'Seria uma abordagem válida apenas se a seleção forçada por tool_choice não estivesse disponível, de modo que limitar a lista de tools fosse a única forma de restringir o primeiro turno.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Add a system prompt instruction stating “Always call generate_report on the first turn” and leave tool_choice on “auto”.',
          pt: 'Adicionar uma instrução no system prompt dizendo “Sempre chame generate_report no primeiro turno” e manter tool_choice em “auto”.',
        },
        why: {
          en: 'Incorrect. System prompt instructions are guidance, not enforcement. With “auto”, the model can still choose to respond with text instead of calling the tool, so this does not guarantee the mandatory first step. The guide draws the same line between prompt guidance and deterministic enforcement.',
          pt: 'Incorreta. Instruções no system prompt são orientações, não enforcement. Com “auto”, o modelo ainda pode escolher responder com texto em vez de chamar a tool, então isso não garante a etapa obrigatória. O guia faz a mesma distinção entre orientação por prompt e enforcement determinístico.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the first-turn step were only a preference, where a missed call is acceptable and no guarantee is required.',
          pt: 'Ficaria correta se a etapa do primeiro turno fosse apenas uma preferência, em que uma chamada perdida fosse aceitável e nenhuma garantia fosse exigida.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Set tool_choice to “any” on every turn of the conversation, so the agent is always obliged to call one of its available tools.',
          pt: 'Definir tool_choice como “any” em todos os turnos da conversa, para que o agente seja sempre obrigado a chamar uma das tools disponíveis.',
        },
        why: {
          en: 'Incorrect. “any” forces a tool call but does not guarantee which tool is called, so the agent could call a different tool on the first turn. Forcing tool calls on every later turn also prevents normal text responses. The guide defines “any” as: the model must call a tool, but can choose which one.',
          pt: 'Incorreta. “any” força uma chamada de tool, mas não garante qual será chamada, então o agente poderia chamar outra tool no primeiro turno. Forçar chamadas em todos os turnos seguintes também impede respostas em texto normais. O guia define “any” como: o modelo deve chamar uma tool, mas pode escolher qual.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if any available tool satisfied the first-turn requirement and text responses were never needed in the conversation.',
          pt: 'Ficaria correta se qualquer tool disponível atendesse ao requisito do primeiro turno e respostas em texto nunca fossem necessárias na conversa.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Forced selection names the exact tool, so generate_report is guaranteed on turn one. Once that turn is done, switching back to “auto” restores normal selection for the rest of the conversation. The other options either leave the first turn to the model’s choice (system prompt, “auto”), guarantee only that some tool is called (“any”), or reach the same guarantee through a harder setup (changing the tool list). Support varies by model: not every model and setting accepts forced tool use, so check the API docs for the model you use.',
      pt: 'A seleção forçada nomeia a tool exata, então generate_report é garantida no primeiro turno. Depois desse turno, voltar para “auto” restaura a seleção normal pelo resto da conversa. As outras opções deixam o primeiro turno à escolha do modelo (system prompt e “auto”), garantem apenas que alguma tool seja chamada (“any”) ou alcançam a mesma garantia por um caminho mais complicado (trocar a lista de tools). O suporte varia por modelo: nem todo modelo e configuração aceita seleção forçada, então confira a documentação da API para o modelo que você usa.',
    },
    workedExample: {
      en: 'Before: tool_choice is “auto”. In a new conversation, the agent sometimes answers with a text summary and skips generate_report, so the weekly report is missing.\nAfter: the first turn uses forced selection on generate_report. The call is guaranteed and the report is generated. The rest of the conversation runs on “auto”, so the agent can pick whichever tools each follow-up request needs.',
      pt: 'Antes: tool_choice está em “auto”. Em uma conversa nova, o agente às vezes responde com um resumo em texto e pula generate_report, então o relatório semanal fica faltando.\nDepois: o primeiro turno usa seleção forçada de generate_report. A chamada é garantida e o relatório é gerado. O restante da conversa volta para “auto”, para que o agente escolha as tools que cada pedido seguinte exigir.',
    },
    keyTakeaway: {
      en: 'Exam pattern: guarantee one specific first step → forced tool_choice on that tool, then back to “auto”; “any” guarantees a call but not which one, and prompts only advise.',
      pt: 'Padrão do exame: garantir uma etapa específica inicial → tool_choice forçado nessa tool, depois volta para “auto”; “any” garante uma chamada, mas não qual, e prompts apenas orientam.',
    },
    domainHint: {
      en: 'D2 · 2.3 Tool distribution and tool choice',
      pt: 'D2 · 2.3 Distribuição de tools e escolha de tool',
    },
  },
  {
    id: 19,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer productivity platform has a tool called analyze_content with the description “Analyses content from various sources.” Logs show the agent uses it for web scraping, document parsing, and code analysis indiscriminately, leading to poor results for each use case. Each kind of content needs its own input schema and returns a differently shaped result. The choice of processing must stay with the agent rather than with code behind the tool. What is the most effective fix?',
      pt: 'Uma plataforma de produtividade para desenvolvedores tem uma tool chamada analyze_content, com a descrição “Analisa conteúdo de várias fontes.” Os logs mostram que o agente a usa indistintamente para web scraping, parsing de documentos e análise de código, o que gera maus resultados em cada caso de uso. Cada tipo de conteúdo precisa do seu próprio schema de entrada e devolve um formato de resultado diferente. A escolha do processamento deve ficar com o agente, e não com o código por trás da tool. Qual é a correção mais eficaz?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Improve the tool description: list all supported content types, and give their expected formats.',
          pt: 'Melhorar a descrição da tool: listar todos os tipos de conteúdo suportados e indicar os formatos esperados de cada um.',
        },
        why: {
          en: 'Incorrect. A better description on a generic tool does not change the fact that its processing logic is too broad. When a tool serves multiple distinct purposes, the fix is to split it into purpose-specific tools.',
          pt: 'Incorreta. Uma descrição melhor em uma tool genérica não muda o fato de que a lógica de processamento é ampla demais. Quando uma tool atende a vários propósitos distintos, a correção é dividi-la em tools específicas.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the tool already served a single purpose and the only problem was that the agent did not know which content types it accepts.',
          pt: 'Ficaria correta se a tool já atendesse a um único propósito e o único problema fosse o agente não saber quais tipos de conteúdo ela aceita.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Implement a routing layer that inspects the input content type and dispatches to the appropriate internal processing function within analyze_content.',
          pt: 'Implementar uma camada de roteamento que inspecione o tipo de conteúdo de entrada e encaminhe para a função interna de processamento adequada dentro de analyze_content.',
        },
        why: {
          en: 'Incorrect. An internal routing layer puts the choice of processing in code behind the tool, where the scenario says it must not sit, and hides the content type distinction from the agent. Splitting into separate tools exposes that distinction through tool descriptions, so the model’s language understanding can select the right tool.',
          pt: 'Incorreta. Uma camada de roteamento interna coloca a escolha do processamento em código por trás da tool, onde o enunciado diz que ela não deve ficar, e esconde do agente a distinção entre tipos de conteúdo. Separar em tools diferentes expõe essa distinção pelas descrições, para que a compreensão de linguagem natural do modelo escolha a tool certa.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the scenario allowed the processing choice to live in code behind the tool, and the agent did not need to see the content types.',
          pt: 'Ficaria correta se o enunciado permitisse que a escolha do processamento ficasse em código por trás da tool, e se o agente não precisasse enxergar os tipos de conteúdo.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Split analyze_content into purpose-specific tools: extract_web_results, parse_document, and analyze_code, each with a narrow remit.',
          pt: 'Dividir analyze_content em tools específicas por propósito: extract_web_results, parse_document e analyze_code, cada uma com um escopo restrito.',
        },
        why: {
          en: 'Correct. Splitting replaces a generic tool with purpose-specific alternatives that each have a clear, narrow description and defined input and output contracts. Each resulting tool handles one use case well, which removes the ambiguity about when to use it. The guide uses this same pattern, renaming analyze_content to extract_web_results and splitting a generic analyze_document into purpose-specific tools.',
          pt: 'Correta. A divisão substitui uma tool genérica por alternativas específicas por propósito, cada uma com uma descrição clara e estreita e contratos de entrada e saída definidos. Cada tool resultante atende bem a um caso de uso, o que elimina a ambiguidade sobre quando usá-la. O guia usa exatamente esse padrão: renomeia analyze_content para extract_web_results e divide um analyze_document genérico em tools específicas.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Add detailed few-shot examples to the system prompt showing which types of content the tool handles well and which it does not.',
          pt: 'Adicionar exemplos few-shot detalhados ao system prompt, mostrando quais tipos de conteúdo a tool trata bem e quais não trata.',
        },
        why: {
          en: 'Incorrect. Few-shot examples add token overhead and treat the symptom. The root cause is that a single generic tool is trying to serve three distinct use cases, each requiring different processing logic.',
          pt: 'Incorreta. Exemplos few-shot aumentam o custo de tokens e tratam apenas o sintoma. A causa raiz é uma única tool genérica tentando atender a três casos de uso distintos, cada um com uma lógica de processamento própria.',
        },
        howToMakeCorrect: {
          en: 'Would be a reasonable low-effort first step if the tool already had one clear purpose and the agent only lacked examples of its boundaries.',
          pt: 'Seria um primeiro passo razoável, de baixo esforço, se a tool já tivesse um único propósito claro e o agente apenas não tivesse exemplos dos seus limites.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'The root cause is one generic tool serving three use cases with different schemas and outputs. A better description or a few examples cannot make one tool’s logic fit three jobs. Splitting it into purpose-specific tools, each with a narrow description and its own input and output contract, lets the agent choose by description, while the processing decision stays with the agent rather than with code behind the tool. Routing layers hide the distinction, and few-shot examples only mask it.',
      pt: 'A causa raiz é uma tool genérica atendendo a três casos de uso com schemas e saídas diferentes. Uma descrição melhor ou alguns exemplos não conseguem fazer uma única lógica servir a três trabalhos. Dividir em tools específicas, cada uma com descrição estreita e contrato próprio de entrada e saída, permite que o agente escolha pela descrição, e a decisão de processamento continua com o agente, e não com o código por trás da tool. Camadas de roteamento escondem a distinção, e os exemplos few-shot apenas a mascaram.',
    },
    workedExample: {
      en: 'Before: analyze_content is described as “Analyses content from various sources.” The agent sends web pages, documents, and code to the same tool. Each kind of content needs its own input schema and returns its own result shape, so the logs show poor results in every use case.\nAfter: extract_web_results takes web inputs, parse_document takes document inputs, and analyze_code takes code inputs. Each has a narrow description and its own input and output contract. The agent picks the tool whose description matches the request, and the processing decision stays with the agent.',
      pt: 'Antes: analyze_content tem a descrição “Analisa conteúdo de várias fontes.” O agente envia páginas web, documentos e código para a mesma tool. Cada tipo de conteúdo precisa do seu próprio schema de entrada e devolve um formato de resultado próprio, então os logs mostram maus resultados em todos os casos de uso.\nDepois: extract_web_results recebe entradas de web, parse_document recebe documentos e analyze_code recebe código. Cada uma tem uma descrição estreita e um contrato próprio de entrada e saída. O agente escolhe a tool cuja descrição combina com o pedido, e a decisão de processamento continua com ele.',
    },
    keyTakeaway: {
      en: 'Exam pattern: one generic tool serving distinct use cases → split into purpose-specific tools with narrow descriptions and defined contracts; a better description on the generic tool does not fix its breadth.',
      pt: 'Padrão do exame: uma tool genérica atendendo casos de uso distintos → dividir em tools específicas por propósito, com descrições estreitas e contratos definidos; uma descrição melhor na tool genérica não corrige a amplitude dela.',
    },
    domainHint: {
      en: 'D2 · 2.1 Tool interface design and boundaries',
      pt: 'D2 · 2.1 Design de interfaces de tools e limites',
    },
  },
  {
    id: 20,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer productivity platform uses an automated documentation agent. The agent must always extract metadata from source files before it generates documentation. In testing, however, it sometimes skips the metadata extraction step and produces documentation from incomplete information. What is the correct tool_choice configuration to enforce the mandatory first step?',
      pt: 'Uma plataforma de produtividade para desenvolvedores usa um agente automático de documentação. O agente deve sempre extrair metadados dos arquivos de origem antes de gerar a documentação. Nos testes, porém, ele às vezes pula a etapa de extração de metadados e produz documentação a partir de informações incompletas. Qual é a configuração correta de tool_choice para garantir a etapa obrigatória inicial?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Remove all other tools except extract_metadata from the agent’s configuration so it has no choice.',
          pt: 'Remover todas as outras tools, exceto extract_metadata, da configuração do agente, para que ele não tenha escolha.',
        },
        why: {
          en: 'Incorrect. This prevents the agent from performing any other task after metadata extraction. The agent needs documentation generation tools for the subsequent steps. Forced tool selection achieves the constraint without crippling the agent.',
          pt: 'Incorreta. Isso impede o agente de executar qualquer outra tarefa depois da extração de metadados. Ele precisa das tools de geração de documentação nas etapas seguintes. A seleção forçada alcança a restrição sem inutilizar o agente.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if extracting metadata were the agent’s entire job, so that no other tool was ever needed.',
          pt: 'Ficaria correta se extrair metadados fosse todo o trabalho do agente, de modo que nenhuma outra tool fosse necessária.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Set tool_choice to forced selection with the specific tool name extract_metadata for the first turn, then switch to “auto” for subsequent turns.',
          pt: 'Definir tool_choice como seleção forçada com o nome específico extract_metadata no primeiro turno e, depois, trocar para “auto” nos turnos seguintes.',
        },
        why: {
          en: 'Correct. Forced selection with the specific tool name, {"type": "tool", "name": "extract_metadata"}, ensures the model must call that tool. It cannot skip the step or choose a different tool. After the first turn, switching back to “auto” restores normal operation for documentation generation. The guide describes this exact pattern: forcing extract_metadata to run before the enrichment steps.',
          pt: 'Correta. A seleção forçada com o nome específico da tool, {"type": "tool", "name": "extract_metadata"}, garante que o modelo precise chamar essa tool. Ele não consegue pular a etapa nem escolher outra tool. Depois do primeiro turno, voltar para “auto” restaura a operação normal de geração da documentação. O guia descreve exatamente esse padrão: forçar extract_metadata para rodar antes das etapas de enriquecimento.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Set tool_choice to “any” so the model must call a tool, then rely on the tool description to guide it to extract_metadata first.',
          pt: 'Definir tool_choice como “any” para que o modelo precise chamar uma tool e, depois, confiar na descrição da tool para levá-lo a chamar extract_metadata primeiro.',
        },
        why: {
          en: 'Incorrect. “any” forces the model to call a tool but lets it choose which one. It may select a different tool first and still skip extract_metadata. This guarantees a tool call, but not the correct one.',
          pt: 'Incorreta. “any” obriga o modelo a chamar uma tool, mas deixa que ele escolha qual. Ele pode escolher outra tool primeiro e ainda pular extract_metadata. Isso garante uma chamada de tool, mas não a chamada correta.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if any tool at all satisfied the first step, so that only the presence of a tool call mattered and not which tool it was.',
          pt: 'Ficaria correta se qualquer tool atendesse à etapa inicial, de modo que importasse apenas haver uma chamada de tool, e não qual tool fosse chamada.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Set tool_choice to “auto” and add a system prompt instruction: “You must call extract_metadata before any other tool.”',
          pt: 'Definir tool_choice como “auto” e adicionar uma instrução no system prompt: “Você deve chamar extract_metadata antes de qualquer outra tool.”',
        },
        why: {
          en: 'Incorrect. With “auto”, the model decides whether to call a tool at all. A system prompt instruction is advisory, not enforced, so the model can still skip the step. This does not guarantee the mandatory first step.',
          pt: 'Incorreta. Com “auto”, o modelo decide se chama alguma tool. Uma instrução no system prompt é orientação, não enforcement, então o modelo ainda pode pular a etapa. Isso não garante a etapa obrigatória inicial.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if skipping the metadata step were an acceptable risk, where a prompt-level preference is enough and no guarantee is required.',
          pt: 'Ficaria correta se pular a etapa de metadados fosse um risco aceitável, em que uma preferência no prompt bastasse e nenhuma garantia fosse exigida.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Forced selection with the specific tool name guarantees the first step without removing what the agent needs. The model must call extract_metadata on the first turn, so documentation never starts from incomplete information. After that turn, switching back to “auto” lets the agent run the documentation tools normally. The other options either remove the tools the agent needs (A), guarantee only that some tool is called (C), or leave the step to the model’s choice (D). Support varies by model: not every model and setting accepts forced tool use, so check the API docs for the model you use.',
      pt: 'A seleção forçada com o nome específico da tool garante a etapa inicial sem tirar do agente o que ele precisa. O modelo deve chamar extract_metadata no primeiro turno, então a documentação nunca começa com informações incompletas. Depois desse turno, voltar para “auto” permite que o agente use as tools de documentação normalmente. As outras opções ou removem as tools de que o agente precisa (A), ou garantem apenas que alguma tool seja chamada (C), ou deixam a etapa à escolha do modelo (D). O suporte varia por modelo: nem todo modelo e configuração aceita seleção forçada, então confira a documentação da API para o modelo que você usa.',
    },
    workedExample: {
      en: 'Before: tool_choice is “auto”, so the agent decides whether to extract metadata at all. In testing it sometimes skips the step and writes documentation from incomplete information.\nAfter: the first turn uses forced selection on extract_metadata, so metadata is always extracted before any documentation is written. The following turns switch back to “auto”, so the agent can call the documentation tools it needs.',
      pt: 'Antes: tool_choice está em “auto”, então o agente decide se extrai os metadados. Nos testes, ele às vezes pula a etapa e escreve a documentação com informações incompletas.\nDepois: o primeiro turno usa seleção forçada de extract_metadata, então os metadados são sempre extraídos antes de qualquer documentação. Os turnos seguintes voltam para “auto”, para que o agente chame as tools de documentação de que precisa.',
    },
    keyTakeaway: {
      en: 'Exam pattern: a mandatory first step that must not be skipped → forced tool_choice naming that tool; “any” and prompt instructions do not guarantee the right first call.',
      pt: 'Padrão do exame: etapa inicial obrigatória que não pode ser pulada → tool_choice forçado com o nome dessa tool; “any” e instruções no prompt não garantem a primeira chamada correta.',
    },
    domainHint: {
      en: 'D2 · 2.3 Tool distribution and tool choice',
      pt: 'D2 · 2.3 Distribuição de tools e escolha de tool',
    },
  },
  {
    id: 21,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer is investigating a production bug. They know the error message “InvalidStateTransition” is logged somewhere in the codebase. However, they do not know which files contain it or where the state machine is defined. What is the correct tool sequence to locate the bug?',
      pt: 'Um desenvolvedor está investigando um bug em produção. Ele sabe que a mensagem de erro “InvalidStateTransition” é registrada em algum lugar da base de código. No entanto, não sabe quais arquivos a contêm nem onde a máquina de estados é definida. Qual é a sequência correta de tools para localizar o bug?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Grep for “InvalidStateTransition” across the codebase, then Read the matching files.',
          pt: 'Usar Grep para buscar “InvalidStateTransition” em toda a base de código e, depois, Read nos arquivos encontrados.',
        },
        why: {
          en: 'Correct. Grep searches file contents, so it finds every occurrence of the error string regardless of file name. Read then loads only the matching files to understand the surrounding code and the state machine logic. This is the minimal, targeted approach. The guide describes the same pattern: start with Grep to find entry points, then use Read to follow the flow instead of reading everything up front.',
          pt: 'Correta. O Grep busca no conteúdo dos arquivos, então encontra todas as ocorrências da mensagem de erro, independentemente do nome do arquivo. Depois, o Read carrega apenas os arquivos encontrados para entender o código ao redor e a lógica da máquina de estados. É a abordagem mínima e direcionada. O guia descreve o mesmo padrão: começar com Grep para achar os pontos de entrada e, então, usar Read para seguir o fluxo, em vez de ler tudo de início.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Use Edit to search for “InvalidStateTransition” and replace it with a more descriptive error message.',
          pt: 'Usar Edit para buscar “InvalidStateTransition” e substituí-la por uma mensagem de erro mais descritiva.',
        },
        why: {
          en: 'Incorrect. Edit is a modification tool, not a search tool. Using it to locate code is wrong, and changing the error message before understanding the bug could mask the real issue.',
          pt: 'Incorreta. O Edit é uma tool de modificação, não de busca. Usá-lo para localizar código está errado, e mudar a mensagem de erro antes de entender o bug pode mascarar o problema real.',
        },
        howToMakeCorrect: {
          en: 'Would be a valid use of Edit only after the bug is located, as a targeted change at a known spot with a unique text match.',
          pt: 'Seria um uso válido do Edit apenas depois de localizar o bug, como uma alteração pontual em um local conhecido, com um trecho de texto único.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Use Glob for “**/*state*” to find state machine files, then Read each one to search for the error message.',
          pt: 'Usar Glob com “**/*state*” para encontrar os arquivos da máquina de estados e, depois, Read em cada um para procurar a mensagem de erro.',
        },
        why: {
          en: 'Incorrect. Glob matches file paths, so it finds files with “state” in the name, but the error string could appear in files without “state” in their name. Reading every matched file also wastes context tokens on files that may not contain the error.',
          pt: 'Incorreta. O Glob casa caminhos de arquivo, então encontra arquivos com “state” no nome, mas a mensagem de erro pode estar em arquivos sem “state” no nome. Ler cada arquivo encontrado ainda desperdiça tokens de contexto com arquivos que talvez não contenham o erro.',
        },
        howToMakeCorrect: {
          en: 'Would be a sound first step if the goal were only to list state-related files by name, rather than to find where an error string appears.',
          pt: 'Seria um primeiro passo sólido se o objetivo fosse apenas listar arquivos relacionados a estado pelo nome, e não descobrir onde uma string de erro aparece.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Use Read on common file locations like src/index.ts and src/app.ts to find the error manually.',
          pt: 'Usar Read em locais comuns, como src/index.ts e src/app.ts, para encontrar o erro manualmente.',
        },
        why: {
          en: 'Incorrect. Guessing file locations is unreliable and wastes context tokens. The developer does not know where the error is defined, so a content search with Grep is needed first.',
          pt: 'Incorreta. Chutar localizações de arquivos não é confiável e desperdiça tokens de contexto. O desenvolvedor não sabe onde o erro é definido, então é preciso fazer antes uma busca de conteúdo com Grep.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the error were known to live in one of those entry files, so reading them directly would be a targeted check.',
          pt: 'Ficaria correta se o erro estivesse, de fato, em um desses arquivos de entrada, de modo que lê-los diretamente seria uma verificação direcionada.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Grep answers the question “which files contain this string?” across the whole codebase in one call. Read then examines only those files. The other options misuse a tool for the wrong job: Edit changes files rather than searching them, Glob matches file names rather than contents, and reading guessed paths is slow and wasteful. The order matters: search first, then read.',
      pt: 'O Grep responde à pergunta “quais arquivos contêm esta string?” em toda a base de código, em uma única chamada. Depois, o Read examina apenas esses arquivos. As outras opções usam uma tool para o trabalho errado: o Edit altera arquivos em vez de buscá-los, o Glob casa nomes de arquivo em vez de conteúdo, e ler caminhos chutados é lento e desperdiçador. A ordem importa: buscar primeiro, depois ler.',
    },
    workedExample: {
      en: 'Before: the developer knows the error text but not where it lives. Reading random files or guessing paths burns context on code that has nothing to do with the bug.\nAfter: Grep for “InvalidStateTransition” returns the few files that contain it, including the one that raises the error. Read then opens only those files, so the developer sees the throw site and the state machine logic around it, and the investigation stays focused.',
      pt: 'Antes: o desenvolvedor conhece o texto do erro, mas não sabe onde ele está. Ler arquivos aleatórios ou chutar caminhos consome contexto com código que não tem nada a ver com o bug.\nDepois: o Grep por “InvalidStateTransition” retorna os poucos arquivos que contêm o texto, incluindo o que lança o erro. O Read abre apenas esses arquivos, então o desenvolvedor vê o ponto em que o erro é lançado e a lógica da máquina de estados ao redor, e a investigação continua focada.',
    },
    keyTakeaway: {
      en: 'Exam pattern: know a string but not its location → Grep first for content, then Read the hits; Glob finds names, not text, and Edit is for modification.',
      pt: 'Padrão do exame: conhece a string, mas não o local → Grep primeiro para o conteúdo, depois Read nos resultados; Glob encontra nomes, não texto, e Edit serve para modificar.',
    },
    domainHint: {
      en: 'D2 · 2.5 Built-in tools',
      pt: 'D2 · 2.5 Tools integradas (built-in)',
    },
  },
  {
    id: 22,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'An agent has two tools: “analyze_content” (“Analyses content”) and “extract_web_results” (“Extracts data from web pages”). After a system prompt update added “Always analyse content before responding”, the agent started routing web-extraction tasks to “analyze_content” despite the unchanged descriptions. What is the most likely cause and fix?',
      pt: 'Um agente tem duas tools: “analyze_content” (“Analisa conteúdo”) e “extract_web_results” (“Extrai dados de páginas web”). Depois que uma atualização do system prompt acrescentou “Sempre analise o conteúdo antes de responder”, o agente passou a encaminhar tarefas de extração web para “analyze_content”, apesar de as descrições não terem mudado. Qual é a causa mais provável e a correção?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The tool descriptions need few-shot examples added to the system prompt showing when to use each tool.',
          pt: 'As descrições das tools precisam de exemplos few-shot no system prompt mostrando quando usar cada tool.',
        },
        why: {
          en: 'Incorrect. Few-shot examples add token overhead and do not address the root cause. The system prompt instruction is directly triggering the wrong tool through keyword association, and adding more content to the system prompt may compound the issue.',
          pt: 'Incorreta. Exemplos few-shot aumentam o custo de tokens e não atacam a causa raiz. A instrução do system prompt está acionando a tool errada por associação de palavras-chave, e acrescentar mais conteúdo ao system prompt pode agravar o problema.',
        },
        howToMakeCorrect: {
          en: 'Would be a sound fix if the two tool descriptions were ambiguous on their own and the system prompt contained no competing keyword.',
          pt: 'Seria uma correção sólida se as duas descrições fossem ambíguas por si só e o system prompt não tivesse nenhuma palavra-chave concorrente.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The tool descriptions have degraded over time and need to be rewritten with clearer boundaries between the two tools.',
          pt: 'As descrições das tools se degradaram com o tempo e precisam ser reescritas com limites mais claros entre as duas.',
        },
        why: {
          en: 'Incorrect. The scenario says the tool descriptions were unchanged and routing was correct before the system prompt update. The descriptions are not the root cause; the new system prompt instruction is.',
          pt: 'Incorreta. O enunciado diz que as descrições não mudaram e que o roteamento estava certo antes da atualização do system prompt. As descrições não são a causa raiz; a nova instrução do system prompt é.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if routing had already been failing before the system prompt update, showing that the descriptions were the original problem.',
          pt: 'Ficaria correta se o roteamento já estivesse falhando antes da atualização do system prompt, mostrando que as descrições eram o problema original.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The system prompt’s “analyse content” phrasing keyword-matches the analyze_content tool, so rephrase it to remove the overlap.',
          pt: 'A formulação “analise o conteúdo” do system prompt casa por palavra-chave com a tool analyze_content, então reescreva-a para eliminar a sobreposição.',
        },
        why: {
          en: 'Correct. Keyword-sensitive instructions in system prompts can create unintended tool associations that override well-written descriptions. The phrase “analyse content” matches the tool name directly, so the model favours that tool regardless of the task. The fix is to review and rephrase the system prompt after any update. The guide lists reviewing system prompts for keyword-sensitive instructions as a skill for this exact reason.',
          pt: 'Correta. Instruções sensíveis a palavras-chave no system prompt podem criar associações indesejadas com tools, que se sobrepõem a descrições bem escritas. A expressão “analise o conteúdo” casa diretamente com o nome da tool, então o modelo a prefere independentemente da tarefa. A correção é revisar e reformular o system prompt depois de qualquer atualização. O guia inclui, entre as habilidades, revisar system prompts em busca de instruções sensíveis a palavras-chave, justamente por esse motivo.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The analyze_content tool should be renamed to something less generic, such as summarize_document, to avoid all future conflicts.',
          pt: 'A tool analyze_content deveria ser renomeada para algo menos genérico, como summarize_document, para evitar todos os conflitos futuros.',
        },
        why: {
          en: 'Incorrect. Renaming is a valid longer-term improvement, but it does not address the immediate cause, which is the system prompt instruction creating a keyword match. The conflict would persist with any tool whose name overlaps with the prompt wording.',
          pt: 'Incorreta. Renomear é uma melhoria válida no longo prazo, mas não resolve a causa imediata, que é a instrução do system prompt criando uma correspondência por palavra-chave. O conflito persistiria com qualquer tool cujo nome se sobrepusesse à redação do prompt.',
        },
        howToMakeCorrect: {
          en: 'Would be a sound primary fix if the tool name were the only thing the model matched on, and the prompt wording could not be changed.',
          pt: 'Seria uma correção principal sólida se o nome da tool fosse a única coisa em que o modelo se apoiava, e a redação do prompt não pudesse ser alterada.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'Nothing in the tools changed, and routing was correct before the prompt update, so the new prompt wording is the cause. The phrase “analyse content” collides with the analyze_content tool name and pulls the model toward it on web tasks. Rephrasing the instruction removes the collision and leaves the tool design untouched. Few-shot examples add cost without removing the keyword pull, and renaming would only move the collision to a new name.',
      pt: 'Nada mudou nas tools, e o roteamento estava correto antes da atualização do prompt, então a nova redação do prompt é a causa. A expressão “analise o conteúdo” colide com o nome da tool analyze_content e puxa o modelo para ela em tarefas web. Reescrever a instrução elimina a colisão e mantém o desenho das tools. Exemplos few-shot aumentam o custo sem tirar a força da palavra-chave, e renomear apenas deslocaria a colisão para um novo nome.',
    },
    workedExample: {
      en: 'Before: the system prompt says “Always analyse content before responding.” The phrase matches the analyze_content tool name, so the model routes web-extraction tasks there, even though the tool descriptions are unchanged and clear.\nAfter: the instruction is rephrased to state the intent without the tool’s keyword, for example “Review the material before responding.” The tool descriptions stay the same, and web tasks should route back to extract_web_results.',
      pt: 'Antes: o system prompt diz “Sempre analise o conteúdo antes de responder.” A expressão casa com o nome da tool analyze_content, então o modelo encaminha tarefas de extração web para ela, mesmo com as descrições das tools inalteradas e claras.\nDepois: a instrução é reescrita para expressar a intenção sem a palavra-chave da tool, por exemplo “Revise o material antes de responder.” As descrições das tools continuam as mesmas, e as tarefas web devem voltar a ser encaminhadas para extract_web_results.',
    },
    keyTakeaway: {
      en: 'Exam pattern: a sudden routing change after a prompt update, with unchanged tool descriptions → keyword-sensitive system prompt wording; review and rephrase the prompt, not the descriptions.',
      pt: 'Padrão do exame: mudança súbita de roteamento após uma atualização do prompt, com descrições de tools inalteradas → redação do system prompt sensível a palavra-chave; revise e reformule o prompt, não as descrições.',
    },
    domainHint: {
      en: 'D2 · 2.1 Tool interface design and boundaries',
      pt: 'D2 · 2.1 Design de interfaces de tools e limites',
    },
  },
  {
    id: 23,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'Where should a team-wide MCP server configuration be placed so that it is version-controlled and shared across all developers on the project?',
      pt: 'Onde deve ficar a configuração de um servidor MCP para o time inteiro, de modo que ela seja versionada e compartilhada por todos os desenvolvedores do projeto?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'In ~/.claude.json inside each developer’s personal home directory.',
          pt: 'Em ~/.claude.json, dentro do diretório pessoal de cada desenvolvedor.',
        },
        why: {
          en: 'Incorrect. ~/.claude.json is user-scoped configuration. It is not version-controlled and must be set up separately on each developer’s machine. It suits personal or experimental servers, not team-wide integrations.',
          pt: 'Incorreta. O ~/.claude.json é uma configuração de escopo de usuário. Não é versionado e precisa ser configurado separadamente na máquina de cada desenvolvedor. Serve para servidores pessoais ou experimentais, não para integrações do time inteiro.',
        },
        howToMakeCorrect: {
          en: 'Would be correct for a personal or experimental MCP server that only one developer should use and that does not need to be shared.',
          pt: 'Ficaria correta para um servidor MCP pessoal ou experimental, que só um desenvolvedor deve usar e que não precisa ser compartilhado.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'In the project’s .mcp.json file, committed to the repository.',
          pt: 'No arquivo .mcp.json do projeto, versionado no repositório.',
        },
        why: {
          en: 'Correct. .mcp.json is project-scoped configuration that lives in the repository root. It is version-controlled and shared across all team members, which keeps tool availability consistent for the project. The guide places shared team tooling in the project-level .mcp.json, and personal or experimental servers in the user-level ~/.claude.json.',
          pt: 'Correta. O .mcp.json é uma configuração de escopo de projeto que fica na raiz do repositório. Ele é versionado e compartilhado por todos do time, o que mantém a disponibilidade de tools consistente no projeto. O guia coloca as ferramentas compartilhadas do time no .mcp.json de nível de projeto, e os servidores pessoais ou experimentais no ~/.claude.json de nível de usuário.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'In the system prompt, as an inline JSON block that defines the server connection.',
          pt: 'No system prompt, como um bloco JSON inline que define a conexão com o servidor.',
        },
        why: {
          en: 'Incorrect. System prompts are not the configuration mechanism for MCP servers. MCP servers are configured through dedicated configuration files, not embedded in prompts.',
          pt: 'Incorreta. O system prompt não é o mecanismo de configuração de servidores MCP. Eles são configurados em arquivos de configuração próprios, e não embutidos em prompts.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the question asked where to describe, in words, when the model should use the server, rather than where its connection is configured.',
          pt: 'Ficaria correta apenas se a pergunta fosse onde descrever, em texto, quando o modelo deve usar o servidor, e não onde a conexão dele é configurada.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'In environment variables exported on each developer’s own machine.',
          pt: 'Em variáveis de ambiente exportadas na máquina de cada desenvolvedor.',
        },
        why: {
          en: 'Incorrect. Environment variables are not the standard MCP configuration mechanism. MCP uses .mcp.json for project-scoped configuration and ~/.claude.json for user-scoped configuration. Environment variables still have a role inside .mcp.json, where they can supply credentials without committing secrets, but they do not replace the file.',
          pt: 'Incorreta. Variáveis de ambiente não são o mecanismo padrão de configuração do MCP. O MCP usa o .mcp.json para a configuração de escopo de projeto e o ~/.claude.json para a de escopo de usuário. As variáveis de ambiente ainda têm papel dentro do .mcp.json, onde podem fornecer credenciais sem versionar segredos, mas não substituem o arquivo.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only as the place for secrets such as tokens, which .mcp.json reads through variable expansion, and not as the place for the server configuration itself.',
          pt: 'Ficaria correta apenas como o lugar dos segredos, como tokens, que o .mcp.json lê por expansão de variáveis, e não como o lugar da própria configuração do servidor.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Team-wide MCP configuration belongs in the project’s .mcp.json, committed to the repository, so every developer who clones or pulls gets the same tool setup. User-scoped ~/.claude.json only covers one person’s machine and is not version-controlled. System prompts do not define server configuration, and environment variables supply credentials that .mcp.json references rather than replacing the file.',
      pt: 'A configuração MCP do time fica no .mcp.json do projeto, versionado no repositório, então todo desenvolvedor que clona ou puxa o repo recebe a mesma configuração de tools. O ~/.claude.json de escopo de usuário vale apenas para a máquina de uma pessoa e não é versionado. O system prompt não define a configuração do servidor, e as variáveis de ambiente fornecem credenciais que o .mcp.json referencia, sem substituir o arquivo.',
    },
    workedExample: {
      en: 'Before: one developer adds an MCP server to their personal ~/.claude.json. Teammates do not get it, the server is missing from their setups, and nothing in the repository records it.\nAfter: the server definition moves into the project’s .mcp.json and is committed. Every developer who pulls gets the same server. Credentials are read from environment variables through expansion in that file, so no secret is committed.',
      pt: 'Antes: um desenvolvedor adiciona um servidor MCP ao seu ~/.claude.json pessoal. Os colegas não o recebem, o servidor falta nas configurações deles e nada no repositório registra a existência dele.\nDepois: a definição do servidor vai para o .mcp.json do projeto e é versionada. Todo desenvolvedor que puxa o repo recebe o mesmo servidor. As credenciais são lidas de variáveis de ambiente por expansão dentro desse arquivo, então nenhum segredo é versionado.',
    },
    keyTakeaway: {
      en: 'Exam pattern: team-shared tooling → project-scoped .mcp.json committed to the repo; personal or experimental servers → user-scoped ~/.claude.json; secrets → environment variables expanded inside the config.',
      pt: 'Padrão do exame: ferramenta compartilhada do time → .mcp.json de escopo de projeto, versionado no repo; servidores pessoais ou experimentais → ~/.claude.json de escopo de usuário; segredos → variáveis de ambiente expandidas dentro da configuração.',
    },
    domainHint: {
      en: 'D2 · 2.4 MCP server integration',
      pt: 'D2 · 2.4 Integração de servidores MCP',
    },
  },
  {
    id: 24,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A team has a /deploy-check skill that verifies deployment readiness. The skill has four requirements. (1) It needs to read configuration files across the repo. (2) It needs to run bash commands to check service health. (3) It needs to produce a lengthy multi-page report without it filling the main conversation’s context. (4) It needs to never modify any source code. The skill should be available to the entire team. Which SKILL.md configuration satisfies all four requirements?',
      pt: 'Uma equipe tem uma skill /deploy-check que verifica se o deploy está pronto. A skill tem quatro requisitos. (1) Precisa ler arquivos de configuração em todo o repositório. (2) Precisa executar comandos bash para verificar a saúde dos serviços. (3) Precisa produzir um relatório extenso, de várias páginas, sem que ele encha o contexto da conversa principal. (4) Nunca pode modificar código-fonte. A skill deve estar disponível para o time inteiro. Qual configuração do SKILL.md atende aos quatro requisitos?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Place in ~/.claude/skills/ with allowed-tools: ["Read", "Grep", "Glob", "Bash", "Write"] and context: fork',
          pt: 'Colocar em ~/.claude/skills/ com allowed-tools: ["Read", "Grep", "Glob", "Bash", "Write"] e context: fork',
        },
        why: {
          en: 'Incorrect. Two problems. ~/.claude/skills/ is user-scoped, so it is not shared with the team. Including Write in allowed-tools violates the requirement that the skill must never modify source code.',
          pt: 'Incorreta. Dois problemas. ~/.claude/skills/ é de escopo de usuário, então não é compartilhada com o time. Incluir Write em allowed-tools viola o requisito de que a skill nunca pode modificar código-fonte.',
        },
        howToMakeCorrect: {
          en: 'To become correct, it would need to move to .claude/skills/ so the team shares it, and drop Write from allowed-tools.',
          pt: 'Para ficar correta, precisaria ir para .claude/skills/, para que o time a compartilhe, e remover Write de allowed-tools.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Place in .claude/skills/ with allowed-tools: ["Read", "Grep", "Glob"] and context: fork',
          pt: 'Colocar em .claude/skills/ com allowed-tools: ["Read", "Grep", "Glob"] e context: fork',
        },
        why: {
          en: 'Incorrect. This configuration excludes Bash, which is needed for running service health check commands (requirement 2). Without Bash access, the skill cannot verify that services are running and responsive.',
          pt: 'Incorreta. Essa configuração exclui Bash, que é necessário para executar os comandos de verificação de saúde dos serviços (requisito 2). Sem acesso a Bash, a skill não consegue verificar se os serviços estão no ar e respondendo.',
        },
        howToMakeCorrect: {
          en: 'To become correct, it would need Bash added to allowed-tools. The rest of the configuration (location and context: fork) already meets requirements 1, 3, and 4.',
          pt: 'Para ficar correta, bastaria incluir Bash em allowed-tools. O restante da configuração (local e context: fork) já atende aos requisitos 1, 3 e 4.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Place in .claude/skills/ with allowed-tools: ["Read", "Grep", "Glob", "Bash"]',
          pt: 'Colocar em .claude/skills/ com allowed-tools: ["Read", "Grep", "Glob", "Bash"]',
        },
        why: {
          en: 'Incorrect. This configuration is missing context: fork. Without it, the skill runs inline and the multi-page report lands in the main conversation’s context, which requirement 3 rules out.',
          pt: 'Incorreta. Essa configuração não tem context: fork. Sem ele, a skill roda inline e o relatório de várias páginas cai no contexto da conversa principal, o que o requisito 3 proíbe.',
        },
        howToMakeCorrect: {
          en: 'To become correct, it would need context: fork added. The location and allowed-tools already meet requirements 1, 2, and 4, and the team requirement.',
          pt: 'Para ficar correta, precisaria incluir context: fork. O local e o allowed-tools já atendem aos requisitos 1, 2 e 4, além do requisito de time.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Place in .claude/skills/ with allowed-tools: ["Read", "Grep", "Glob", "Bash"] and context: fork',
          pt: 'Colocar em .claude/skills/ com allowed-tools: ["Read", "Grep", "Glob", "Bash"] e context: fork',
        },
        why: {
          en: 'Correct. The skill lives in .claude/skills/, so it is version-controlled and available to the entire team (the availability requirement). allowed-tools includes Read, Grep, and Glob for reading configuration files (requirement 1) and Bash for running service health checks (requirement 2). It leaves Write and Edit out, so the skill does not pre-approve source code changes (requirement 4). context: fork isolates the lengthy report from the main conversation (requirement 3).',
          pt: 'Correta. A skill fica em .claude/skills/, então é versionada e disponível para o time inteiro (requisito de disponibilidade). allowed-tools inclui Read, Grep e Glob para ler arquivos de configuração (requisito 1) e Bash para executar as verificações de saúde dos serviços (requisito 2). Deixa Write e Edit de fora, então a skill não pré-aprova alterações em código-fonte (requisito 4). context: fork isola o relatório extenso da conversa principal (requisito 3).',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'The only option that meets all four requirements is D. It places the skill in the shared project folder, lists read and search tools plus Bash, leaves out Write and Edit, and forks the context for the report. Two caveats. First, the exam guide frames allowed-tools as restricting tool access, but current Claude Code docs say allowed-tools only pre-approves tools (no permission prompt) and does not block the others. So with Write and Edit left out, an edit would still ask for permission rather than being impossible; a hard block would use disallowed-tools. Second, Bash can still run shell commands that write files. D is the best fit among these options, not a sandbox.',
      pt: 'A única opção que atende aos quatro requisitos é a D. Ela coloca a skill na pasta compartilhada do projeto, lista ferramentas de leitura e busca mais Bash, deixa de fora Write e Edit e usa context: fork para o relatório. Duas ressalvas. Primeira: o guia de estudo apresenta o allowed-tools como restrição de acesso às tools, mas a documentação atual do Claude Code diz que ele apenas pré-aprova tools (sem pedido de permissão) e não bloqueia as demais. Assim, sem Write e Edit na lista, uma edição ainda pediria confirmação, e não seria impossível; um bloqueio definitivo usaria disallowed-tools. Segunda: Bash ainda pode executar comandos de shell que escrevem arquivos. Portanto, D é o melhor encaixe entre estas opções, não um sandbox.',
    },
    workedExample: {
      en: 'Before: the deploy check is a personal skill in ~/.claude/skills/ with Write enabled. Teammates never get it, and a run can edit source files while it checks readiness.\nAfter: the skill moves to .claude/skills/ with Read, Grep, Glob, and Bash pre-approved, plus context: fork. Every developer who pulls gets it, the health checks run without a prompt, and the long report stays out of the main conversation.',
      pt: 'Antes: a verificação de deploy é uma skill pessoal em ~/.claude/skills/, com Write pré-aprovado. Os colegas nunca a recebem, e uma execução pode editar arquivos de código sem pedir confirmação enquanto verifica a prontidão.\nDepois: a skill vai para .claude/skills/, com Read, Grep, Glob e Bash pré-aprovados, mais context: fork. Todo desenvolvedor que puxa o repo a recebe, as verificações de saúde rodam sem pedido de confirmação, e o relatório longo fica fora da conversa principal.',
    },
    keyTakeaway: {
      en: 'Exam pattern: team-shared skill → .claude/skills/; never modify code → keep Write and Edit out of allowed-tools (for a hard block, use disallowed-tools); long verbose output → context: fork.',
      pt: 'Padrão do exame: skill compartilhada pelo time → .claude/skills/; nunca modificar código → manter Write e Edit fora de allowed-tools (para bloqueio definitivo, use disallowed-tools); saída longa e verbosa → context: fork.',
    },
    domainHint: {
      en: 'D3 · 3.2 Custom slash commands and skills',
      pt: 'D3 · 3.2 Comandos slash personalizados e skills',
    },
  },
  {
    id: 25,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'What does the allowedTools configuration control in Claude Code?',
      pt: 'O que a configuração allowedTools controla no Claude Code?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'It sets the permission mode a session starts in, such as plan mode or the accept-edits mode',
          pt: 'Define o modo de permissão com que a sessão começa, como plan mode ou accept-edits',
        },
        why: {
          en: 'Incorrect. The starting permission mode is a separate setting: defaultMode in settings, or --permission-mode on the command line. allowedTools works at the level of individual tools.',
          pt: 'Incorreta. O modo de permissão inicial é uma configuração separada: o defaultMode nas settings, ou o --permission-mode na linha de comando. O allowedTools atua no nível de cada tool.',
        },
        howToMakeCorrect: {
          en: 'Would be correct for a setting such as defaultMode or --permission-mode, which picks the starting mode for the whole session.',
          pt: 'Ficaria correta para uma configuração como defaultMode ou --permission-mode, que define o modo inicial da sessão inteira.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'It defines tool-level permissions, restricting which tools a session or skill can invoke',
          pt: 'Define permissões no nível de tool, restringindo quais tools uma sessão ou skill pode invocar',
        },
        why: {
          en: 'Correct on the exam’s framing. allowedTools is a tool-level permission setting, and the exam guide describes allowed-tools in skill frontmatter as restricting tool access during skill execution. The caveat about current docs is in the explanation.',
          pt: 'Correta na redação da prova. O allowedTools é uma configuração de permissão no nível de tool, e o guia de estudo descreve o allowed-tools do frontmatter de skills como restrição de acesso às tools durante a execução. A ressalva sobre a documentação atual está na explicação.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'It names the tools Claude must call first in a session, before it may use any of the others',
          pt: 'Nomeia as tools que o Claude precisa chamar primeiro numa sessão, antes de usar qualquer outra',
        },
        why: {
          en: 'Incorrect. Nothing in allowedTools orders or forces tool calls. It only concerns which tools can run without a permission prompt, not which tool comes first.',
          pt: 'Incorreta. Nada no allowedTools ordena ou força chamadas de tools. Ele só diz respeito a quais tools podem rodar sem pedido de permissão, e não a qual tool vem primeiro.',
        },
        howToMakeCorrect: {
          en: 'Would describe tool_choice in the Claude API, which can force a specific tool call. It is a different setting from allowedTools.',
          pt: 'Descreveria o tool_choice da API do Claude, que pode forçar a chamada de uma tool específica. É uma configuração diferente do allowedTools.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'It specifies which MCP servers are permitted to connect to the Claude Code session',
          pt: 'Especifica quais servidores MCP têm permissão para se conectar à sessão do Claude Code',
        },
        why: {
          en: 'Incorrect. MCP server connections are managed through MCP configuration, such as .mcp.json, not through allowedTools. allowedTools operates at the individual tool level within a session or skill.',
          pt: 'Incorreta. As conexões de servidores MCP são gerenciadas pela configuração MCP, como o .mcp.json, e não pelo allowedTools. O allowedTools atua no nível de cada tool dentro de uma sessão ou skill.',
        },
        howToMakeCorrect: {
          en: 'Would be correct for the MCP configuration in .mcp.json or ~/.claude.json, which defines which servers a project or user connects to.',
          pt: 'Ficaria correta para a configuração MCP em .mcp.json ou ~/.claude.json, que define a quais servidores um projeto ou usuário se conecta.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Among the options, B is the only one about tool-level permissions, and it matches the exam guide’s wording. Current Claude Code docs complicate this: allowedTools (and allowed-tools in a skill) pre-approves the listed tools so they run without a permission prompt, and the other tools stay available. The CLI reference says that to restrict which tools are available, you use --tools instead. The site itself notes this conflict. So for the exam, remember B. For real configuration, separate pre-approval (allowedTools, allowed-tools) from restriction (--tools, disallowed-tools).',
      pt: 'Entre as opções, a B é a única sobre permissões no nível de tool, e segue a redação do guia de estudo. A documentação atual do Claude Code complica isso: o allowedTools (e o allowed-tools de uma skill) pré-aprova as tools listadas, que rodam sem pedido de permissão, e as demais continuam disponíveis. A referência da CLI diz que, para restringir quais tools estão disponíveis, é preciso usar --tools. O próprio site também registra esse conflito. Então, para a prova, guarde a B. Na configuração real, separe pré-aprovação (allowedTools, allowed-tools) de restrição (--tools, disallowed-tools).',
    },
    workedExample: {
      en: 'Before: a skill lists Bash in allowed-tools, and the team assumes it can only run tests. In practice, Bash is pre-approved, so any shell command runs without a prompt.\nAfter: the team reads the setting as pre-approval. To limit tools, they use disallowed-tools in the skill or --tools in the CLI, and they scope Bash to patterns such as Bash(npm test:*).',
      pt: 'Antes: uma skill lista Bash em allowed-tools, e o time acha que ela só pode rodar testes. Na prática, Bash fica pré-aprovado, então qualquer comando de shell roda sem pedir confirmação.\nDepois: o time lê a configuração como pré-aprovação. Para limitar as tools, usa disallowed-tools na skill ou --tools na CLI, e restringe o Bash a padrões como Bash(npm test:*).',
    },
    keyTakeaway: {
      en: 'Exam: allowedTools is tool-level permission (the guide’s wording). Real behavior: allowedTools and allowed-tools pre-approve; --tools and disallowed-tools restrict.',
      pt: 'Prova: allowedTools é permissão no nível de tool (redação do guia). Comportamento real: allowedTools e allowed-tools pré-aprovam; --tools e disallowed-tools restringem.',
    },
    domainHint: {
      en: 'D3 · 3.2 Custom slash commands and skills',
      pt: 'D3 · 3.2 Comandos slash personalizados e skills',
    },
  },
  {
    id: 26,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer is iterating on a data transformation function with Claude Code. The developer has found three issues. (1) Date parsing mishandles timezone offsets. (2) Currency formatting uses the wrong locale. (3) The output JSON schema has an incorrect field name. The schema fix renames the fields that the date and currency fixes write to, so all three fixes change the same output record. The fixes are wanted in as few round trips as possible. How should the developer provide feedback?',
      pt: 'Um desenvolvedor está iterando sobre uma função de transformação de dados com o Claude Code. Ele encontrou três problemas. (1) O parsing de datas trata mal os offsets de fuso horário. (2) A formatação de moeda usa o locale errado. (3) O JSON schema de saída tem um nome de campo incorreto. A correção do schema renomeia os campos em que as correções de data e de moeda escrevem, então as três correções alteram o mesmo registro de saída. As correções devem entrar com o menor número possível de rodadas de ida e volta. Como o desenvolvedor deve passar o feedback?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Send the three issues in separate messages, one at a time, so each fix can be verified in isolation',
          pt: 'Enviar os três problemas em mensagens separadas, um de cada vez, para que cada correção possa ser verificada isoladamente',
        },
        why: {
          en: 'Incorrect. One fix at a time suits issues that are independent. These three change the same output record. Fixing them apart risks date and currency fixes that target the old field names.',
          pt: 'Incorreta. Corrigir um de cada vez serve para problemas independentes. Estes três alteram o mesmo registro de saída. Corrigi-los separadamente arrisca correções de data e de moeda que apontam para os nomes de campo antigos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the three issues were independent, with no fix touching the same output fields as another.',
          pt: 'Ficaria correta se os três problemas fossem independentes, sem que uma correção tocasse os mesmos campos de saída de outra.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Send all three issues in one detailed message, noting that the schema fix shapes the other two',
          pt: 'Enviar os três problemas em uma única mensagem detalhada, observando que a correção do schema condiciona as outras duas',
        },
        why: {
          en: 'Correct. The three fixes interact: the schema fix renames the fields that the date and currency fixes write to. Task 3.5 of the exam guide pairs interacting problems, which go in one detailed message, with sequential iteration for independent problems. One detailed message lets Claude reconcile all three in a single pass instead of writing fixes against the old field names.',
          pt: 'Correta. As três correções se relacionam: a correção do schema renomeia os campos em que as correções de data e de moeda escrevem. A Task 3.5 do guia de estudo associa problemas que interagem, que vão em uma mensagem detalhada, à iteração sequencial para problemas independentes. Uma mensagem detalhada permite que o Claude concilie as três em uma única passada, em vez de escrever correções contra os nomes de campo antigos.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Fix issue 3 (the schema field name) first, then send issues 1 and 2 one message at a time',
          pt: 'Corrigir primeiro o problema 3 (o nome do campo do schema) e, depois, enviar os problemas 1 e 2 uma mensagem de cada vez',
        },
        why: {
          en: 'Incorrect. Putting the schema fix first looks like sensible ordering, and it avoids fixes against the old field names. It still treats three linked fixes as separate jobs and spends three round trips where one detailed message would do. The guide keeps one-at-a-time iteration for independent issues, and these interact.',
          pt: 'Incorreta. Começar pelo schema parece uma ordem sensata, e evita correções contra os nomes de campo antigos. Mesmo assim, trata três correções ligadas como tarefas separadas e gasta três rodadas de ida e volta onde uma mensagem detalhada bastaria. O guia reserva a iteração uma de cada vez para problemas independentes, e estes se relacionam.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the issues were independent, since one-at-a-time iteration would then suit them.',
          pt: 'Ficaria correta apenas se os problemas fossem independentes, pois aí a iteração uma de cada vez seria adequada.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Use the interview pattern to have Claude ask clarifying questions about all three issues before making any changes',
          pt: 'Usar o padrão de entrevista para que o Claude faça perguntas de esclarecimento sobre os três problemas antes de qualquer mudança',
        },
        why: {
          en: 'Incorrect. The interview pattern is for unfamiliar domains, where the developer might miss considerations. Here the developer has already identified the three specific issues and understands how they depend on each other. The question is about feedback sequencing, not domain exploration.',
          pt: 'Incorreta. O padrão de entrevista serve para domínios desconhecidos, em que o desenvolvedor pode deixar passar considerações. Aqui, ele já identificou os três problemas específicos e entende como eles dependem uns dos outros. A questão é sobre a sequência do feedback, e não sobre explorar o domínio.',
        },
        howToMakeCorrect: {
          en: 'Would be correct in an unfamiliar domain where the developer does not yet know which considerations matter, such as cache invalidation or failure modes.',
          pt: 'Ficaria correta em um domínio desconhecido, em que o desenvolvedor ainda não sabe quais considerações importam, como invalidação de cache ou modos de falha.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 3.5 of the exam guide sets the rule: address interacting problems together in one detailed message, and iterate sequentially only on independent problems. Here the schema fix renames the fields that the date and currency fixes write to, so the three fixes are linked. Sending them together lets Claude reconcile them in one pass and avoids fixes written against field names that are about to change. The interview pattern is for unfamiliar domains, and this developer already knows the issues.',
      pt: 'A Task 3.5 do guia de estudo fixa a regra: problemas que interagem devem ser tratados juntos, em uma mensagem detalhada, e a iteração sequencial vale apenas para problemas independentes. Aqui, a correção do schema renomeia os campos em que as correções de data e de moeda escrevem, então as três estão ligadas. Enviá-las juntas permite que o Claude as concilie em uma passada e evita correções escritas contra nomes de campo que vão mudar. O padrão de entrevista serve para domínios desconhecidos, e este desenvolvedor já conhece os problemas.',
    },
    workedExample: {
      en: 'Before: the developer sends the three issues one at a time. The date fix is written against the old field names, the schema fix then renames them, and the currency fix has to be redone. That is three rounds plus rework.\nAfter: one detailed message lists all three issues and says the schema rename affects the other two. Claude makes the three changes together, against the new field names, in one pass.',
      pt: 'Antes: o desenvolvedor envia os três problemas um de cada vez. A correção de data é escrita contra os nomes de campo antigos, depois a correção do schema os renomeia, e a de moeda precisa ser refeita. São três rodadas mais retrabalho.\nDepois: uma mensagem detalhada lista os três problemas e informa que a renomeação do schema afeta os outros dois. O Claude faz as três mudanças juntas, contra os novos nomes de campo, em uma só passada.',
    },
    keyTakeaway: {
      en: 'Exam pattern: interacting fixes (shared fields or output record) → one detailed message; independent issues → one at a time; interview pattern → unfamiliar domains only.',
      pt: 'Padrão do exame: correções que interagem (campos ou registro de saída compartilhados) → uma mensagem detalhada; problemas independentes → um de cada vez; padrão de entrevista → apenas domínios desconhecidos.',
    },
    domainHint: {
      en: 'D3 · 3.5 Iterative refinement techniques',
      pt: 'D3 · 3.5 Técnicas de refinamento iterativo',
    },
  },
  {
    id: 27,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A consultancy works across 12 client projects simultaneously. Each developer has personal preferences (editor keybindings, alias shortcuts). The consultancy has firm-wide coding standards that must apply to anyone working on a client project, including consultants who join partway through. Each client project has its own specific conventions. Some client projects have subsystems with additional specialised rules. What is the correct configuration architecture?',
      pt: 'Uma consultoria trabalha em 12 projetos de clientes ao mesmo tempo. Cada desenvolvedor tem preferências pessoais (atalhos de teclado do editor, atalhos de alias). A consultoria tem padrões de código da empresa que devem valer para qualquer pessoa que trabalhe em um projeto de cliente, incluindo consultores que entram no meio do projeto. Cada projeto de cliente tem suas próprias convenções específicas. Alguns projetos de clientes têm subsistemas com regras especializadas adicionais. Qual é a arquitetura de configuração correta?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'User ~/.claude/CLAUDE.md for personal preferences; project .claude/CLAUDE.md for firm-wide standards and client conventions; directory-level CLAUDE.md or .claude/rules/ with paths for subsystem rules',
          pt: '~/.claude/CLAUDE.md no nível de usuário para preferências pessoais; .claude/CLAUDE.md do projeto para padrões da empresa e convenções do cliente; CLAUDE.md de diretório ou .claude/rules/ com paths para regras de subsistemas',
        },
        why: {
          en: 'Correct. Personal preferences are per-developer, so they live at user level, which is not shared via version control. Firm-wide standards and client conventions must reach everyone who works on a project, so they belong at the project level, which is committed to the repository and distributed on clone. Firm-wide standards can sit in a shared file and be pulled into each project’s CLAUDE.md with an @ path import to stay modular. Putting shared standards at the user level is the classic hierarchy bug, where a colleague who clones a project would not receive them. Subsystem rules belong at the directory level or in path-scoped .claude/rules/.',
          pt: 'Correta. Preferências pessoais são de cada desenvolvedor, então ficam no nível de usuário, que não é compartilhado pelo controle de versão. Padrões da empresa e convenções do cliente precisam chegar a todos que trabalham no projeto, então ficam no nível do projeto, que é versionado no repositório e distribuído no clone. Os padrões da empresa podem ficar em um arquivo compartilhado e ser importados no CLAUDE.md de cada projeto com um import por @path, para continuar modulares. Colocar padrões compartilhados no nível de usuário é o erro clássico de hierarquia: um colega que clona o projeto não os receberia. Regras de subsistemas ficam no nível de diretório ou em .claude/rules/ com paths.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'A single CLAUDE.md at the root of each project containing all four levels of configuration, with clear section headings',
          pt: 'Um único CLAUDE.md na raiz de cada projeto, com os quatro níveis de configuração e títulos de seção claros',
        },
        why: {
          en: 'Incorrect. Combining all configuration levels into a single file defeats the purpose of the hierarchy. Personal preferences would be version-controlled and shared with the team, firm-wide standards would need duplication across 12 projects, and the file would be bloated with subsystem rules that only apply to specific directories.',
          pt: 'Incorreta. Juntar todos os níveis de configuração em um único arquivo anula o propósito da hierarquia. As preferências pessoais seriam versionadas e compartilhadas com o time, os padrões da empresa precisariam ser duplicados em 12 projetos, e o arquivo ficaria inchado com regras de subsistemas que só valem para diretórios específicos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only for a single developer with one project, where there is no difference between personal, firm-wide, and project-level instructions.',
          pt: 'Ficaria correta apenas para um único desenvolvedor com um único projeto, em que não há diferença entre instruções pessoais, da empresa e do projeto.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'User ~/.claude/CLAUDE.md for personal preferences and firm-wide standards; project .claude/CLAUDE.md for client-specific conventions; directory-level CLAUDE.md or .claude/rules/ with paths for subsystem-specific rules',
          pt: '~/.claude/CLAUDE.md no nível de usuário para preferências pessoais e padrões da empresa; .claude/CLAUDE.md do projeto para convenções específicas do cliente; CLAUDE.md de diretório ou .claude/rules/ com paths para regras específicas de subsistemas',
        },
        why: {
          en: 'Incorrect. One user-level copy looks tidier than repeating the firm’s standards in twelve client repositories. But user-level ~/.claude/CLAUDE.md applies only to the individual developer and is not shared via version control, so a consultant who joins a client project partway through never receives the standards. That is the classic configuration-hierarchy bug. Shared standards belong at the project level, where an @ import can pull them from a standards file committed alongside each project’s CLAUDE.md.',
          pt: 'Incorreta. Uma única cópia no nível de usuário parece mais organizada do que repetir os padrões da empresa em 12 repositórios de clientes. Mas o ~/.claude/CLAUDE.md de nível de usuário vale só para o desenvolvedor individual e não é compartilhado pelo controle de versão, então um consultor que entra num projeto de cliente no meio do caminho nunca recebe os padrões. Esse é o erro clássico de hierarquia de configuração. Padrões compartilhados pertencem ao nível do projeto, onde um import por @ pode trazê-los de um arquivo de padrões versionado junto ao CLAUDE.md de cada projeto.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the firm-wide standards applied to one developer alone and never needed to reach anyone who joins a project.',
          pt: 'Ficaria correta apenas se os padrões da empresa fossem pessoais de um único desenvolvedor e não precisassem chegar a quem entra nos projetos.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'User ~/.claude/CLAUDE.md for everything; use @ path imports to pull in project-specific files from each repository',
          pt: '~/.claude/CLAUDE.md no nível de usuário para tudo; usar imports por @path para trazer arquivos específicos de cada projeto a partir de cada repositório',
        },
        why: {
          en: 'Incorrect. User-level CLAUDE.md loads for every session across all projects. Importing 12 client project configurations into the user-level file would load all client conventions for every project, wasting tokens and causing conflicting instructions.',
          pt: 'Incorreta. O CLAUDE.md de nível de usuário carrega em toda sessão, em todos os projetos. Importar as 12 configurações de projetos de clientes para o arquivo de usuário carregaria todas as convenções de cada cliente em cada projeto, desperdiçando tokens e causando instruções conflitantes.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every session needed every client’s conventions, which is not the case across 12 separate projects.',
          pt: 'Ficaria correta apenas se toda sessão precisasse das convenções de todos os clientes, o que não ocorre entre 12 projetos separados.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'The exam guide’s configuration hierarchy (Task 3.1) puts each kind of instruction at the level of whoever must receive it. Personal preferences belong in the user-level ~/.claude/CLAUDE.md, since version control does not share them. Firm-wide standards and client conventions belong in each project’s committed .claude/CLAUDE.md, where an @ import can keep shared standards modular. Subsystem rules belong in directory-level CLAUDE.md files or path-scoped .claude/rules/ files (Task 3.3). Option B collapses the hierarchy, option C moves shared standards to the user level where new consultants never receive them, and option D loads every client’s conventions into every session.',
      pt: 'A hierarquia de configuração do guia de estudo (Task 3.1) coloca cada tipo de instrução no nível de quem precisa recebê-la. Preferências pessoais ficam no ~/.claude/CLAUDE.md de nível de usuário, já que o controle de versão não as compartilha. Padrões da empresa e convenções do cliente ficam no .claude/CLAUDE.md versionado de cada projeto, onde um import por @ mantém os padrões compartilhados modulares. Regras de subsistemas ficam em CLAUDE.md de diretório ou em arquivos .claude/rules/ com paths (Task 3.3). A opção B desfaz a hierarquia, a C move padrões compartilhados para o nível de usuário, onde quem entra depois nunca os recebe, e a D carrega as convenções de todos os clientes em toda sessão.',
    },
    workedExample: {
      en: 'Before: a consultant joins client project 7 partway through. Firm-wide standards live only in one developer’s ~/.claude/CLAUDE.md, so the new consultant’s Claude session never sees them, and they are not in the repository.\nAfter: the standards live in a shared file committed with each project, pulled into each project’s .claude/CLAUDE.md with an @ import. The consultant clones the repo and gets the standards. Each developer’s keybindings and aliases stay in their own user-level file.',
      pt: 'Antes: um consultor entra no projeto 7 de um cliente no meio do caminho. Os padrões da empresa existem só no ~/.claude/CLAUDE.md de um desenvolvedor, então a sessão do novo consultor nunca os vê, e eles não estão no repositório.\nDepois: os padrões ficam em um arquivo compartilhado, versionado com cada projeto, e são importados no .claude/CLAUDE.md de cada um por um import com @. O consultor clona o repo e recebe os padrões. Os atalhos de teclado e alias de cada desenvolvedor continuam no arquivo pessoal de nível de usuário.',
    },
    keyTakeaway: {
      en: 'Exam pattern: personal preferences → user-level ~/.claude/CLAUDE.md; team or firm standards → committed project CLAUDE.md (with @ imports); subsystem rules → directory CLAUDE.md or path-scoped .claude/rules/.',
      pt: 'Padrão do exame: preferências pessoais → ~/.claude/CLAUDE.md de nível de usuário; padrões do time ou da empresa → CLAUDE.md do projeto versionado (com imports por @); regras de subsistemas → CLAUDE.md de diretório ou .claude/rules/ com paths.',
    },
    domainHint: {
      en: 'D3 · 3.1 CLAUDE.md configuration hierarchy',
      pt: 'D3 · 3.1 Hierarquia de configuração do CLAUDE.md',
    },
  },
  {
    id: 28,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A team is debugging a complex distributed system issue. The lead developer wants to use Claude Code to explore logs, trace request flows, and form hypotheses without making any changes to the codebase. Partway through the investigation, they identify a one-line fix in a configuration file and want to apply it immediately. What is the optimal workflow?',
      pt: 'Uma equipe está depurando um problema complexo em um sistema distribuído. O desenvolvedor líder quer usar o Claude Code para explorar logs, rastrear fluxos de requisições e formular hipóteses, sem fazer nenhuma alteração na base de código. No meio da investigação, eles identificam uma correção de uma linha em um arquivo de configuração e querem aplicá-la imediatamente. Qual é o fluxo de trabalho ideal?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Use plan mode for the entire session, including the one-line fix, to maintain consistency',
          pt: 'Usar o plan mode na sessão inteira, incluindo a correção de uma linha, para manter a consistência',
        },
        why: {
          en: 'Incorrect. Plan mode is right for the investigation, but continuing to use it for a well-understood one-line fix adds unnecessary overhead. Once the fix is identified and scoped, direct execution is the appropriate mode for a clear, limited change.',
          pt: 'Incorreta. O plan mode é adequado para a investigação, mas continuar usando-o numa correção de uma linha já bem entendida gera planejamento desnecessário. Depois que a correção está identificada e delimitada, a execução direta é o modo apropriado para uma mudança clara e limitada.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the one-line fix were unclear or spanned many files, so that planning the change first would prevent rework.',
          pt: 'Ficaria correta se a correção de uma linha fosse incerta ou afetasse muitos arquivos, de modo que planejar a mudança antes evitasse retrabalho.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Use allowedTools to restrict to read-only tools for investigation, then start a new session with write permissions for the fix',
          pt: 'Usar allowedTools para restringir a investigação a tools somente leitura e, depois, iniciar uma nova sessão com permissões de escrita para a correção',
        },
        why: {
          en: 'Incorrect. Starting a new session for the fix would lose all the investigation context (log analysis, request tracing, hypothesis formation) that led to identifying the fix. Switching modes within the same session keeps that context. The allowedTools part is also off: it pre-approves tools rather than restricting them, and plan mode is what keeps an investigation read-only.',
          pt: 'Incorreta. Iniciar uma nova sessão para a correção perderia todo o contexto da investigação (análise de logs, rastreamento de requisições, formação de hipóteses) que levou à correção. Trocar de modo dentro da mesma sessão preserva esse contexto. A parte do allowedTools também está errada: ele pré-aprova tools em vez de restringi-las, e o plan mode é o que mantém a investigação somente leitura.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Use direct execution throughout, with detailed upfront instructions describing both the investigation process and potential fix patterns',
          pt: 'Usar a execução direta do início ao fim, com instruções detalhadas de antemão sobre o processo de investigação e os possíveis padrões de correção',
        },
        why: {
          en: 'Incorrect. Direct execution is inappropriate for the investigation phase because the problem and solution are not yet understood. Providing detailed upfront instructions assumes knowledge of the issue that the investigation is meant to discover.',
          pt: 'Incorreta. A execução direta não é adequada à fase de investigação, porque o problema e a solução ainda não são conhecidos. Dar instruções detalhadas de antemão pressupõe um conhecimento do problema que a investigação deveria descobrir.',
        },
        howToMakeCorrect: {
          en: 'Would be correct for a well-understood, single-file change with a clear scope, such as adding one validation check to one function.',
          pt: 'Ficaria correta para uma mudança bem entendida, em um único arquivo e com escopo claro, como adicionar uma validação em uma função.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Start in plan mode for investigation, then switch to direct execution for the one-line fix once identified',
          pt: 'Começar em plan mode para a investigação e, depois que a correção de uma linha for identificada, mudar para a execução direta',
        },
        why: {
          en: 'Correct. Plan mode is ideal for the investigation phase: exploring logs, tracing flows, and evaluating multiple hypotheses without committing to changes. Once the fix is identified and well understood (a clear-scope, single-file change), switching to direct execution applies it efficiently without unnecessary planning overhead.',
          pt: 'Correta. O plan mode é ideal para a fase de investigação: explorar logs, rastrear fluxos e avaliar várias hipóteses sem se comprometer com mudanças. Depois que a correção está identificada e bem entendida (uma mudança de escopo claro e em um único arquivo), passar para a execução direta aplica a correção com eficiência, sem o custo desnecessário de planejamento.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 3.4 of the exam guide pairs plan mode with exploration and investigation, and direct execution with simple, well-scoped changes. This team’s fix is a one-line change in a single configuration file, and it is only identified after the investigation. So the investigation runs in plan mode, which keeps Claude from editing while the team traces flows and tests hypotheses. The fix then runs in direct execution in the same session, keeping the context already built. Plan mode for the whole session (A) adds overhead to a trivial change. A new session (B) discards the context. Direct execution for everything (C) assumes the answer before the investigation finds it.',
      pt: 'A Task 3.4 do guia de estudo associa o plan mode à exploração e à investigação, e a execução direta a mudanças simples e de escopo claro. A correção desta equipe é uma mudança de uma linha em um único arquivo de configuração, identificada só depois da investigação. Então a investigação roda em plan mode, que impede o Claude de editar enquanto a equipe rastreia fluxos e testa hipóteses. A correção roda em execução direta na mesma sessão, preservando o contexto já construído. O plan mode na sessão inteira (A) gera custo desnecessário para uma mudança trivial. Uma nova sessão (B) descarta o contexto. A execução direta para tudo (C) pressupõe a resposta antes de a investigação encontrá-la.',
    },
    workedExample: {
      en: 'Before: the lead keeps the whole session in plan mode, so the one-line config fix goes through a planning step it does not need. Or the team starts in direct execution, and Claude edits the config while the cause is still unknown.\nAfter: plan mode runs the log review and hypothesis testing with no edits. When the team confirms the cause, they switch to direct execution in the same session and apply the one-line fix, keeping the investigation context.',
      pt: 'Antes: o líder mantém a sessão inteira em plan mode, e a correção de uma linha passa por uma etapa de planejamento que não precisa. Ou a equipe começa em execução direta, e o Claude edita a configuração enquanto a causa ainda é desconhecida.\nDepois: o plan mode faz a análise de logs e os testes de hipóteses sem editar nada. Quando a equipe confirma a causa, muda para execução direta na mesma sessão e aplica a correção de uma linha, mantendo o contexto da investigação.',
    },
    keyTakeaway: {
      en: 'Exam pattern: exploration, hypotheses, and architectural decisions → plan mode; a clear, single-file, well-understood change → direct execution; switch modes in the same session to keep context.',
      pt: 'Padrão do exame: exploração, hipóteses e decisões de arquitetura → plan mode; mudança clara, em um único arquivo e bem entendida → execução direta; trocar de modo na mesma sessão para manter o contexto.',
    },
    domainHint: {
      en: 'D3 · 3.4 Plan mode vs direct execution',
      pt: 'D3 · 3.4 Plan mode versus execução direta',
    },
  },
  {
    id: 29,
    scenario: {
      en: 'Developer Productivity with Claude',
      pt: 'Produtividade do Desenvolvedor com Claude',
    },
    stem: {
      en: 'A developer is working on a React Native project. The developer notices that Claude Code applies web-specific React conventions (e.g., using div elements) when it edits mobile components in the src/mobile/ directory. This happens even though mobile-specific conventions are documented. The root CLAUDE.md contains general React standards, and there is no directory-level or rules-based configuration for mobile. The same repository also holds a React web app under src/web/. That app still relies on the root standards and must not receive mobile guidance. What is the best fix?',
      pt: 'Um desenvolvedor está trabalhando em um projeto React Native. Ele percebe que o Claude Code aplica convenções específicas de web do React (por exemplo, usar elementos div) quando edita componentes mobile no diretório src/mobile/. Isso acontece mesmo com as convenções específicas de mobile documentadas. O CLAUDE.md da raiz contém padrões gerais de React, e não há configuração por diretório nem por regras para mobile. O mesmo repositório também tem um app web em React em src/web/. Esse app ainda depende dos padrões da raiz e não pode receber orientações de mobile. Qual é a melhor correção?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Replace the root CLAUDE.md web React conventions with mobile React Native conventions',
          pt: 'Substituir, no CLAUDE.md da raiz, as convenções web de React por convenções de React Native para mobile',
        },
        why: {
          en: 'Incorrect. Replacing web conventions with mobile conventions would break guidance for the web app under src/web/, which the question says still relies on the root standards. Both web and mobile conventions are needed, but scoped to their respective file paths.',
          pt: 'Incorreta. Trocar as convenções web por convenções mobile quebraria as orientações do app web em src/web/, que, segundo a questão, ainda depende dos padrões da raiz. Precisamos das convenções web e das mobile, mas delimitadas aos respectivos caminhos de arquivos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the web app no longer existed in the repository or no longer relied on the root standards.',
          pt: 'Ficaria correta apenas se o app web não existisse mais no repositório ou não dependesse mais dos padrões da raiz.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Create a CLAUDE.md file in src/mobile/ and remove all React standards from the root CLAUDE.md',
          pt: 'Criar um CLAUDE.md em src/mobile/ e remover todos os padrões de React do CLAUDE.md da raiz',
        },
        why: {
          en: 'Incorrect. A directory-level CLAUDE.md in src/mobile/ would work for that directory. Removing React standards from the root CLAUDE.md would leave the web app under src/web/ without the standards the question says it still relies on. The correct approach preserves root-level standards and adds path-scoped mobile rules.',
          pt: 'Incorreta. Um CLAUDE.md de diretório em src/mobile/ funcionaria para esse diretório. Mas remover os padrões de React do CLAUDE.md da raiz deixaria o app web em src/web/ sem os padrões de que a questão diz que ele ainda depende. A abordagem correta preserva os padrões da raiz e acrescenta regras de mobile com escopo por caminho.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the root CLAUDE.md kept its React standards for the web app, so that only the mobile guidance moved into src/mobile/.',
          pt: 'Ficaria correta se o CLAUDE.md da raiz mantivesse os padrões de React para o app web, e só as orientações de mobile fossem para src/mobile/.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Add mobile-specific conventions to the root CLAUDE.md alongside the existing web React standards',
          pt: 'Acrescentar as convenções específicas de mobile ao CLAUDE.md da raiz, junto dos padrões web de React já existentes',
        },
        why: {
          en: 'Incorrect. Adding mobile conventions to the root CLAUDE.md would load them for every session, including when editing web components, API handlers, or any other file. This wastes tokens and could cause confusion when both web and mobile conventions are present simultaneously.',
          pt: 'Incorreta. Acrescentar convenções mobile ao CLAUDE.md da raiz as carregaria em toda sessão, inclusive ao editar componentes web, handlers de API ou qualquer outro arquivo. Isso desperdiça tokens e pode gerar confusão, já que convenções web e mobile apareceriam ao mesmo tempo.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the mobile conventions applied to every file in the repository, so that loading them at the root level made sense.',
          pt: 'Ficaria correta apenas se as convenções mobile valessem para todos os arquivos do repositório, de modo que carregá-las no nível da raiz fizesse sentido.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Create a .claude/rules/react-native.md file with paths: ["src/mobile/**/*"] containing the mobile-specific conventions',
          pt: 'Criar um arquivo .claude/rules/react-native.md com paths: ["src/mobile/**/*"], contendo as convenções específicas de mobile',
        },
        why: {
          en: 'Correct. A rules file with a path restriction to src/mobile/ ensures mobile conventions load only when editing mobile components. This keeps the root CLAUDE.md focused on universal standards while providing targeted, token-efficient mobile guidance. The web app keeps the root standards and never receives mobile guidance.',
          pt: 'Correta. Um arquivo de regras com restrição de caminho para src/mobile/ garante que as convenções mobile só carreguem ao editar componentes mobile. Assim, o CLAUDE.md da raiz fica focado em padrões universais, e as orientações de mobile são específicas e economizam tokens. O app web mantém os padrões da raiz e nunca recebe orientações de mobile.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 3.3 of the exam guide describes this mechanism: .claude/rules/ files with YAML frontmatter paths, using glob patterns, so conventions load only when a matching file is edited. The root CLAUDE.md keeps the standards the web app needs, and the mobile conventions load only for files in src/mobile/. Option A breaks the web app, option B removes the root standards the web app depends on, and option C loads mobile guidance into every session. A note on B: a CLAUDE.md in src/mobile/ on its own would also be a workable scope for one directory, so the decisive flaw in B is deleting the root standards. The guide favours path rules when conventions must follow file patterns across directories, and here the mobile code sits in one directory, so a subdirectory CLAUDE.md could also work.',
      pt: 'A Task 3.3 do guia de estudo descreve exatamente esse mecanismo: arquivos .claude/rules/ com frontmatter YAML em paths, usando padrões glob, para que as convenções carreguem só quando um arquivo correspondente for editado. O CLAUDE.md da raiz mantém os padrões de que o app web precisa, e as convenções mobile carregam só para arquivos de src/mobile/. A opção A quebra o app web, a B remove os padrões da raiz de que o app web depende, e a C carrega orientações de mobile em toda sessão. Sobre a B: um CLAUDE.md só em src/mobile/ também seria um escopo viável para um diretório, então o erro decisivo da B é apagar os padrões da raiz. O guia prefere regras por caminho quando as convenções devem seguir padrões de arquivos em vários diretórios. Aqui o código mobile está em um só diretório, então um CLAUDE.md de subdiretório também funcionaria.',
    },
    workedExample: {
      en: 'Before: the mobile conventions exist nowhere, so Claude applies the root React standards to src/mobile/ components and writes div-based code. A quick fix would be to delete the root React standards, which would break the web app.\nAfter: a .claude/rules/react-native.md file with paths: ["src/mobile/**/*"] holds the mobile conventions. Editing components in src/mobile/ loads them. Editing files in src/web/ does not, and the root CLAUDE.md is unchanged.',
      pt: 'Antes: as convenções mobile não existem em lugar nenhum, então o Claude aplica os padrões de React da raiz aos componentes de src/mobile/ e escreve código com div. Um atalho seria apagar os padrões de React da raiz, o que quebraria o app web.\nDepois: um arquivo .claude/rules/react-native.md com paths: ["src/mobile/**/*"] guarda as convenções mobile. Editar componentes em src/mobile/ as carrega. Editar arquivos de src/web/ não as carrega, e o CLAUDE.md da raiz continua igual.',
    },
    keyTakeaway: {
      en: 'Exam pattern: conventions that apply to a file pattern → .claude/rules/ with paths: globs; keep the root standards that other areas still need; avoid putting scoped conventions in the root CLAUDE.md.',
      pt: 'Padrão do exame: convenções que valem para um padrão de arquivos → .claude/rules/ com paths: globs; manter os padrões da raiz que outras áreas ainda usam; evitar colocar convenções específicas no CLAUDE.md da raiz.',
    },
    domainHint: {
      en: 'D3 · 3.3 Path-specific rules for conditional convention loading',
      pt: 'D3 · 3.3 Regras por caminho para carregamento condicional de convenções',
    },
  },
  {
    id: 30,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'Your extraction pipeline retries failed documents, but the retry simply resends the original document with the same prompt. Success rates on retries are only marginally better than the first attempt. Developers have identified that most failures are format mismatches where the model places values in the wrong fields. Other models tried in testing put the same values in the same wrong places. How should you improve the retry mechanism?',
      pt: 'Seu pipeline de extração refaz as tentativas de documentos que falharam, mas a retentativa simplesmente reenvia o documento original com o mesmo prompt. As taxas de sucesso nas retentativas são apenas um pouco melhores que na primeira tentativa. Os desenvolvedores identificaram que a maioria das falhas são incompatibilidades de formato, em que o modelo coloca os valores nos campos errados. Outros modelos testados colocaram os mesmos valores nos mesmos lugares errados. Como você deve melhorar o mecanismo de retentativa?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Increase the number of retries from 1 to 3, since extraction is non-deterministic and more attempts improve odds',
          pt: 'Aumentar o número de retentativas de 1 para 3, já que a extração não é determinística e mais tentativas melhoram as chances',
        },
        why: {
          en: 'Incorrect. Naive retries without error feedback produce the same mistakes. More attempts at the same flawed approach yield diminishing returns. The model needs to see what went wrong.',
          pt: 'Incorreta. Retentativas ingênuas, sem feedback de erro, produzem os mesmos erros. Mais tentativas com a mesma abordagem falha rendem cada vez menos. O modelo precisa ver o que deu errado.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the failures were random and did not repeat in the same way, so that another attempt could succeed on its own.',
          pt: 'Ficaria correta apenas se as falhas fossem aleatórias e não se repetissem do mesmo jeito, de modo que outra tentativa pudesse ter sucesso por si só.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Send the original document, the failed extraction, and the validation error naming the misplaced fields.',
          pt: 'Enviar o documento original, a extração que falhou e o erro de validação que nomeia os campos mal posicionados.',
        },
        why: {
          en: 'Correct. Retry-with-error-feedback is far more effective than naive retries. Sending the original document, the failed extraction, and the specific validation error lets the model self-correct. Format mismatches are fixable errors that respond well to this approach.',
          pt: 'Correta. A retentativa com feedback de erro é muito mais eficaz do que retentativas ingênuas. Enviar o documento original, a extração que falhou e o erro de validação específico permite que o modelo se autocorrija. Incompatibilidades de formato são erros corrigíveis e respondem bem a essa abordagem.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Skip retries altogether and route every document with misplaced fields straight to human review, so no API cost is wasted on a retry.',
          pt: 'Pular as retentativas e encaminhar direto para revisão humana todo documento com campos mal posicionados, para não gastar custo de API com uma retentativa.',
        },
        why: {
          en: 'Incorrect. Format mismatches are fixable errors. The model can self-correct when given proper error feedback. Skipping retries wastes the model’s self-correction capability for errors that are resolvable.',
          pt: 'Incorreta. Incompatibilidades de formato são erros corrigíveis. O modelo consegue se autocorrigir quando recebe o feedback de erro adequado. Pular as retentativas desperdiça a capacidade de autocorreção do modelo para erros que podem ser resolvidos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct for errors where the required information is absent from the source document, since retries cannot recover information that is not there.',
          pt: 'Ficaria correta para erros em que a informação exigida não está no documento de origem, já que retentativas não recuperam informação que não existe.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Switch to a different model for retries, and let a fresh perspective catch the errors',
          pt: 'Trocar de modelo nas retentativas e deixar uma perspectiva nova pegar os erros',
        },
        why: {
          en: 'Incorrect. The question says other models misplace the same values, so the issue is the absence of error context, not the model. Any model retrying without seeing the specific validation error will likely repeat the same mistakes.',
          pt: 'Incorreta. A questão diz que outros modelos colocam os mesmos valores no lugar errado, então o problema é a falta de contexto do erro, e não o modelo. Qualquer modelo que tenta de novo sem ver o erro de validação específico tende a repetir os mesmos erros.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the first model were shown to have a capability gap that feedback could not close, which the question does not describe.',
          pt: 'Ficaria correta apenas se ficasse demonstrado que o primeiro modelo tem uma lacuna de capacidade que o feedback não resolve, o que a questão não descreve.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 4.4 of the exam guide covers retry-with-error-feedback: follow-up requests that include the original document, the failed extraction, and the specific validation errors, so the model can self-correct. Format and structural errors respond well to this, while retries are ineffective when the information is absent from the document. The clues point to format errors: most failures are misplaced values, and other models make the same placement mistakes, which suggests the model is not being told what went wrong. Option A repeats the naive retry, option C discards a fixable error, and option D changes the model without adding the missing feedback.',
      pt: 'A Task 4.4 do guia de estudo trata da retentativa com feedback de erro: solicitações de acompanhamento que incluem o documento original, a extração que falhou e os erros de validação específicos, para que o modelo se autocorrija. Erros de formato e de estrutura respondem bem a isso, enquanto retentativas não funcionam quando a informação não está no documento. As pistas da questão apontam para erros de formato: a maioria das falhas são valores mal posicionados, e outros modelos cometem os mesmos erros de posicionamento, o que sugere que o modelo não está sendo informado sobre o que deu errado. A opção A repete a retentativa ingênua, a C descarta um erro corrigível, e a D troca o modelo sem acrescentar o feedback que falta.',
    },
    workedExample: {
      en: 'Before: a document comes back with the total written into the currency field. The retry resends the same document and prompt, the model repeats the placement error, and the record still goes to manual review.\nAfter: the retry sends the original document, the failed JSON, and an error such as "value 1250.00 found in currency; expected it in total". The model compares that error with its own output, moves the value to total, and the record passes validation.',
      pt: 'Antes: um documento volta com o total escrito no campo de moeda. A retentativa reenvia o mesmo documento e o mesmo prompt, o modelo repete o erro de posicionamento, e o registro continua indo para revisão manual.\nDepois: a retentativa envia o documento original, o JSON que falhou e um erro como "valor 1250.00 encontrado em currency; esperado em total". O modelo compara esse erro com a própria saída, move o valor para total, e o registro passa na validação.',
    },
    keyTakeaway: {
      en: 'Exam pattern: format or structural errors → retry with the original document, the failed output, and the specific validation error; missing information → retries will not help, so route to review.',
      pt: 'Padrão do exame: erros de formato ou de estrutura → retentativa com o documento original, a saída que falhou e o erro de validação específico; informação ausente → retentativas não ajudam, então encaminhe para revisão.',
    },
    domainHint: {
      en: 'D4 · 4.4 Validation, retry, and feedback loops',
      pt: 'D4 · 4.4 Validação, retentativas e laços de feedback',
    },
  },
  {
    id: 31,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'Your data extraction pipeline uses tool_use with tool_choice set to ‘auto’. You need guaranteed structured output for every request, but some documents occasionally produce conversational text responses instead. You have only one extraction tool defined. What is the most reliable fix?',
      pt: 'Seu pipeline de extração usa tool_use com o tool_choice definido como ‘auto’. Você precisa de saída estruturada garantida em toda requisição, mas alguns documentos produzem, de vez em quando, respostas conversacionais em texto. Você tem apenas uma tool de extração definida. Qual é a correção mais confiável?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Keep tool_choice on ‘auto’ and add a post-processing step that retries any request returning text instead of a tool call',
          pt: 'Manter o tool_choice em ‘auto’ e acrescentar uma etapa de pós-processamento que refaz qualquer requisição que devolva texto em vez de uma chamada de tool',
        },
        why: {
          en: 'Incorrect. Retrying with the same ‘auto’ tool_choice may produce the same text response. Fixing tool_choice eliminates the problem at the API level rather than patching it after the fact.',
          pt: 'Incorreta. Refazer a requisição com o mesmo tool_choice ‘auto’ pode gerar a mesma resposta em texto. Corrigir o tool_choice resolve o problema no nível da API, em vez de remendá-lo depois.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the retry changed the request itself, for example by switching tool_choice to a forced tool, instead of resending it unchanged.',
          pt: 'Ficaria correta apenas se a retentativa alterasse a própria requisição, por exemplo trocando o tool_choice para uma tool forçada, em vez de reenviá-la sem mudanças.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Set tool_choice to force the specific extraction tool by name',
          pt: 'Definir o tool_choice para forçar a tool de extração específica pelo nome',
        },
        why: {
          en: 'Correct. Setting tool_choice to {type: "tool", name: "extract_data"} forces the model to call that tool on every request, so there is no text-only path. Adding strict: true makes schema conformance of the tool inputs a hard guarantee. The guarantee depends on the model: some current models reject forced tool use, and manual extended thinking rejects it too. There, the fallback is auto with strict tool use, which keeps the inputs valid but does not force a call.',
          pt: 'Correta. Definir o tool_choice como {type: "tool", name: "extract_data"} força o modelo a chamar essa tool em toda requisição, então não sobra caminho de resposta só em texto. Acrescentar strict: true torna a conformidade dos inputs da tool com o schema uma garantia rígida. A garantia depende do modelo: alguns modelos atuais rejeitam o uso forçado de tool, e o extended thinking manual também o rejeita. Nesses casos, a alternativa é auto com strict tool use, que mantém os inputs válidos, mas não força a chamada.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Switch to prompt-based JSON extraction with strict formatting instructions for more predictable output',
          pt: 'Trocar para extração de JSON baseada em prompt, com instruções rígidas de formatação, para uma saída mais previsível',
        },
        why: {
          en: 'Incorrect. Prompt-based JSON is less reliable than tool_use. It risks syntax errors and missing fields. Forcing the tool via tool_choice is the correct approach.',
          pt: 'Incorreta. O JSON baseado em prompt é menos confiável que o tool_use. Ele corre o risco de erros de sintaxe e de campos faltando. Forçar a tool pelo tool_choice é a abordagem correta.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the pipeline could not use tools at all, which the question does not describe.',
          pt: 'Ficaria correta apenas se o pipeline não pudesse usar tools de forma alguma, o que a questão não descreve.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Add a system prompt rule that forbids text responses',
          pt: 'Acrescentar uma regra no system prompt que proíbe respostas em texto',
        },
        why: {
          en: 'Incorrect. System prompt instructions cannot guarantee tool use when tool_choice is ‘auto’. The API-level tool_choice parameter is the authoritative mechanism.',
          pt: 'Incorreta. Instruções no system prompt não garantem o uso de tool quando o tool_choice é ‘auto’. O parâmetro tool_choice, no nível da API, é o mecanismo que vale.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only as a supplement to a forced tool_choice, since a prompt rule cannot replace the API-level setting.',
          pt: 'Ficaria correta apenas como complemento a um tool_choice forçado, já que uma regra de prompt não substitui a configuração no nível da API.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 4.3 of the exam guide separates three tool_choice settings: auto (the model may answer in text), any (it must call some tool), and forced (it must call a named tool). The pipeline needs a structured call on every request, and with one extraction tool, forcing that tool removes the text-only path. Task 4.4 uses the same forced syntax for a specific extraction step. Strict mode adds schema conformance on top. Support varies by model and setting: some current models return an error for forced tool use, and manual extended thinking rejects it too. There, use auto with strict tool use, or structured outputs when you need a fixed JSON shape, and check the API docs for the model you use. Option A retries the same setting, option C drops the schema guarantee, and option D relies on a prompt that the API does not enforce.',
      pt: 'A Task 4.3 do guia de estudo separa três configurações de tool_choice: auto (o modelo pode responder em texto), any (ele precisa chamar alguma tool) e forçado (ele precisa chamar uma tool nomeada). O pipeline precisa de uma chamada estruturada em toda requisição, e, com uma única tool de extração, forçá-la elimina o caminho de resposta só em texto. A Task 4.4 usa a mesma sintaxe forçada para uma etapa de extração específica. O strict acrescenta a conformidade com o schema. O suporte varia por modelo e configuração: alguns modelos atuais devolvem erro para uso forçado de tool, e o extended thinking manual também o rejeita. Nesses casos, use auto com strict tool use, ou saídas estruturadas quando precisar de um formato JSON fixo, e confira a documentação da API do modelo que você usa. A opção A repete a mesma configuração, a C abre mão da garantia do schema, e a D depende de um prompt que a API não impõe.',
    },
    workedExample: {
      en: 'Before: the pipeline sends tool_choice auto. Most documents return a tool call, but a few return a chatty text reply that the parser cannot read, and those records are lost.\nAfter: tool_choice names extract_data, and the tool has strict: true. Every request returns a tool call whose input follows the schema. Where the model rejects forced tool use, the team falls back to auto with strict tool use and adds a check for text-only replies.',
      pt: 'Antes: o pipeline envia tool_choice auto. A maioria dos documentos devolve uma chamada de tool, mas alguns devolvem uma resposta em texto que o parser não consegue ler, e esses registros se perdem.\nDepois: o tool_choice nomeia extract_data, e a tool tem strict: true. Toda requisição devolve uma chamada de tool cujo input segue o schema. Onde o modelo rejeitar o uso forçado de tool, a equipe volta para auto com strict tool use e acrescenta uma verificação para respostas só em texto.',
    },
    keyTakeaway: {
      en: 'Exam pattern: a guaranteed tool call on every request → forced tool_choice by name (or any, when there is one tool); schema-valid inputs → strict: true; models that reject forced use → auto with strict tool use, plus a check.',
      pt: 'Padrão do exame: chamada de tool garantida em toda requisição → tool_choice forçado pelo nome (ou any, quando há uma só tool); inputs válidos pelo schema → strict: true; modelos que rejeitam uso forçado → auto com strict tool use, mais uma verificação.',
    },
    domainHint: {
      en: 'D4 · 4.3 Structured output with tool use',
      pt: 'D4 · 4.3 Saída estruturada com tool use',
    },
  },
  {
    id: 32,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'Why does using tool_use for structured output provide stronger guarantees than prompt-based JSON extraction?',
      pt: 'Por que usar tool_use para saída estruturada oferece garantias mais fortes do que a extração de JSON baseada em prompt?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'tool_use enforces schema compliance, so output matches the defined structure, whereas prompt-based JSON risks syntax errors.',
          pt: 'O tool_use impõe a conformidade com o schema, então a saída segue a estrutura definida, enquanto o JSON baseado em prompt corre o risco de erros de sintaxe.',
        },
        why: {
          en: 'Correct. Defining the output as a tool input schema constrains generation to the declared structure, which removes the malformed-JSON failures of prompt-based extraction: no missing brackets and no prose wrapper to parse. Task 4.3 of the exam guide names tool_use with JSON schemas as the most reliable route to schema-compliant output.',
          pt: 'Correta. Definir a saída como schema de input de uma tool faz a geração seguir a estrutura declarada, o que elimina as falhas de JSON malformado da extração por prompt: sem colchetes faltando e sem texto em volta para ser separado. A Task 4.3 do guia de estudo indica o tool_use com schemas JSON como a rota mais confiável para saída que segue o schema.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'tool_use is faster because the model skips generating the natural language tokens around the extracted values.',
          pt: 'O tool_use é mais rápido porque o modelo deixa de gerar os tokens de linguagem natural em torno dos valores extraídos.',
        },
        why: {
          en: 'Incorrect. tool_use does not inherently improve speed. Its advantage is schema compliance, not latency.',
          pt: 'Incorreta. O tool_use não melhora a velocidade por natureza. Sua vantagem é a conformidade com o schema, e não a latência.',
        },
        howToMakeCorrect: {
          en: 'Would be a relevant argument only if the question asked about speed, which it does not.',
          pt: 'Seria um argumento relevante apenas se a pergunta fosse sobre velocidade, o que não é o caso.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'tool_use returns the values in a tool_result block that the API has already parsed and type-checked before the response reaches you.',
          pt: 'O tool_use devolve os valores em um bloco tool_result, que a API já analisou e verificou quanto aos tipos antes de a resposta chegar até você.',
        },
        why: {
          en: 'Incorrect. The model’s extracted values arrive in the input field of a tool_use block. tool_result is the block your application sends back with a tool’s output. The guarantee comes from the schema shaping generation, not from the API parsing and type-checking a returned block.',
          pt: 'Incorreta. Os valores extraídos pelo modelo chegam no campo input de um bloco tool_use. O tool_result é o bloco que a sua aplicação envia de volta com a saída de uma tool. A garantia vem do schema moldando a geração, e não de a API analisar e verificar os tipos de um bloco devolvido.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'tool_use lets the API validate the returned JSON against the schema after generation and retry automatically when it does not match.',
          pt: 'O tool_use permite que a API valide o JSON devolvido contra o schema depois da geração e refaça a chamada automaticamente quando não corresponder.',
        },
        why: {
          en: 'Incorrect. The API does not check the output and retry. With strict mode, the schema constrains generation itself. Without it, the schema guides generation and nothing validates the result. Validating and retrying is a pattern you build in your own application when you need a check after generation.',
          pt: 'Incorreta. A API não verifica a saída nem refaz a chamada. Com o modo strict, o schema restringe a própria geração. Sem ele, o schema orienta a geração e nada valida o resultado. Validar e refazer é um padrão que você implementa na sua aplicação quando precisa de uma verificação depois da geração.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 4.3 of the exam guide names tool_use with JSON schemas as the most reliable route to guaranteed, schema-compliant output, and it removes the syntax errors that prompt-based JSON invites. The current docs refine how strong that is. Strict tool use (strict: true on the tool) makes the tool inputs follow the schema strictly; without it, the schema guides generation, but nothing guarantees the result. Structured outputs give a fixed JSON response shape. Schema conformance still does not prevent semantic errors, such as values in the wrong fields or line items that do not sum to the total, so content validation remains necessary. Option B confuses latency with schema compliance, option C misplaces the guarantee, and option D describes a validate-and-retry step that the API does not perform.',
      pt: 'A Task 4.3 do guia de estudo indica o tool_use com schemas JSON como a rota mais confiável para uma saída garantida e conforme o schema, e ela elimina os erros de sintaxe que o JSON por prompt favorece. A documentação atual refina essa força. O strict tool use (strict: true na tool) faz os inputs da tool seguirem o schema à risca; sem ele, o schema orienta a geração, mas nada garante o resultado. As saídas estruturadas fixam o formato JSON da resposta. Mesmo assim, a conformidade com o schema não impede erros semânticos, como valores nos campos errados ou itens que não somam o total, então a validação do conteúdo continua necessária. A opção B confunde latência com conformidade, a C coloca a garantia no lugar errado, e a D descreve uma validação e retentativa automática que a API não faz.',
    },
    workedExample: {
      en: 'Before: the prompt asks for JSON with five fields. Most replies parse, but some arrive with a sentence before the brace, a missing closing bracket, or a trailing comma, and the parser fails.\nAfter: the same five fields are the input schema of an extraction tool with strict: true. The model fills the tool input against that schema, so the parser receives a structured object. Content errors, such as a total in the wrong field, still need a separate check.',
      pt: 'Antes: o prompt pede JSON com cinco campos. A maioria das respostas faz o parse, mas algumas chegam com uma frase antes da chave, um colchete de fechamento faltando ou uma vírgula sobrando, e o parser falha.\nDepois: os mesmos cinco campos são o schema de input de uma tool de extração com strict: true. O modelo preenche o input da tool seguindo o schema, então o parser recebe um objeto estruturado. Erros de conteúdo, como um total no campo errado, ainda exigem uma verificação separada.',
    },
    keyTakeaway: {
      en: 'Exam pattern: syntax reliability → tool_use with a JSON schema; schema conformance on tool inputs → strict: true; content accuracy → still needs semantic validation.',
      pt: 'Padrão do exame: confiabilidade de sintaxe → tool_use com schema JSON; conformidade com o schema nos inputs da tool → strict: true; precisão do conteúdo → continua exigindo validação semântica.',
    },
    domainHint: {
      en: 'D4 · 4.3 Structured output with tool use',
      pt: 'D4 · 4.3 Saída estruturada com tool use',
    },
  },
  {
    id: 33,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'An extraction pipeline uses tool_use with a schema that has 15 required fields. For some document types, only 8 of those fields ever appear in the source material. The model consistently fabricates plausible values for the missing 7, and the instruction ‘do not fabricate data’ has not helped. The team is split between keeping the schema as it is with tighter downstream checks and redesigning the schema. Both camps want one schema for all document types. The invented values are plausible enough that no downstream check can tell them from real ones. Which approach is correct and why?',
      pt: 'Um pipeline de extração usa tool_use com um schema que tem 15 campos obrigatórios. Para alguns tipos de documento, apenas 8 desses campos aparecem no material de origem. O modelo fabrica de forma consistente valores plausíveis para os 7 que faltam, e a instrução ‘não invente dados’ não ajudou. O time está dividido entre manter o schema como está, com verificações mais rígidas depois da extração, e redesenhar o schema. As duas equipes querem um único schema para todos os tipos de documento. Os valores inventados são plausíveis o bastante para que nenhuma verificação posterior consiga distingui-los dos reais. Qual abordagem está correta, e por quê?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Redesign the schema to make the 7 sometimes-absent fields optional/nullable, allowing the model to return null instead of fabricating',
          pt: 'Redesenhar o schema para tornar os 7 campos às vezes ausentes opcionais/nullable, permitindo que o modelo devolva null em vez de inventar valores',
        },
        why: {
          en: 'Correct. Making fields optional/nullable when source data may be absent removes the schema-level pressure to fabricate. The model can legitimately return null for missing information, which is a correct representation of reality. This addresses the root cause at the schema level.',
          pt: 'Correta. Tornar os campos opcionais ou nullable quando o dado de origem pode estar ausente tira do schema a pressão para inventar valores. O modelo pode devolver null, de forma legítima, para informação ausente, o que representa corretamente a realidade. Isso resolve a causa-raiz no nível do schema.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Create a separate extraction schema for each document type, containing only the fields that actually appear in that type’s source material',
          pt: 'Criar um schema de extração separado para cada tipo de documento, contendo apenas os campos que de fato aparecem no material de origem desse tipo',
        },
        why: {
          en: 'Incorrect. Multiple schemas break the one-schema requirement the scenario states, add maintenance complexity, and need document type classification before extraction. Making fields nullable in a single schema is simpler and equally effective.',
          pt: 'Incorreta. Vários schemas quebram a exigência de um único schema que o cenário define, aumentam a complexidade de manutenção e exigem classificar o tipo do documento antes da extração. Tornar os campos nullable em um único schema é mais simples e igualmente eficaz.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the team were free to use a separate schema per document type, since each schema could then drop the fields that never appear.',
          pt: 'Ficaria correta apenas se o time pudesse usar um schema separado por tipo de documento, já que cada schema poderia então retirar os campos que nunca aparecem.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Keep the schema and add field descriptions saying where each of the 7 values usually appears in the document',
          pt: 'Manter o schema e acrescentar descrições de campo dizendo onde cada um dos 7 valores costuma aparecer no documento',
        },
        why: {
          en: 'Incorrect. Field descriptions help the model find a value that is in the document but easy to overlook. Here the 7 values are not in the source at all, so the required fields still push the model to invent them. The fix has to let the schema represent absence.',
          pt: 'Incorreta. Descrições de campo ajudam o modelo a encontrar um valor que está no documento, mas é fácil de deixar passar. Aqui, os 7 valores não estão na origem, então os campos obrigatórios continuam empurrando o modelo a inventá-los. A correção precisa permitir que o schema represente a ausência.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the 7 values were present in the documents but hard to locate, since descriptions help the model find values that exist.',
          pt: 'Ficaria correta se os 7 valores estivessem presentes nos documentos, mas fossem difíceis de localizar, já que descrições ajudam o modelo a achar valores que existem.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Keep all fields required and add post-extraction validation to detect and remove fabricated values',
          pt: 'Manter todos os campos obrigatórios e acrescentar uma validação pós-extração para detectar e remover valores inventados',
        },
        why: {
          en: 'Incorrect. Post-extraction validation cannot tell the fabricated values from correct ones, and the question says so outright: they are plausible by design. The schema itself forces fabrication by making all fields required.',
          pt: 'Incorreta. A validação pós-extração não consegue separar os valores inventados dos corretos, e a questão diz isso expressamente: eles são plausíveis por construção. O próprio schema força a fabricação ao tornar todos os campos obrigatórios.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the fabricated values were implausible or inconsistent with the rest of the record, since then a downstream check could catch them.',
          pt: 'Ficaria correta se os valores inventados fossem implausíveis ou inconsistentes com o restante do registro, já que aí uma verificação posterior poderia pegá-los.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'The root cause is in the schema. With 15 required fields and only 8 present in some documents, the schema itself pushes the model to fill the gap, so it fabricates. The guide’s Task 4.4 skills call for designing fields as optional (nullable) when the source may not contain the information, so the model can return null instead of inventing values. Task 4.3 lists required versus optional fields as a core schema design consideration. A prompt instruction such as “do not fabricate” competes with a schema that demands a value, and here it has not won. One schema with nullable fields also keeps the scenario’s single-schema requirement, which separate schemas would break. Downstream checks cannot help when the invented values look real, so the fix belongs in the schema.',
      pt: 'A causa-raiz está no schema. Com 15 campos obrigatórios e apenas 8 presentes em alguns documentos, o próprio schema empurra o modelo a preencher a lacuna, e ele então inventa valores. As habilidades da Task 4.4 do guia de estudo pedem campos opcionais (nullable) quando a origem pode não conter a informação, para que o modelo devolva null em vez de inventar. A Task 4.3 lista campos obrigatórios versus opcionais como uma consideração central de design do schema. Uma instrução de prompt como “não invente dados” compete com um schema que exige um valor, e aqui ela não tem vencido. Um único schema com campos nullable também preserva a exigência de um único schema do cenário, que schemas separados quebrariam. Verificações posteriores não ajudam quando os valores inventados parecem reais, então a correção pertence ao schema.',
    },
    workedExample: {
      en: 'Before: the schema marks all 15 fields as required. A document with only 8 of them comes back with 7 invented values that look plausible, and the downstream check passes them because they look right.\nAfter: the 7 sometimes-absent fields are nullable. The same document returns the 8 real values and null for the 7 that are missing. The record is honest, and a downstream check can flag the nulls for review instead of letting invented values through.',
      pt: 'Antes: o schema marca os 15 campos como obrigatórios. Um documento com apenas 8 deles volta com 7 valores inventados que parecem plausíveis, e a verificação posterior os deixa passar porque parecem corretos.\nDepois: os 7 campos às vezes ausentes são nullable. O mesmo documento devolve os 8 valores reais e null nos 7 que faltam. O registro fica honesto, e a verificação posterior pode marcar os nulls para revisão, em vez de deixar valores inventados passarem.',
    },
    keyTakeaway: {
      en: 'Exam pattern: a required field the source cannot fill → the model fabricates; make it optional or nullable in one schema; post-extraction checks cannot catch plausible inventions.',
      pt: 'Padrão do exame: campo obrigatório que a origem não consegue preencher → o modelo inventa; torne-o opcional ou nullable em um único schema; verificações posteriores não pegam invenções plausíveis.',
    },
    domainHint: {
      en: 'D4 · 4.3 Structured output with tool use',
      pt: 'D4 · 4.3 Saída estruturada com tool use',
    },
  },
  {
    id: 34,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'An invoice-extraction pipeline mislabels fields on documents where the correct interpretation is ambiguous, and returns empty fields on layouts that differ from its usual structure. Suppliers send new layouts every month, and the prompt is close to its token budget. Which few-shot practices should you apply?',
      pt: 'Um pipeline de extração de faturas classifica campos de forma errada em documentos em que a interpretação correta é ambígua, e devolve campos vazios em layouts que fogem da estrutura habitual. Os fornecedores enviam novos layouts todo mês, e o prompt está perto do limite de tokens. Quais práticas de few-shot você deve aplicar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add an example for every document variant seen in production so far.',
          pt: 'Adicionar um exemplo para cada variante de documento vista em produção até agora.',
        },
        why: {
          en: 'Incorrect. Volume is not the fix. An example for every variant outgrows the token budget the scenario sets, since new layouts keep arriving, and a handful of targeted examples for the ambiguity beats exhaustive coverage.',
          pt: 'Incorreta. Volume não é a solução. Um exemplo para cada variante estoura o limite de tokens que o cenário define, já que novos layouts continuam chegando, e um punhado de exemplos direcionados à ambiguidade vale mais do que uma cobertura exaustiva.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the token budget had no limit and the layouts were known in advance, so exhaustive coverage were affordable and complete.',
          pt: 'Ficaria correta apenas se o limite de tokens não existisse e os layouts fossem conhecidos de antemão, tornando a cobertura exaustiva viável e completa.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Use examples showing correct extraction from varied document structures to fix empty or null extraction of required fields.',
          pt: 'Usar exemplos que mostrem a extração correta de estruturas de documento variadas, para corrigir a extração vazia ou nula de campos obrigatórios.',
        },
        why: {
          en: 'Correct. Examples across varied document structures fix empty or null extraction of fields that are present, which is the few-shot remedy for unreliable extraction. Fabrication of absent data is handled by nullable schema fields instead. Task 4.2 of the exam guide names this use directly.',
          pt: 'Correta. Exemplos de estruturas variadas corrigem a extração vazia ou nula de campos que estão presentes, que é o remédio de few-shot para extração não confiável. A invenção de dados ausentes é tratada por campos nullable no schema. A Task 4.2 do guia de estudo cita esse uso diretamente.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Replace the examples with a longer natural-language description of each field.',
          pt: 'Substituir os exemplos por uma descrição mais longa, em linguagem natural, de cada campo.',
        },
        why: {
          en: 'Incorrect. Prose descriptions leave the expected mapping open to interpretation, which is the ambiguity the pipeline already fails on. Examples communicate the mapping more reliably than more prose, and a longer description also consumes the token budget.',
          pt: 'Incorreta. Descrições em prosa deixam o mapeamento esperado aberto à interpretação, justamente a ambiguidade em que o pipeline já falha. Exemplos comunicam o mapeamento com mais confiabilidade do que mais texto, e uma descrição mais longa ainda consome o limite de tokens.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the failures came from missing field definitions rather than from ambiguous interpretation, since then a fuller description would close the gap.',
          pt: 'Ficaria correta apenas se as falhas viessem da falta de definição dos campos, e não de interpretação ambígua, já que aí uma descrição mais completa fecharia a lacuna.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Create two to four targeted examples for the ambiguous cases, showing why one interpretation is chosen.',
          pt: 'Criar de dois a quatro exemplos direcionados para os casos ambíguos, mostrando por que uma interpretação é escolhida.',
        },
        why: {
          en: 'Correct. Targeted examples that demonstrate the reasoning are the guide’s specific remedy for ambiguous cases. A small set is enough, and it fits the token budget.',
          pt: 'Correta. Exemplos direcionados que demonstram o raciocínio são o remédio específico que o guia indica para casos ambíguos. Um conjunto pequeno basta e cabe no limite de tokens.',
        },
      },
    ],
    correct: ['B', 'D'],
    explanation: {
      en: 'Two practices fit the two failures. Empty or null fields on present data are a coverage problem: examples drawn from varied document structures teach the model where values sit in unfamiliar layouts (Task 4.2). Mislabeled fields on ambiguous documents are a reasoning problem: a few targeted examples that show why one interpretation is chosen over plausible alternatives address it (Task 4.2). Both fit the token budget. Exhaustive coverage (A) outgrows the budget as layouts keep arriving, and prose descriptions (C) leave the mapping open to the same ambiguity. Fabricated values for absent data are a schema question, handled by nullable fields (Task 4.4), not by more examples.',
      pt: 'Duas práticas respondem às duas falhas. Campos vazios ou nulos em dados presentes são um problema de cobertura: exemplos tirados de estruturas de documento variadas ensinam o modelo onde os valores ficam em layouts desconhecidos (Task 4.2). Campos classificados de forma errada em documentos ambíguos são um problema de raciocínio: alguns exemplos direcionados, que mostram por que uma interpretação foi escolhida em vez de alternativas plausíveis, resolvem isso (Task 4.2). As duas cabem no limite de tokens. A cobertura exaustiva (A) estoura o limite à medida que novos layouts chegam, e as descrições em prosa (C) deixam o mapeamento aberto à mesma ambiguidade. Valores inventados para dados ausentes são uma questão de schema, resolvida por campos nullable (Task 4.4), e não por mais exemplos.',
    },
    workedExample: {
      en: 'Before: an invoice labels the buyer’s address as the supplier’s, because both appear in the same block. Another supplier’s layout puts the total at the top, and the pipeline returns empty fields. The prompt has grown with long descriptions and is near its limit.\nAfter: the prompt carries two targeted examples for the ambiguous block, each showing why the supplier is the one who issued the invoice. It also carries a few examples from different layouts, including the top-total one. The descriptions are shorter, and the prompt fits the budget again.',
      pt: 'Antes: uma fatura rotula o endereço do comprador como o do fornecedor, porque os dois aparecem no mesmo bloco. Outro fornecedor coloca o total no topo, e o pipeline devolve campos vazios. O prompt cresceu com descrições longas e está perto do limite.\nDepois: o prompt traz dois exemplos direcionados para o bloco ambíguo, cada um mostrando por que o fornecedor é quem emitiu a fatura. Também traz alguns exemplos de layouts diferentes, incluindo o do total no topo. As descrições ficaram mais curtas, e o prompt volta a caber no limite.',
    },
    keyTakeaway: {
      en: 'Exam pattern: ambiguous interpretation → two to four targeted examples that show the reasoning; empty fields on varied layouts → examples across varied document structures; absent data → nullable schema fields, not examples.',
      pt: 'Padrão do exame: interpretação ambígua → de dois a quatro exemplos direcionados que mostram o raciocínio; campos vazios em layouts variados → exemplos de estruturas variadas; dados ausentes → campos nullable no schema, e não exemplos.',
    },
    domainHint: {
      en: 'D4 · 4.2 Few-shot prompting',
      pt: 'D4 · 4.2 Prompting com few-shot',
    },
  },
  {
    id: 35,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'The pipeline validates each tool_use extraction against a Pydantic model with model_validate(). Validation succeeds and every field has the correct type, yet extracted totals still disagree with the documents’ stated totals. What explains this, and what is the fix?',
      pt: 'O pipeline valida cada extração de tool_use contra um modelo Pydantic com model_validate(). A validação passa e todo campo tem o tipo correto, mas os totais extraídos continuam divergindo dos totais declarados nos documentos. O que explica isso, e qual é a correção?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Type checks passed but no rule relates the totals; add a model validator for the sum rule and route its errors into retries',
          pt: 'As verificações de tipo passaram, mas nenhuma regra relaciona os totais; adicione um validador de modelo para a regra da soma e encaminhe os erros dele para novas tentativas',
        },
        why: {
          en: 'Correct. Schema conformance and semantic correctness are different layers. Schema-level validation covers types and required fields, and the sum relationship between two fields must be written as a model validator. Its specific error message then drives the retry-with-error-feedback loop, sent back with the document and the failed extraction.',
          pt: 'Correta. Conformidade com o schema e correção semântica são camadas diferentes. A validação no nível do schema cobre tipos e campos obrigatórios, e a relação de soma entre dois campos precisa ser escrita como um validador de modelo. A mensagem de erro dele então alimenta o laço de retentativa com feedback de erro, enviada de volta com o documento e a extração que falhou.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The responses are hitting max_tokens and dropping line items, so raise the output limit',
          pt: 'As respostas estão atingindo max_tokens e deixando de fora itens de linha, então aumente o limite de saída',
        },
        why: {
          en: 'Incorrect. A response cut off at max_tokens ends with an incomplete tool call, which would fail validation. Yet every extraction here passed. The totals disagree because no rule compares them.',
          pt: 'Incorreta. Uma resposta cortada em max_tokens termina com uma chamada de tool incompleta, o que falharia na validação. Mas todas as extrações aqui passaram. Os totais divergem porque nenhuma regra os compara.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the extractions were failing validation with truncated tool calls, since then the output limit would be the cause.',
          pt: 'Ficaria correta apenas se as extrações estivessem falhando na validação com chamadas de tool truncadas, já que aí o limite de saída seria a causa.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The schema needs numeric minimum and maximum constraints on the stated_total field so that mismatched totals are rejected at parse time',
          pt: 'O schema precisa de restrições numéricas de mínimo e máximo no campo stated_total, para que totais divergentes sejam rejeitados já na análise',
        },
        why: {
          en: 'Incorrect. A per-field range cannot express a relationship between two fields. The mismatch is detectable only by comparing them in validation code.',
          pt: 'Incorreta. Um intervalo por campo não consegue expressar uma relação entre dois campos. A divergência só é detectável comparando-os em código de validação.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the totals were invalid for a fixed reason that a range on one field could express, such as a total that must never be negative.',
          pt: 'Ficaria correta apenas se os totais fossem inválidos por um motivo fixo que um intervalo em um só campo expressasse, como um total que nunca pode ser negativo.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'model_validate() is failing silently; pin an older Pydantic version until the regression is fixed',
          pt: 'O model_validate() está falhando em silêncio; fixe uma versão mais antiga do Pydantic até que a regressão seja corrigida',
        },
        why: {
          en: 'Incorrect. model_validate() did its job: the extraction conforms to the model’s types. Nothing failed silently. The missing check was never defined.',
          pt: 'Incorreta. O model_validate() fez o seu trabalho: a extração está conforme os tipos do modelo. Nada falhou em silêncio. A verificação que faltava nunca foi definida.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if model_validate() were shown to skip checks it should run, which the scenario does not describe.',
          pt: 'Ficaria correta apenas se ficasse demonstrado que o model_validate() deixa de executar verificações que deveria rodar, o que o cenário não descreve.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 4.4 separates schema syntax errors, which tool use eliminates, from semantic errors such as values that do not sum to the total. model_validate() checks types and required fields, and this pipeline passed that layer. The failing rule compares two fields, so it has to be written as a model-level validator in Pydantic, not as a field constraint. The guide’s self-correction pattern is to extract calculated_total alongside stated_total and flag the discrepancy. The validator’s error message then goes back in the retry with the original document and the failed extraction, so the model can correct the figures. Option B blames truncation, but truncated calls would fail validation, and these all passed. Option C tries to express a two-field rule with one field’s range, and option D blames a library that did its job.',
      pt: 'A Task 4.4 do guia de estudo separa erros de sintaxe do schema, que o tool use elimina, de erros semânticos, como valores que não somam o total. O model_validate() verifica tipos e campos obrigatórios, e este pipeline passou nessa camada. A regra que falha compara dois campos, então precisa ser escrita como um validador em nível de modelo no Pydantic, e não como restrição de campo. O padrão de autocorreção do guia é extrair calculated_total ao lado de stated_total e sinalizar a divergência. A mensagem do validador então volta na retentativa, junto do documento original e da extração que falhou, para que o modelo corrija os valores. A opção B culpa um truncamento, mas chamadas truncadas falhariam na validação, e aqui todas passaram. A C tenta expressar uma regra de dois campos com o intervalo de um só, e a D culpa uma biblioteca que fez o seu trabalho.',
    },
    workedExample: {
      en: 'Before: an invoice has line items summing to 1,200.00, but the document states a total of 1,250.00. The extraction returns both numbers as valid decimals, the type check passes, and the record is saved with the mismatch.\nAfter: a model validator compares the sum of the line items with stated_total and raises "line items sum to 1200.00, stated total is 1250.00". The retry sends that message with the document and the failed extraction. The model re-reads the document and corrects the figures or sets conflict_detected, and the record saves only once the totals agree or the conflict is flagged.',
      pt: 'Antes: uma fatura tem itens de linha que somam 1.200,00, mas o documento declara um total de 1.250,00. A extração devolve os dois números como decimais válidos, a verificação de tipo passa, e o registro é salvo com a divergência.\nDepois: um validador de modelo compara a soma dos itens com stated_total e levanta o erro "itens somam 1200.00; total declarado é 1250.00". A retentativa envia essa mensagem junto do documento e da extração que falhou. O modelo relê o documento e corrige os valores ou marca conflict_detected, e o registro só é salvo quando os totais batem ou o conflito fica sinalizado.',
    },
    keyTakeaway: {
      en: 'Exam pattern: type checks pass but fields disagree → a model validator for the cross-field rule; its error message drives the retry with the document and failed output; calculated_total alongside stated_total flags the conflict.',
      pt: 'Padrão do exame: verificações de tipo passam, mas campos divergem → um validador de modelo para a regra entre campos; a mensagem dele alimenta a retentativa com o documento e a saída que falhou; calculated_total ao lado de stated_total sinaliza o conflito.',
    },
    domainHint: {
      en: 'D4 · 4.4 Validation, retry, and feedback loops',
      pt: 'D4 · 4.4 Validação, retentativas e laços de feedback',
    },
  },
  {
    id: 36,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'An extraction pipeline processes 50-page legal contracts in a single API call. It captures parties and dates from the first few pages but misses key financial terms in later pages, and occasionally contradicts itself across fields. A colleague suggests simply increasing the context window. What is the correct diagnosis and fix?',
      pt: 'Um pipeline de extração processa contratos jurídicos de 50 páginas em uma única chamada de API. Ele captura partes e datas das primeiras páginas, mas deixa de fora termos financeiros importantes nas páginas finais, e às vezes se contradiz entre campos. Um colega sugere simplesmente aumentar a janela de contexto. Qual é o diagnóstico e a correção corretos?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The model drifts from the schema; force the extraction tool with tool_choice on every call',
          pt: 'O modelo se afasta do schema; force a tool de extração com tool_choice em toda chamada',
        },
        why: {
          en: 'Incorrect. tool_choice makes Claude call the named tool, which shapes the output but not which parts of a 50-page contract Claude attends to. The failure is missing financial terms on later pages and contradictions across fields, which is attention spread over the whole document. Per-section passes with a reconciliation pass fix that.',
          pt: 'Incorreta. O tool_choice faz o Claude chamar a tool nomeada, o que molda a saída, mas não define quais partes de um contrato de 50 páginas ele analisa. A falha são termos financeiros ausentes nas páginas finais e contradições entre campos, o que indica atenção diluída pelo documento inteiro. Passadas por seção com uma passada de reconciliação resolvem isso.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the output were failing the schema itself, with malformed or missing fields, rather than missing content from later pages.',
          pt: 'Ficaria correta apenas se a saída estivesse falhando no próprio schema, com campos malformados ou faltando, e não com conteúdo ausente das páginas finais.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Split the schema into three smaller extraction calls, each reading the full contract for its own group of fields',
          pt: 'Dividir o schema em três chamadas de extração menores, cada uma lendo o contrato inteiro para o seu grupo de campos',
        },
        why: {
          en: 'Incorrect. Smaller schemas help when the model struggles to fill many fields in one call. Here each call still reads all 50 pages in one pass, so the financial terms on later pages stay under-attended in every call.',
          pt: 'Incorreta. Schemas menores ajudam quando o modelo tem dificuldade para preencher muitos campos em uma chamada. Aqui, cada chamada ainda lê as 50 páginas de uma vez, então os termos financeiros das páginas finais continuam pouco atendidos em todas as chamadas.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if each call read only the pages relevant to its fields, so that no call had to attend to the whole contract at once.',
          pt: 'Ficaria correta se cada chamada lesse apenas as páginas relevantes aos seus campos, de modo que nenhuma precisasse atender ao contrato inteiro de uma vez.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Run the full extraction three times and take the most common value for each field',
          pt: 'Rodar a extração completa três vezes e ficar com o valor mais frequente de cada campo',
        },
        why: {
          en: 'Incorrect. Multiple passes on the full document suffer from the same attention dilution pattern. The model will repeatedly extract early-page data well and miss later-page data.',
          pt: 'Incorreta. Várias passadas sobre o documento inteiro sofrem do mesmo padrão de diluição de atenção. O modelo vai repetidamente extrair bem os dados das primeiras páginas e deixar de lado os das páginas finais.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if each run were given a different section of the contract, so that no run had to attend to the whole document.',
          pt: 'Ficaria correta apenas se cada execução recebesse uma seção diferente do contrato, de modo que nenhuma precisasse atender ao documento inteiro.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'This is attention dilution; split into per-section extraction passes plus a cross-section reconciliation pass.',
          pt: 'Isso é diluição de atenção; divida em passadas de extração por seção, mais uma passada de reconciliação entre seções.',
        },
        why: {
          en: 'Correct. Long documents cause attention dilution: the model attends thoroughly to early content but loses focus on later sections. Per-section passes give each part dedicated attention, and the integration pass catches contradictions and reconciles fields across sections.',
          pt: 'Correta. Documentos longos causam diluição de atenção: o modelo atende bem ao conteúdo inicial, mas perde o foco nas seções finais. As passadas por seção dão a cada parte atenção dedicada, e a passada de integração pega as contradições e reconcilia os campos entre as seções.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 4.6 of the exam guide names the fix: multi-pass review, with focused per-section passes for local extraction and a separate integration pass for cross-section data flow, to avoid attention dilution and contradictory findings. Task 5.1 describes the related lost-in-the-middle effect, where long inputs can lose findings from parts of the document. A bigger context window, the colleague’s idea, does not fix attention quality, because the model still spreads its attention over the whole input. The guide’s own sample answer on a 14-file review makes the same point. Option A treats the symptom as a schema problem, option B keeps every call reading the full contract, and option C repeats the same full-document attention three times and votes on the results.',
      pt: 'A Task 4.6 do guia de estudo indica a correção: revisão em várias passadas, com passadas focadas por seção para a extração local e uma passada de integração separada para o fluxo de dados entre seções, evitando diluição de atenção e achados contraditórios. A Task 5.1 descreve o efeito relacionado "lost in the middle", em que entradas longas podem perder achados de partes do documento. Uma janela de contexto maior, ideia do colega, não resolve a qualidade da atenção, porque o modelo continua espalhando a atenção pela entrada inteira. A resposta de exemplo do próprio guia, sobre a revisão de 14 arquivos, diz o mesmo. A opção A trata o sintoma como problema de schema, a B mantém cada chamada lendo o contrato inteiro, e a C repete três vezes a mesma atenção sobre o documento inteiro e vota nos resultados.',
    },
    workedExample: {
      en: 'Before: one call receives all 50 pages. The parties and dates from page 3 come back correct, but the payment schedule on page 41 is missing, and the total in the summary contradicts the figure in clause 12.\nAfter: one pass per section extracts its own fields with full attention, and a final integration pass receives those outputs, reconciles the total against the schedule, and flags any conflict it cannot resolve.',
      pt: 'Antes: uma chamada recebe as 50 páginas. As partes e datas da página 3 voltam corretas, mas o cronograma de pagamento da página 41 não aparece, e o total do resumo contradiz o valor da cláusula 12.\nDepois: uma passada por seção extrai os próprios campos com atenção dedicada, e uma passada final de integração recebe esses resultados, reconcilia o total com o cronograma e sinaliza qualquer conflito que não consiga resolver.',
    },
    keyTakeaway: {
      en: 'Exam pattern: a long input with good early results and missing later content → attention dilution; fix with per-section passes plus an integration pass; a bigger context window is not the fix.',
      pt: 'Padrão do exame: entrada longa, com bons resultados no início e conteúdo faltando no final → diluição de atenção; corrija com passadas por seção mais uma passada de integração; uma janela de contexto maior não é a correção.',
    },
    domainHint: {
      en: 'D4 · 4.6 Multi-instance and multi-pass review',
      pt: 'D4 · 4.6 Revisão multi-instância e multi-passada',
    },
  },
  {
    id: 37,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'A validation-retry loop still fails on the same documents after three attempts each. In which situations will further retries not help?',
      pt: 'Um laço de validação e retentativa continua falhando nos mesmos documentos, mesmo após três tentativas em cada um. Em quais situações novas retentativas não vão ajudar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The required information is simply absent from the source document.',
          pt: 'A informação exigida simplesmente não está no documento de origem.',
        },
        why: {
          en: 'Correct. No amount of retrying makes missing information appear. Retries fix errors the model can correct from feedback, and absent data is the limit of that: the model cannot extract what the source does not contain.',
          pt: 'Correta. Nenhuma quantidade de retentativas faz uma informação ausente aparecer. As retentativas corrigem erros que o modelo consegue corrigir com feedback, e dado ausente é o limite disso: o modelo não consegue extrair o que a fonte não contém.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The validation service timed out on the last attempt.',
          pt: 'O serviço de validação atingiu timeout na última tentativa.',
        },
        why: {
          en: 'Incorrect. A timeout is a transient failure, which is precisely the class of error a retry is likely to resolve.',
          pt: 'Incorreta. Um timeout é uma falha transitória, justamente a classe de erro que uma nova tentativa tende a resolver.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the timeout were persistent, such as a validation service that is misconfigured or removed, so that every retry would fail the same way.',
          pt: 'Ficaria correta apenas se o timeout fosse persistente, como um serviço de validação mal configurado ou desativado, de modo que toda retentativa falhasse da mesma forma.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The model placed a correct value in the wrong field on the last attempt.',
          pt: 'O modelo colocou um valor correto no campo errado na última tentativa.',
        },
        why: {
          en: 'Incorrect. A value in the wrong field is a semantic validation error. A retry that names the misplaced field gives the model what it needs to move the value on the next attempt.',
          pt: 'Incorreta. Um valor no campo errado é um erro de validação semântica. Uma retentativa que aponta o campo incorreto dá ao modelo o que ele precisa para mover o valor na próxima tentativa.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the feedback gave no direction at all, for example a validator that reports only "invalid" without saying which field is wrong, so the retry could not guide the correction.',
          pt: 'Ficaria correta apenas se o feedback não desse nenhuma direção, por exemplo um validador que informa apenas "inválido" sem dizer qual campo está errado, de modo que a retentativa não conseguisse orientar a correção.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The information exists only in an external document that is not provided in context.',
          pt: 'A informação existe apenas em um documento externo que não foi fornecido no contexto.',
        },
        why: {
          en: 'Correct. Retries cannot reach data outside the model’s context. The fix is supplying the external document, not another attempt.',
          pt: 'Correta. Retentativas não alcançam dados fora do contexto do modelo. A correção é fornecer o documento externo, e não fazer outra tentativa.',
        },
      },
    ],
    correct: ['A', 'D'],
    explanation: {
      en: 'Task 4.4 lists the limits of retry. Retries work for errors the model can fix from feedback: format mismatches, structural output errors, and semantic errors like a value in the wrong field, where the retry names the misplaced field. They stop working when the input cannot supply the answer. If the required information is absent from the source document (A), no attempt will produce it. The guide’s Exercise 3 asks you to track this exact split: retries for format mismatches, and no retries for information absent from the source. If the information exists only in an external document that was not provided (D), the model cannot reach it, so the fix is supplying that document. A timeout (B) is a transient failure, the class of error a retry is meant to handle. Option C is a semantic error, which feedback naming the field can correct.',
      pt: 'A Task 4.4 do guia de estudo lista os limites do retry. As retentativas funcionam para erros que o modelo consegue corrigir com feedback: incompatibilidade de formato, erros de estrutura na saída e erros semânticos, como um valor no campo errado, em que a retentativa aponta o campo incorreto. Elas deixam de funcionar quando a entrada não contém a resposta. Se a informação exigida está ausente do documento de origem (A), nenhuma tentativa vai produzi-la. O Exercício 3 do guia pede justamente que você separe esses casos: retentativas para incompatibilidades de formato e nenhuma retentativa para informação ausente da fonte. Se a informação existe apenas em um documento externo que não foi fornecido (D), o modelo não tem como acessá-la, então a correção é fornecer esse documento. Um timeout (B) é uma falha transitória, a classe de erro que a retentativa existe para tratar. A opção C é um erro semântico, que o feedback apontando o campo consegue corrigir.',
    },
    workedExample: {
      en: 'Before: a contract extractor returns null for governing_law in 12 documents. The validation-retry loop sends each failure back three times, and the nulls come back unchanged every time. Of the 12 files, 9 contain no governing-law clause at all, and 3 refer to an exhibit stored in a separate file that was never included in the request.\nAfter: the 9 files are recorded as not found. The schema allows null for this field, so that is a valid result, and no retry runs. The 3 exhibit files are sent again with the exhibit attached, and the retry succeeds. A date returned as "March 3" instead of an ISO 8601 date gets a retry that names the format error, and that error does get fixed.',
      pt: 'Antes: um extrator de contratos devolve null para governing_law em 12 documentos. O laço de validação e retentativa reenvia cada falha três vezes, e os nulos voltam iguais a cada vez. Dos 12 arquivos, 9 não têm nenhuma cláusula de lei aplicável, e 3 se referem a um anexo guardado em outro arquivo, que nunca foi incluído na requisição.\nDepois: os 9 arquivos são registrados como não encontrados. O schema aceita null nesse campo, então esse é um resultado válido e nenhuma retentativa é feita. Os 3 arquivos com anexo são enviados de novo com o anexo incluído, e a retentativa funciona. Uma data devolvida como "March 3" em vez de uma data ISO 8601 recebe uma retentativa que aponta o erro de formato, e esse erro, sim, é corrigido.',
    },
    keyTakeaway: {
      en: 'Exam pattern: retry when the model can fix the output from feedback (format, structure, a value in the wrong field); stop retrying when the answer is absent from the source or lives in a document that was not provided. For absent data, make the field nullable; for a missing document, supply it.',
      pt: 'Padrão do exame: faça retentativa quando o modelo consegue corrigir a saída com feedback (formato, estrutura, valor no campo errado); pare de repetir quando a resposta está ausente da fonte ou em um documento que não foi fornecido. Para dado ausente, torne o campo nullable; para documento faltando, forneça-o.',
    },
    domainHint: {
      en: 'D4 · 4.4 Validation, retry, and feedback loops',
      pt: 'D4 · 4.4 Validação, retentativas e laços de feedback',
    },
  },
  {
    id: 38,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'A batch of 500 extraction requests has been submitted successfully. What must the client do before it can read any of the results?',
      pt: 'Um lote de 500 requisições de extração foi enviado com sucesso. O que o cliente precisa fazer antes de poder ler qualquer um dos resultados?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Poll the batch until its processing_status is "ended", then stream the results.',
          pt: 'Consultar o lote até que processing_status seja "ended", e então fazer o stream dos resultados.',
        },
        why: {
          en: 'Correct. Creating a batch returns immediately. You retrieve the batch until processing_status reads "ended", then read the results stream and correlate each line by custom_id.',
          pt: 'Correta. A criação do lote retorna imediatamente. Você consulta o lote até que processing_status seja "ended", depois lê o stream de resultados e correlaciona cada linha pelo custom_id.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Wait a fixed 24 hours, since that is the guaranteed completion time.',
          pt: 'Esperar 24 horas fixas, já que esse é o tempo garantido de conclusão.',
        },
        why: {
          en: 'Incorrect. Twenty-four hours is a maximum processing window, not a guaranteed completion time. Most batches finish well inside it, and one that overruns comes back expired rather than late.',
          pt: 'Incorreta. Vinte e quatro horas são a janela máxima de processamento, não um tempo garantido de conclusão. A maioria dos lotes termina bem antes disso, e um que estourar o prazo volta como expired, e não como atrasado.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the API guaranteed completion at exactly 24 hours and blocked result access until then, which it does not.',
          pt: 'Ficaria correta apenas se a API garantisse a conclusão em exatamente 24 horas e bloqueasse o acesso aos resultados até lá, o que não acontece.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Subscribe to a webhook, which is the only supported completion signal.',
          pt: 'Assinar um webhook, que é o único sinal de conclusão suportado.',
        },
        why: {
          en: 'Incorrect. Polling the batch is the documented way to detect completion. Treating a webhook as the only signal misreads the API.',
          pt: 'Incorreta. Consultar o lote (polling) é o caminho documentado para detectar a conclusão. Tratar um webhook como o único sinal interpreta mal a API.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the Message Batches API required a webhook subscription and did not expose a retrieve/poll endpoint.',
          pt: 'Ficaria correta apenas se a Message Batches API exigisse assinatura de webhook e não expusesse um endpoint de retrieve/polling.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Read the results immediately, because the create call only returns once every request in the batch has finished.',
          pt: 'Ler os resultados imediatamente, porque a chamada de criação só retorna quando todas as requisições do lote terminarem.',
        },
        why: {
          en: 'Incorrect. Batch creation is asynchronous and returns as soon as the batch is accepted. Reading results before the batch has ended gives you nothing to correlate.',
          pt: 'Incorreta. A criação do lote é assíncrona e retorna assim que o lote é aceito. Ler os resultados antes do lote terminar não devolve nada para correlacionar.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if create were a synchronous call that blocked until every request finished and returned the full result set, which the Batch API does not do.',
          pt: 'Ficaria correta apenas se a criação fosse uma chamada síncrona que bloqueasse até o fim de todas as requisições e devolvesse o conjunto completo de resultados, o que a Batch API não faz.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 4.5 of the exam guide covers the Message Batches API: asynchronous submission, polling for completion, and custom_id for correlating request/response pairs. Creating a batch returns immediately with processing_status in_progress. The client must poll retrieve until processing_status is "ended", then stream the results and match each line by custom_id. Option B confuses the 24-hour maximum window with a guaranteed wait: batches that overrun expire. Option C invents a webhook-only signal; polling is the documented path. Option D treats create as synchronous, which it is not.',
      pt: 'A Task 4.5 do guia de estudo cobre a Message Batches API: envio assíncrono, polling até a conclusão e custom_id para correlacionar pares de requisição e resposta. Criar um lote retorna imediatamente com processing_status in_progress. O cliente precisa consultar o retrieve até que processing_status seja "ended", depois fazer o stream dos resultados e casar cada linha pelo custom_id. A opção B confunde a janela máxima de 24 horas com uma espera garantida: lotes que estouram o prazo expiram. A C inventa um sinal exclusivo por webhook; o polling é o caminho documentado. A D trata a criação como síncrona, o que ela não é.',
    },
    workedExample: {
      en: 'Before: the client submits 500 extraction requests, then immediately calls the results endpoint. The response is empty, and there is nothing to match by custom_id.\nAfter: the client polls retrieve every minute. When processing_status flips to "ended", it streams the results file, matches each line by custom_id, and resubmits only the expired or errored ids.',
      pt: 'Antes: o cliente envia 500 requisições de extração e chama imediatamente o endpoint de resultados. A resposta vem vazia, e não há nada para casar pelo custom_id.\nDepois: o cliente consulta o retrieve a cada minuto. Quando processing_status passa para "ended", ele faz o stream do arquivo de resultados, casa cada linha pelo custom_id e reenvia apenas os ids expired ou errored.',
    },
    keyTakeaway: {
      en: 'Exam pattern: Message Batches create is async → poll until processing_status is "ended" → stream results and correlate by custom_id; 24 hours is a max window, not a wait timer.',
      pt: 'Padrão do exame: a criação na Message Batches é assíncrona → consulte até processing_status ser "ended" → faça o stream dos resultados e correlacione pelo custom_id; 24 horas é a janela máxima, não um temporizador de espera.',
    },
    domainHint: {
      en: 'D4 · 4.5 Batch processing strategies',
      pt: 'D4 · 4.5 Estratégias de processamento em lote',
    },
  },
  {
    id: 39,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: "Your extraction pipeline has a validation step that checks extracted financial data. When validation fails, the system retries by sending just the original document with the same prompt. Retry success rates are below 10%. The most common failure is the model placing the 'net amount' value in the 'gross amount' field and vice versa. Every other model tested on the same files makes the same mix-up. How should the retry be restructured?",
      pt: "Seu pipeline de extração tem um passo de validação que checa os dados financeiros extraídos. Quando a validação falha, o sistema tenta de novo enviando só o documento original com o mesmo prompt. A taxa de sucesso das retentativas fica abaixo de 10%. A falha mais comum é o modelo colocar o valor de 'net amount' no campo 'gross amount' e vice-versa. Todos os outros modelos testados nos mesmos arquivos cometem a mesma troca. Como a retentativa deve ser reestruturada?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add a post-processing rule that automatically swaps net and gross amounts when validation detects the pattern rather than paying for another model call',
          pt: 'Adicionar uma regra de pós-processamento que troca automaticamente net e gross amounts quando a validação detecta o padrão, em vez de pagar por outra chamada ao modelo',
        },
        why: {
          en: 'Incorrect. Hard-coded swap rules are brittle and mask the underlying extraction error. They also fail if the issue manifests differently in other documents. Error feedback teaches the model to extract correctly. Avoiding a retry call is false economy when the rule silently mislabels documents that do not fit the expected pattern.',
          pt: 'Incorreta. Regras fixas de troca são frágeis e mascaram o erro de extração. Elas também falham se o problema aparecer de outro jeito em outros documentos. O feedback de erro ensina o modelo a extrair corretamente. Evitar a chamada de retentativa é falsa economia quando a regra rotula em silêncio documentos que não seguem o padrão esperado.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the swap were a known, universal labeling convention in every document, and never a real extraction error that needed model correction.',
          pt: 'Ficaria correta apenas se a troca fosse uma convenção de rotulagem conhecida e universal em todo documento, e nunca um erro real de extração que precisasse da correção do modelo.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Increase retries from 1 to 5, since more attempts at the same prompt will eventually produce the correct field mapping by chance',
          pt: 'Aumentar as retentativas de 1 para 5, já que mais tentativas com o mesmo prompt vão acabar produzindo o mapeamento correto dos campos por acaso',
        },
        why: {
          en: 'Incorrect. If the model consistently maps fields incorrectly with the same prompt, more retries without feedback will produce the same incorrect mapping. The model needs to see its specific error.',
          pt: 'Incorreta. Se o modelo mapeia os campos de forma errada de modo consistente com o mesmo prompt, mais retentativas sem feedback vão produzir o mesmo mapeamento incorreto. O modelo precisa ver o erro específico.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the failures were random and independent, so that more identical retries raised the odds of a correct mapping.',
          pt: 'Ficaria correta apenas se as falhas fossem aleatórias e independentes, de modo que mais retentativas idênticas aumentassem a chance de um mapeamento correto.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Send the original document, the failed extraction, and the specific validation error naming the swapped fields.',
          pt: 'Enviar o documento original, a extração que falhou e o erro específico de validação apontando os campos trocados.',
        },
        why: {
          en: 'Correct. Retry-with-error-feedback is dramatically more effective than naive retries. Seeing the specific mistake (net and gross amounts swapped) and the validation error lets the model do targeted self-correction instead of repeating the same misinterpretation.',
          pt: 'Correta. A retentativa com feedback de erro é bem mais eficaz do que a retentativa ingênua. Ver o erro específico (net e gross amounts trocados) e a mensagem de validação permite ao modelo uma autocorreção direcionada, em vez de repetir a mesma interpretação errada.',
        },
      },
      {
        key: 'D',
        text: {
          en: "Switch to a different model for the retry, and avoid the original model's persistent field-mapping bias",
          pt: 'Trocar para um modelo diferente na retentativa, e evitar o viés persistente de mapeamento de campos do modelo original',
        },
        why: {
          en: "Incorrect. The question says every other model tested makes the same mix-up, so the issue is the absence of error context in the retry, not a model-specific bias. Any model retrying without seeing the specific validation error will have a low success rate.",
          pt: 'Incorreta. A questão diz que todos os outros modelos testados cometem a mesma troca, então o problema é a ausência de contexto de erro na retentativa, e não um viés específico do modelo. Qualquer modelo que tente de novo sem ver o erro específico de validação terá uma taxa de sucesso baixa.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if other models already extracted the fields correctly on the same files, which would point to a model-specific bias rather than missing feedback.',
          pt: 'Ficaria correta apenas se os outros modelos já extraíssem os campos corretamente nos mesmos arquivos, o que apontaria para um viés específico do modelo, e não para feedback ausente.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'Task 4.4 of the exam guide names retry-with-error-feedback: append the specific validation errors to the prompt on retry so the model can correct itself. The skills list the follow-up that includes the original document, the failed extraction, and the specific validation errors. The current retry sends only the document with the same prompt, so the model repeats the same misinterpretation and success stays under 10%. Option A papers over the error with a brittle post-processing swap. Option B adds identical retries without feedback. Option D blames a model-specific bias that the scenario already rules out, since every other model makes the same mix-up.',
      pt: 'A Task 4.4 do guia de estudo nomeia a retentativa com feedback de erro: anexar os erros específicos de validação ao prompt na retentativa para que o modelo se corrija. As skills listam o follow-up que inclui o documento original, a extração que falhou e os erros específicos de validação. A retentativa atual envia só o documento com o mesmo prompt, então o modelo repete a mesma interpretação errada e o sucesso fica abaixo de 10%. A opção A cobre o erro com uma troca frágil de pós-processamento. A B adiciona retentativas idênticas sem feedback. A D culpa um viés específico do modelo que o cenário já descarta, já que todos os outros modelos cometem a mesma troca.',
    },
    workedExample: {
      en: 'Before: validation fails because net_amount is 1,250.00 and gross_amount is 1,000.00. The retry resends only the invoice and the original prompt. The model swaps the fields again.\nAfter: the retry sends the invoice, the failed extraction, and the message "net_amount and gross_amount appear swapped: net 1250.00 is greater than gross 1000.00". The model places 1,000.00 in net_amount and 1,250.00 in gross_amount, and validation passes.',
      pt: 'Antes: a validação falha porque net_amount é 1.250,00 e gross_amount é 1.000,00. A retentativa reenvia só a fatura e o prompt original. O modelo troca os campos de novo.\nDepois: a retentativa envia a fatura, a extração que falhou e a mensagem "net_amount e gross_amount parecem trocados: net 1250.00 é maior que gross 1000.00". O modelo coloca 1.000,00 em net_amount e 1.250,00 em gross_amount, e a validação passa.',
    },
    keyTakeaway: {
      en: 'Exam pattern: naive retry (same document + same prompt) repeats the same error → restructure as retry-with-error-feedback: original document + failed extraction + specific validation error naming the mistake.',
      pt: 'Padrão do exame: retentativa ingênua (mesmo documento + mesmo prompt) repete o mesmo erro → reestruture como retentativa com feedback de erro: documento original + extração que falhou + erro específico de validação apontando o erro.',
    },
    domainHint: {
      en: 'D4 · 4.4 Validation, retry, and feedback loops',
      pt: 'D4 · 4.4 Validação, retentativas e laços de feedback',
    },
  },
  {
    id: 40,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'Your extraction pipeline uses tool_use with a JSON schema, so outputs always parse. Finance still reports invoices where line items do not sum to the stated total, and where the due date precedes the invoice date. The team wants retries to receive precise, per-field error messages.\n\nWhat should you add?',
      pt: 'Seu pipeline de extração usa tool_use com um JSON schema, então as saídas sempre fazem parse. O financeiro ainda reporta faturas em que os itens de linha não somam o total declarado, e em que a data de vencimento antecede a data da fatura. O time quer que as retentativas recebam mensagens de erro precisas, por campo.\n\nO que você deve adicionar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'A Pydantic model whose validators encode the sum and date-order rules, feeding its validation errors into retries.',
          pt: 'Um modelo Pydantic cujos validadores codificam as regras de soma e de ordem das datas, alimentando as retentativas com os erros de validação.',
        },
        why: {
          en: 'Correct. Cross-field semantic rules live in validation code. Pydantic validators express them and raise per-field errors the retry request can quote verbatim.',
          pt: 'Correta. Regras semânticas entre campos ficam no código de validação. Os validadores do Pydantic as expressam e levantam erros por campo que a retentativa pode citar literalmente.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Tighter JSON schema constraints: numeric minimum and maximum bounds on every amount field and format checks on every date field.',
          pt: 'Restrições mais rígidas no JSON schema: limites mínimo e máximo numéricos em todo campo de valor e checagens de formato em todo campo de data.',
        },
        why: {
          en: 'Incorrect. Range and format constraints check fields in isolation. Both reported failures are relationships between fields, which a JSON schema cannot express.',
          pt: 'Incorreta. Restrições de intervalo e formato checam campos isolados. As duas falhas reportadas são relações entre campos, o que um JSON schema não consegue expressar.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the failures were single-field problems, such as amounts outside a known range or dates in the wrong format, rather than cross-field rules.',
          pt: 'Ficaria correta apenas se as falhas fossem problemas de um único campo, como valores fora de um intervalo conhecido ou datas no formato errado, e não regras entre campos.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'An instruction telling the model to double-check its own extraction in the same request before responding, verifying the line-item sum and date order itself',
          pt: 'Uma instrução pedindo que o modelo revise a própria extração na mesma requisição antes de responder, verificando ele mesmo a soma dos itens e a ordem das datas',
        },
        why: {
          en: 'Incorrect. Same-session self-review retains the generation context and its bias, and produces no machine-readable error for the retry loop to feed back.',
          pt: 'Incorreta. A autoavaliação na mesma sessão mantém o contexto de geração e o seu viés, e não produz um erro legível por máquina para o laço de retentativa alimentar.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the goal were soft guidance inside one call, with no need for machine-readable per-field errors to drive a separate retry.',
          pt: 'Ficaria correta apenas se o objetivo fosse uma orientação leve dentro de uma única chamada, sem precisar de erros por campo legíveis por máquina para dirigir uma retentativa separada.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'A more capable model, since semantic errors indicate the current one is under-powered',
          pt: 'Um modelo mais capaz, já que erros semânticos indicam que o atual está subdimensionado',
        },
        why: {
          en: 'Incorrect. No model tier guarantees semantic correctness. The fix is validation logic around the model, and an upgrade is the maximum-cost non-answer.',
          pt: 'Incorreta. Nenhum nível de modelo garante correção semântica. A correção é lógica de validação em torno do modelo, e um upgrade é a não-resposta de custo máximo.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the failures were syntax or capability gaps that a stronger model already fixed in testing, with no remaining cross-field rules to enforce.',
          pt: 'Ficaria correta apenas se as falhas fossem de sintaxe ou de capacidade que um modelo mais forte já tivesse corrigido nos testes, sem restar regras entre campos para aplicar.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 4.4 of the exam guide separates schema syntax errors, which tool_use already eliminates, from semantic errors such as line items that do not sum to the total. The skills also list self-correction flows that extract calculated_total alongside stated_total and flag date or field conflicts. Both reported failures are cross-field rules: the sum of line items versus the stated total, and due_date versus invoice_date. A JSON schema cannot express those relationships, so they live in validation code. A Pydantic model with custom validators encodes them and raises specific, per-field error messages that feed the retry-with-error-feedback loop. Option B only tightens single-field constraints. Option C keeps self-review in the same generation context and yields no machine-readable error. Option D treats a validation gap as a model-tier problem.',
      pt: 'A Task 4.4 do guia de estudo separa erros de sintaxe do schema, que o tool_use já elimina, de erros semânticos, como itens de linha que não somam o total. As skills também listam fluxos de autocorreção que extraem calculated_total ao lado de stated_total e sinalizam conflitos de data ou de campo. As duas falhas reportadas são regras entre campos: a soma dos itens versus o total declarado, e due_date versus invoice_date. Um JSON schema não consegue expressar essas relações, então elas ficam no código de validação. Um modelo Pydantic com validadores customizados as codifica e levanta mensagens de erro específicas, por campo, que alimentam o laço de retentativa com feedback de erro. A opção B só aperta restrições de campo isolado. A C mantém a autoavaliação no mesmo contexto de geração e não produz erro legível por máquina. A D trata uma lacuna de validação como problema de nível de modelo.',
    },
    workedExample: {
      en: 'Before: tool_use returns a valid JSON object. Line items sum to 1,200.00 while stated_total is 1,250.00, and due_date is earlier than invoice_date. The schema accepts both records, and Finance catches them downstream.\nAfter: a Pydantic model validator compares the sum of the line items with stated_total and checks that due_date is on or after invoice_date. It raises "line items sum to 1200.00, stated total is 1250.00" and "due_date precedes invoice_date". The retry quotes those messages with the document and the failed extraction, and the model corrects the figures or flags the conflict.',
      pt: 'Antes: o tool_use devolve um objeto JSON válido. Os itens somam 1.200,00 enquanto stated_total é 1.250,00, e due_date é anterior a invoice_date. O schema aceita os dois registros, e o financeiro os pega depois.\nDepois: um validador de modelo Pydantic compara a soma dos itens com stated_total e verifica se due_date é igual ou posterior a invoice_date. Ele levanta "itens somam 1200.00; total declarado é 1250.00" e "due_date antecede invoice_date". A retentativa cita essas mensagens com o documento e a extração que falhou, e o modelo corrige os valores ou sinaliza o conflito.',
    },
    keyTakeaway: {
      en: 'Exam pattern: tool_use already fixed syntax → remaining failures are cross-field semantic rules → encode them in Pydantic validators and feed the per-field errors into retry-with-error-feedback; tighter single-field JSON schema constraints cannot express those relationships.',
      pt: 'Padrão do exame: o tool_use já corrigiu a sintaxe → as falhas restantes são regras semânticas entre campos → codifique-as em validadores Pydantic e alimente a retentativa com os erros por campo; restrições mais rígidas de campo isolado no JSON schema não expressam essas relações.',
    },
    domainHint: {
      en: 'D4 · 4.4 Validation, retry, and feedback loops',
      pt: 'D4 · 4.4 Validação, retentativas e laços de feedback',
    },
  },
  {
    id: 41,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'In an unattended multi-step prompt chain, what should happen between each step to maintain pipeline reliability?',
      pt: 'Em uma cadeia de prompts multi-etapas sem atendimento humano, o que deve acontecer entre cada etapa para manter a confiabilidade do pipeline?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: "Validate between steps, checking each step's output meets the expected format and content before the next runs.",
          pt: 'Validar entre as etapas, verificando se a saída de cada etapa atende ao formato e ao conteúdo esperados antes de a próxima rodar.',
        },
        why: {
          en: "Correct. Inter-step validation catches errors early, preventing cascading failures. Each step should produce focused output that is validated before the next step consumes it. This is a core principle of reliable prompt chaining.",
          pt: 'Correta. A validação entre etapas pega erros cedo e evita falhas em cascata. Cada etapa deve produzir uma saída focada, que é validada antes de a próxima consumi-la. Esse é um princípio central de prompt chaining confiável.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The entire chain should run in a single API call to minimise latency and cost',
          pt: 'A cadeia inteira deve rodar em uma única chamada de API para minimizar latência e custo',
        },
        why: {
          en: 'Incorrect. Combining all steps in a single call eliminates the ability to validate between steps and creates attention dilution. Separate focused steps with validation are more reliable.',
          pt: 'Incorreta. Juntar todas as etapas em uma única chamada elimina a capacidade de validar entre elas e cria diluição de atenção. Etapas focadas e separadas, com validação, são mais confiáveis.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the goal were a single short task with no intermediate quality gate, where one call is enough and cascading failure is not a concern.',
          pt: 'Ficaria correta apenas se o objetivo fosse uma tarefa curta e única, sem porteira de qualidade intermediária, em que uma chamada basta e falha em cascata não é preocupação.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'A human reviewer should approve each intermediate output before the chain continues',
          pt: 'Um revisor humano deve aprovar cada saída intermediária antes de a cadeia continuar',
        },
        why: {
          en: 'Incorrect. The question says the chain runs unattended, which rules out a person approving every step. Programmatic validation between steps is the correct approach for production pipelines.',
          pt: 'Incorreta. A questão diz que a cadeia roda sem atendimento humano, o que descarta uma pessoa aprovando cada etapa. A validação programática entre etapas é a abordagem correta para pipelines de produção.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the chain required human-in-the-loop approval at each gate, rather than running unattended.',
          pt: 'Ficaria correta apenas se a cadeia exigisse aprovação humana em cada porteira, em vez de rodar sem atendimento.',
        },
      },
      {
        key: 'D',
        text: {
          en: "Each step's output should be passed directly to the next step without interruption to maintain conversational flow",
          pt: 'A saída de cada etapa deve ser passada diretamente para a próxima, sem interrupção, para manter o fluxo conversacional',
        },
        why: {
          en: 'Incorrect. Passing output directly without validation risks cascading errors. A malformed output from step 1 corrupts all downstream steps.',
          pt: 'Incorreta. Passar a saída direto, sem validação, arrisca erros em cascata. Uma saída malformada da etapa 1 corrompe todas as etapas seguintes.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every step were guaranteed to emit valid output and the chain had no need for intermediate quality checks.',
          pt: 'Ficaria correta apenas se cada etapa tivesse garantia de emitir saída válida e a cadeia não precisasse de checagens intermediárias de qualidade.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 4.4 of the exam guide covers validation and feedback loops that catch bad output before it continues. Prompt chaining breaks work into sequential focused steps, and reliability comes from validating each step’s format and content before the next consumes it. That catches errors early and stops cascading failures. The chain is unattended, so a human approving every intermediate output (C) is ruled out. Running the whole chain in one API call (B) removes inter-step validation and invites attention dilution. Passing output straight through with no check (D) lets a bad step 1 corrupt every later step.',
      pt: 'A Task 4.4 do guia de estudo cobre validação e laços de feedback que pegam saída ruim antes de ela seguir. O prompt chaining quebra o trabalho em etapas sequenciais e focadas, e a confiabilidade vem de validar o formato e o conteúdo de cada etapa antes de a próxima consumi-la. Isso pega erros cedo e evita falhas em cascata. A cadeia é sem atendimento humano, então um humano aprovando cada saída intermediária (C) fica descartado. Rodar a cadeia inteira em uma única chamada de API (B) remove a validação entre etapas e convida diluição de atenção. Passar a saída direto, sem checagem (D), deixa uma etapa 1 ruim corromper todas as seguintes.',
    },
    workedExample: {
      en: 'Before: a three-step chain extracts parties, then payment terms, then a summary. Step 1 returns a malformed parties object. Step 2 and step 3 still run, and the final summary invents names from the broken input.\nAfter: a validator checks that step 1 produced the expected parties fields. The bad output is rejected, a retry-with-error-feedback runs for step 1 only, and steps 2 and 3 start only after that output passes.',
      pt: 'Antes: uma cadeia de três etapas extrai as partes, depois os termos de pagamento, depois um resumo. A etapa 1 devolve um objeto de partes malformado. As etapas 2 e 3 ainda rodam, e o resumo final inventa nomes a partir da entrada quebrada.\nDepois: um validador checa se a etapa 1 produziu os campos de partes esperados. A saída ruim é rejeitada, uma retentativa com feedback de erro roda só na etapa 1, e as etapas 2 e 3 começam só depois que essa saída passa.',
    },
    keyTakeaway: {
      en: 'Exam pattern: unattended multi-step prompt chain → validate format and content between steps before the next runs; do not rely on a human at every gate, a single combined call, or unchecked pass-through.',
      pt: 'Padrão do exame: cadeia multi-etapas sem atendimento → valide formato e conteúdo entre as etapas antes de a próxima rodar; não dependa de um humano em cada porteira, de uma única chamada combinada ou de passagem sem checagem.',
    },
    domainHint: {
      en: 'D4 · 4.4 Validation, retry, and feedback loops',
      pt: 'D4 · 4.4 Validação, retentativas e laços de feedback',
    },
  },
  {
    id: 42,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'A contract extraction system reports 96% overall accuracy. The team plans to auto-approve all extractions where model confidence exceeds 90%. A pilot reveals 99% accuracy for party name extraction but only 71% for indemnification clause extraction, even though the model reports high confidence on both. The pilot checked only these two of the dozens of values extracted from each contract. The team will not add another model to the pipeline.\n\nWhat should they implement before automating?',
      pt: 'Um sistema de extração de contratos reporta 96% de acurácia geral. O time planeja autoaprovar todas as extrações em que a confiança do modelo passa de 90%. Um piloto revela 99% de acurácia na extração do nome das partes, mas só 71% na extração da cláusula de indenização, embora o modelo reporte alta confiança nas duas. O piloto checou só esses dois, entre as dezenas de valores extraídos de cada contrato. O time não vai adicionar outro modelo ao pipeline.\n\nO que eles devem implementar antes de automatizar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Calibrate confidence thresholds per field type using labelled validation sets, and implement stratified sampling to continuously monitor accuracy by document type and field segment.',
          pt: 'Calibrar os limiares de confiança por tipo de campo usando conjuntos de validação rotulados, e implementar amostragem estratificada para monitorar continuamente a acurácia por tipo de documento e segmento de campo.',
        },
        why: {
          en: 'Correct. Field-level confidence calibration using ground truth data exposes the discrepancy between reported confidence and actual accuracy. Stratified sampling provides ongoing monitoring to detect novel error patterns. Together, these ensure automation is only applied where validated accuracy justifies it.',
          pt: 'Correta. A calibração de confiança por campo, com dados de verdade de terreno, expõe a discrepância entre a confiança reportada e a acurácia real. A amostragem estratificada dá monitoramento contínuo para detectar padrões novos de erro. Juntas, elas garantem que a automação só seja aplicada onde a acurácia validada a justifica.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Train a separate classification model to predict extraction accuracy before deciding whether to automate each extraction.',
          pt: 'Treinar um modelo de classificação separado para prever a acurácia da extração antes de decidir se automatiza cada extração.',
        },
        why: {
          en: 'Incorrect. A separate model is the extra component the team will not add, and the fix does not need one. Calibrating the existing confidence scores against labelled data addresses the unreliable outputs directly.',
          pt: 'Incorreta. Um modelo separado é o componente a mais que o time não vai adicionar, e a correção não precisa dele. Calibrar as confianças existentes contra dados rotulados trata as saídas não confiáveis diretamente.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the team were willing to add a second model and calibration of the existing confidence scores were shown to be insufficient.',
          pt: 'Ficaria correta apenas se o time aceitasse adicionar um segundo modelo e a calibração das confianças existentes fosse insuficiente.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Exclude indemnification clauses from automation entirely and continue automating all other field types at the 90% threshold.',
          pt: 'Excluir as cláusulas de indenização da automação por completo e continuar automatizando todos os outros tipos de campo no limiar de 90%.',
        },
        why: {
          en: 'Incorrect. This addresses the one known problem, but the pilot checked only two fields. Without systematic calibration and monitoring, other fields with hidden accuracy problems will be automated incorrectly.',
          pt: 'Incorreta. Isso trata o único problema conhecido, mas o piloto checou só dois campos. Sem calibração e monitoramento sistemáticos, outros campos com problemas ocultos de acurácia serão automatizados de forma errada.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every field type had already been measured and only indemnification failed, so excluding that one field left a fully validated automation set.',
          pt: 'Ficaria correta apenas se todo tipo de campo já tivesse sido medido e só a indenização falhasse, de modo que excluir esse campo deixasse um conjunto de automação totalmente validado.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Raise the automation confidence threshold from 90% to 99%, and automate only the most reliable extractions.',
          pt: 'Subir o limiar de confiança da automação de 90% para 99%, e automatizar só as extrações mais confiáveis.',
        },
        why: {
          en: 'Incorrect. Raising the threshold does not fix the calibration problem. The model reports high confidence even for indemnification clauses where it achieves only 71% accuracy. Raw confidence scores are unreliable without calibration.',
          pt: 'Incorreta. Subir o limiar não corrige o problema de calibração. O modelo reporta alta confiança mesmo nas cláusulas de indenização, em que acerta só 71%. Scores brutos de confiança são pouco confiáveis sem calibração.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if higher raw confidence already tracked true accuracy across field types, so a higher threshold alone would filter out the weak segments.',
          pt: 'Ficaria correta apenas se uma confiança bruta mais alta já acompanhasse a acurácia real entre tipos de campo, de modo que um limiar maior sozinho filtrasse os segmentos fracos.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 5.5 of the exam guide warns that aggregate accuracy metrics (for example 96% overall) can mask poor performance on specific document types or fields. It calls for field-level confidence scores calibrated on labelled validation sets, stratified random sampling of high-confidence extractions to measure error rates and novel patterns, and accuracy checks by document type and field before reducing human review. The pilot already shows the gap: party names at 99% versus indemnification at 71%, both with high reported confidence, and only two of dozens of fields were checked. Option C fixes only the known weak field and leaves the rest unmeasured. Option D raises a raw threshold that is already miscalibrated. Option B adds a second model the team will not add.',
      pt: 'A Task 5.5 do guia de estudo avisa que métricas agregadas de acurácia (por exemplo 96% no geral) podem mascarar desempenho ruim em tipos de documento ou campos específicos. Ela pede scores de confiança por campo calibrados em conjuntos de validação rotulados, amostragem aleatória estratificada das extrações de alta confiança para medir taxas de erro e padrões novos, e checagens de acurácia por tipo de documento e campo antes de reduzir a revisão humana. O piloto já mostra o gap: nomes das partes em 99% versus indenização em 71%, ambos com alta confiança reportada, e só dois de dezenas de campos foram checados. A opção C corrige só o campo fraco conhecido e deixa o resto sem medição. A D sobe um limiar bruto que já está mal calibrado. A B adiciona um segundo modelo que o time não vai adicionar.',
    },
    workedExample: {
      en: 'Before: any extraction with confidence above 90% is auto-approved. Indemnification clauses pass the gate at 95% confidence while true accuracy is 71%. Other unmeasured fields may be just as weak.\nAfter: each field type gets a threshold calibrated against a labelled set. Indemnification stays in human review until its calibrated accuracy supports automation. Stratified samples of auto-approved records are checked by document type and field every week, so a new weak segment is caught before it scales.',
      pt: 'Antes: qualquer extração com confiança acima de 90% é autoaprovada. Cláusulas de indenização passam pelo gate com 95% de confiança, enquanto a acurácia real é 71%. Outros campos não medidos podem estar igualmente fracos.\nDepois: cada tipo de campo recebe um limiar calibrado contra um conjunto rotulado. A indenização fica em revisão humana até que a acurácia calibrada suporte a automação. Amostras estratificadas dos registros autoaprovados são checadas por tipo de documento e campo toda semana, então um segmento fraco novo é pego antes de escalar.',
    },
    keyTakeaway: {
      en: 'Exam pattern: high overall accuracy + high confidence that hides weak fields → calibrate confidence per field on labelled sets and use stratified sampling by document type and field; do not automate from a single raw threshold or by excluding only the one known bad field.',
      pt: 'Padrão do exame: acurácia geral alta + confiança alta que esconde campos fracos → calibre a confiança por campo em conjuntos rotulados e use amostragem estratificada por tipo de documento e campo; não automatize a partir de um único limiar bruto nem excluindo só o único campo ruim conhecido.',
    },
    domainHint: {
      en: 'D5 · 5.5 Human review and confidence calibration',
      pt: 'D5 · 5.5 Revisão humana e calibração de confiança',
    },
  },
  {
    id: 43,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'Your extraction pipeline reports 97% aggregate accuracy, and you want to automate high-confidence extractions. Which safeguards should be in place before you reduce human review?',
      pt: 'Seu pipeline de extração reporta 97% de acurácia agregada, e você quer automatizar as extrações de alta confiança. Quais salvaguardas devem estar no lugar antes de reduzir a revisão humana?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Expand the review team until every extraction can be checked by hand.',
          pt: 'Expandir a equipe de revisão até que toda extração possa ser checada à mão.',
        },
        why: {
          en: 'Incorrect. Reviewing everything ignores the point of calibration: routing limited reviewer capacity to low-confidence and ambiguous cases.',
          pt: 'Incorreta. Revisar tudo ignora o ponto da calibração: direcionar a capacidade limitada de revisão para os casos de baixa confiança e ambíguos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if automation were off the table and every record still needed full human review.',
          pt: 'Ficaria correta apenas se a automação estivesse fora de questão e todo registro ainda precisasse de revisão humana completa.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Verify accuracy separately by document type and field segment, not just in aggregate.',
          pt: 'Verificar a acurácia separadamente por tipo de documento e segmento de campo, e não só no agregado.',
        },
        why: {
          en: 'Correct. A strong aggregate figure can mask poor performance on specific document types or fields.',
          pt: 'Correta. Uma figura agregada forte pode mascarar desempenho ruim em tipos de documento ou campos específicos.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Keep stratified random samples of high-confidence extractions under review to measure error rates and catch novel patterns.',
          pt: 'Manter sob revisão amostras aleatórias estratificadas das extrações de alta confiança, para medir taxas de erro e pegar padrões novos.',
        },
        why: {
          en: "Correct. Stratified sampling is the guide's mechanism for ongoing measurement after automation.",
          pt: 'Correta. A amostragem estratificada é o mecanismo do guia para medição contínua depois da automação.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Calibrate field-level confidence thresholds against a labelled validation set.',
          pt: 'Calibrar os limiares de confiança por campo contra um conjunto de validação rotulado.',
        },
        why: {
          en: 'Correct. Confidence scores only route review attention correctly once they are calibrated on labelled data.',
          pt: 'Correta. Os scores de confiança só direcionam a atenção da revisão corretamente depois de calibrados em dados rotulados.',
        },
      },
      {
        key: 'E',
        text: {
          en: 'Rely on the aggregate accuracy figure once it has held steady for a full quarter.',
          pt: 'Confiar na figura de acurácia agregada depois que ela se mantiver estável por um trimestre inteiro.',
        },
        why: {
          en: 'Incorrect. Stability of the aggregate number does not reveal per-segment weaknesses, which is the risk the guide highlights.',
          pt: 'Incorreta. A estabilidade do número agregado não revela fraquezas por segmento, que é o risco que o guia destaca.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every document type and field segment had already been validated separately, so the aggregate figure truly represented each slice.',
          pt: 'Ficaria correta apenas se todo tipo de documento e segmento de campo já tivesse sido validado separadamente, de modo que a figura agregada representasse de fato cada fatia.',
        },
      },
    ],
    correct: ['B', 'C', 'D'],
    explanation: {
      en: 'Task 5.5 of the exam guide requires three safeguards before reducing human review on high-confidence extractions: verify accuracy by document type and field segment rather than only in aggregate; calibrate field-level confidence thresholds on labelled validation sets; and keep stratified random samples of high-confidence extractions under review to measure error rates and catch novel patterns. Option A expands review to everything and wastes limited reviewer capacity. Option E trusts a stable aggregate figure that can still hide weak segments. Before automating, the guide wants per-segment validation, calibrated field-level confidence, and stratified sampling as an ongoing error-rate check.',
      pt: 'A Task 5.5 do guia de estudo exige três salvaguardas antes de reduzir a revisão humana nas extrações de alta confiança: verificar a acurácia por tipo de documento e segmento de campo, e não só no agregado; calibrar limiares de confiança por campo em conjuntos de validação rotulados; e manter sob revisão amostras aleatórias estratificadas das extrações de alta confiança, para medir taxas de erro e pegar padrões novos. A opção A expande a revisão para tudo e desperdiça a capacidade limitada de revisão. A E confia em uma figura agregada estável que ainda pode esconder segmentos fracos. Antes de automatizar, o guia quer validação por segmento, confiança calibrada por campo e amostragem estratificada como checagem contínua da taxa de erro.',
    },
    workedExample: {
      en: 'Before: the dashboard shows 97% overall for a quarter, so the team auto-approves every extraction above 90% confidence and stops reviewing most records. Indemnification clauses and a new vendor layout silently drop below 75% while the aggregate stays high.\nAfter: accuracy is checked by document type and field. Confidence thresholds are calibrated on a labelled set per field. Each week a stratified sample of auto-approved records is reviewed. The weak segments stay in human review until their calibrated accuracy supports automation.',
      pt: 'Antes: o painel mostra 97% no geral por um trimestre, então o time autoaprova toda extração acima de 90% de confiança e para de revisar a maioria dos registros. Cláusulas de indenização e um layout novo de fornecedor caem em silêncio abaixo de 75%, enquanto o agregado permanece alto.\nDepois: a acurácia é checada por tipo de documento e campo. Os limiares de confiança são calibrados em um conjunto rotulado por campo. Toda semana uma amostra estratificada dos registros autoaprovados é revisada. Os segmentos fracos ficam em revisão humana até que a acurácia calibrada suporte a automação.',
    },
    keyTakeaway: {
      en: 'Exam pattern: before reducing human review on high-confidence extractions → (1) verify accuracy by document type and field, (2) calibrate field-level confidence on labelled data, (3) keep stratified samples under review; do not trust aggregate stability or review everything by hand.',
      pt: 'Padrão do exame: antes de reduzir a revisão humana nas extrações de alta confiança → (1) verifique a acurácia por tipo de documento e campo, (2) calibre a confiança por campo em dados rotulados, (3) mantenha amostras estratificadas sob revisão; não confie na estabilidade do agregado nem revise tudo à mão.',
    },
    domainHint: {
      en: 'D5 · 5.5 Human review and confidence calibration',
      pt: 'D5 · 5.5 Revisão humana e calibração de confiança',
    },
  },
  {
    id: 44,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: "In Claude's token budget, which components compete for space within the context window?",
      pt: 'No orçamento de tokens do Claude, quais componentes competem por espaço dentro da janela de contexto?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The system prompt has its own dedicated allocation, and it does not affect the tokens available for conversation or response.',
          pt: 'O system prompt tem a sua própria alocação dedicada, e não afeta os tokens disponíveis para a conversa ou para a resposta.',
        },
        why: {
          en: 'Incorrect. There is no separate allocation for system prompts. A 10k-token system prompt consumes 10k tokens from the same shared budget, leaving less for conversation and response.',
          pt: 'Incorreta. Não existe alocação separada para system prompts. Um system prompt de 10k tokens consome 10k tokens do mesmo orçamento compartilhado, deixando menos para a conversa e para a resposta.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the API reserved a fixed system-prompt quota outside the shared context window, which it does not.',
          pt: 'Ficaria correta apenas se a API reservasse uma cota fixa de system prompt fora da janela de contexto compartilhada, o que ela não faz.',
        },
      },
      {
        key: 'B',
        text: {
          en: "System prompt, conversation history, tool call results, and the tokens available for the model's response all share a single context window budget",
          pt: 'System prompt, histórico da conversa, resultados de tool calls e os tokens disponíveis para a resposta do modelo compartilham um único orçamento da janela de contexto',
        },
        why: {
          en: 'Correct. The context window is a single shared budget. System prompt, conversation history, tool definitions, tool results and response tokens must all fit within the total window. Over-allocating to any component reduces what is available for the others.',
          pt: 'Correta. A janela de contexto é um único orçamento compartilhado. System prompt, histórico da conversa, definições de tools, resultados de tools e tokens de resposta precisam caber todos na janela total. Alocar demais a qualquer componente reduz o que sobra para os outros.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Tool call results are streamed separately and do not consume context window tokens',
          pt: 'Os resultados de tool calls são transmitidos em stream separado e não consomem tokens da janela de contexto',
        },
        why: {
          en: 'Incorrect. Tool results are injected into the context as part of the conversation. They consume tokens from the same shared context window as everything else.',
          pt: 'Incorreta. Os resultados de tools são injetados no contexto como parte da conversa. Eles consomem tokens da mesma janela de contexto compartilhada que todo o resto.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if tool results lived in a separate channel that never entered the model context, which is not how the API works.',
          pt: 'Ficaria correta apenas se os resultados de tools vivessem em um canal separado que nunca entrasse no contexto do modelo, o que não é como a API funciona.',
        },
      },
      {
        key: 'D',
        text: {
          en: "Only the user's message and the model's response share the context window; system prompts, tool definitions and tool results are handled separately by the API",
          pt: 'Só a mensagem do usuário e a resposta do modelo compartilham a janela de contexto; system prompts, definições de tools e resultados de tools são tratados à parte pela API',
        },
        why: {
          en: 'Incorrect. System prompts, tool definitions and tool results are all part of the context window. All input tokens, regardless of source, consume context budget.',
          pt: 'Incorreta. System prompts, definições de tools e resultados de tools fazem todos parte da janela de contexto. Todos os tokens de entrada, independentemente da origem, consomem o orçamento de contexto.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the API billed and stored system prompts and tool payloads outside the shared window, which it does not.',
          pt: 'Ficaria correta apenas se a API cobrasse e armazenasse system prompts e payloads de tools fora da janela compartilhada, o que ela não faz.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 5.1 of the exam guide covers context window management: conversation context, tool results that accumulate and consume tokens, and the need to preserve critical information across long interactions. The context window is one shared budget. System prompt tokens, conversation history, tool definitions, tool results and response tokens must all fit in the total window. Over-allocating to any one of them leaves less for the others. Option A invents a dedicated system-prompt allocation. Option C claims tool results are streamed outside the window, but they are injected into the conversation. Option D wrongly excludes system prompts, tool definitions and tool results from the shared budget.',
      pt: 'A Task 5.1 do guia de estudo cobre o gerenciamento da janela de contexto: contexto da conversa, resultados de tools que se acumulam e consomem tokens, e a necessidade de preservar informação crítica em interações longas. A janela de contexto é um único orçamento compartilhado. Tokens de system prompt, histórico da conversa, definições de tools, resultados de tools e tokens de resposta precisam caber todos na janela total. Alocar demais a qualquer um deles deixa menos para os outros. A opção A inventa uma alocação dedicada de system prompt. A C afirma que os resultados de tools vão em stream fora da janela, mas eles são injetados na conversa. A D exclui indevidamente system prompts, definições de tools e resultados de tools do orçamento compartilhado.',
    },
    workedExample: {
      en: 'Before: a 12k-token system prompt plus several verbose tool results fill most of a 200k window. The model truncates or has almost no room left for a long structured extraction response.\nAfter: the system prompt is trimmed, tool outputs keep only the fields the next step needs, and enough tokens remain for the response. The same total window now covers prompt, history, tools and output without starving any one part.',
      pt: 'Antes: um system prompt de 12k tokens mais vários resultados verbosos de tools preenchem a maior parte de uma janela de 200k. O modelo trunca ou quase não sobra espaço para uma resposta longa de extração estruturada.\nDepois: o system prompt é enxugado, as saídas de tools guardam só os campos que a próxima etapa precisa, e sobram tokens suficientes para a resposta. A mesma janela total agora cobre prompt, histórico, tools e saída sem esgotar nenhuma parte.',
    },
    keyTakeaway: {
      en: 'Exam pattern: one shared context window → system prompt + conversation history + tool definitions/results + response tokens all compete; there is no separate allocation for system prompts or tool results.',
      pt: 'Padrão do exame: uma única janela de contexto compartilhada → system prompt + histórico da conversa + definições/resultados de tools + tokens de resposta competem todos; não há alocação separada para system prompts nem para resultados de tools.',
    },
    domainHint: {
      en: 'D5 · 5.1 Context window management',
      pt: 'D5 · 5.1 Gerenciamento da janela de contexto',
    },
  },
  {
    id: 45,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: "A data extraction pipeline extracts financial figures from annual reports. The pipeline cites sources using inline text references like 'According to page 12 of the 2024 Annual Report, revenue was $4.2B.' When a downstream analytics system consumes the extracted data, the source attribution is consistently lost. Another team owns the analytics system. That team reshapes the data freely, will not change how it does so, and will not query any other store.\n\nWhat is the root cause and fix?",
      pt: "Um pipeline de extração de dados extrai valores financeiros de relatórios anuais. O pipeline cita as fontes com referências em texto embutido, como 'According to page 12 of the 2024 Annual Report, revenue was $4.2B.' Quando um sistema de analytics a jusante consome os dados extraídos, a atribuição de fonte se perde de forma consistente. Outro time é dono do sistema de analytics. Esse time remodela os dados livremente, não vai mudar como faz isso e não vai consultar nenhum outro repositório.\n\nQual é a causa raiz e a correção?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Inline prose citations are fragile. Fix by outputting structured claim-source mappings pairing each value with source, page, and date.',
          pt: 'Citações em prosa embutida são frágeis. Corrija emitindo mapeamentos estruturados claim-source que pareiam cada valor com fonte, página e data.',
        },
        why: {
          en: "Correct. Structured claim-source mappings survive downstream processing because they are data fields, not prose. An analytics system can consume {'value': '4.2B', 'source': '2024 Annual Report', 'page': 12} without losing attribution, whereas it will discard 'According to page 12...' during text processing.",
          pt: "Correta. Mapeamentos estruturados claim-source sobrevivem ao processamento a jusante porque são campos de dados, e não prosa. Um sistema de analytics pode consumir {'value': '4.2B', 'source': '2024 Annual Report', 'page': 12} sem perder a atribuição, enquanto descarta 'According to page 12...' durante o processamento de texto.",
        },
      },
      {
        key: 'B',
        text: {
          en: 'Add a separate attribution database keyed by value hash that the downstream system queries to look up the source for any extracted figure.',
          pt: 'Adicionar um banco de atribuição separado, indexado por hash do valor, que o sistema a jusante consulta para buscar a fonte de qualquer figura extraída.',
        },
        why: {
          en: 'Incorrect. The analytics team will not query another store, and the lookup is unnecessary anyway because the extraction pipeline can output structured mappings directly. The attribution should travel with the data, not require a separate lookup.',
          pt: 'Incorreta. O time de analytics não vai consultar outro repositório, e a busca é desnecessária de qualquer forma, porque o pipeline de extração pode emitir os mapeamentos estruturados diretamente. A atribuição deve viajar com os dados, e não exigir uma consulta separada.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the downstream team agreed to query an external store and the extraction pipeline could not embed attribution in the payload.',
          pt: 'Ficaria correta apenas se o time a jusante aceitasse consultar um repositório externo e o pipeline de extração não pudesse embutir a atribuição no payload.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The downstream system strips text formatting. Fix by making the citations bold or using a special delimiter',
          pt: 'O sistema a jusante remove a formatação do texto. Corrija deixando as citações em negrito ou usando um delimitador especial',
        },
        why: {
          en: 'Incorrect. The problem is not formatting but data structure. Regardless of text formatting, inline prose citations are lost when text is parsed, summarised, or restructured by downstream systems.',
          pt: 'Incorreta. O problema não é formatação, e sim estrutura de dados. Independentemente da formatação do texto, citações em prosa embutida se perdem quando o texto é parseado, resumido ou reestruturado pelos sistemas a jusante.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the downstream system preserved all text content and dropped only styling, so a delimiter alone would keep the citation attached.',
          pt: 'Ficaria correta apenas se o sistema a jusante preservasse todo o conteúdo do texto e removesse só o estilo, de modo que um delimitador sozinho mantivesse a citação acoplada.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The downstream system needs to be modified to preserve all input text verbatim without any transformation',
          pt: 'O sistema a jusante precisa ser modificado para preservar todo o texto de entrada literalmente, sem nenhuma transformação',
        },
        why: {
          en: 'Incorrect. The analytics system belongs to another team that reshapes the data freely, so asking it to preserve input verbatim is not an option. Attribution should be in a format that survives transformation.',
          pt: 'Incorreta. O sistema de analytics pertence a outro time que remodela os dados livremente, então pedir que preserve a entrada literalmente não é uma opção. A atribuição deve estar em um formato que sobreviva à transformação.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the other team owned a change to keep every input string verbatim and refused any reshape of the payload.',
          pt: 'Ficaria correta apenas se o outro time aceitasse mudar o sistema para manter toda string de entrada literalmente e recusasse qualquer remodelagem do payload.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 5.6 of the exam guide covers information provenance: source attribution is lost during summarization when findings are compressed without claim-source mappings, and synthesis must preserve structured claim-source mappings (source URLs, document names, relevant excerpts). Inline prose citations like "According to page 12..." are fragile under reshape. Structured fields that pair each value with source, page and date travel with the data and survive downstream processing. Option B adds a separate store the analytics team will not query. Option C treats a structure problem as a formatting problem. Option D asks another team to stop reshaping data, which the scenario rules out.',
      pt: 'A Task 5.6 do guia de estudo cobre proveniência de informação: a atribuição de fonte se perde na sumarização quando os achados são comprimidos sem mapeamentos claim-source, e a síntese deve preservar mapeamentos estruturados claim-source (URLs de fonte, nomes de documento, trechos relevantes). Citações em prosa embutida como "According to page 12..." são frágeis sob remodelagem. Campos estruturados que pareiam cada valor com fonte, página e data viajam com os dados e sobrevivem ao processamento a jusante. A opção B adiciona um repositório separado que o time de analytics não vai consultar. A C trata um problema de estrutura como problema de formatação. A D pede que outro time pare de remodelar os dados, o que o cenário descarta.',
    },
    workedExample: {
      en: "Before: the extractor emits 'According to page 12 of the 2024 Annual Report, revenue was $4.2B.' The analytics system keeps the number 4.2B and drops the surrounding sentence, so the dashboard shows revenue with no source.\nAfter: the extractor emits {value: '4.2B', source: '2024 Annual Report', page: 12, date: '2024-12-31'}. The analytics team still reshapes the record, but value, source, page and date remain fields it can keep or map, and attribution stays attached.",
      pt: "Antes: o extrator emite 'According to page 12 of the 2024 Annual Report, revenue was $4.2B.' O sistema de analytics guarda o número 4.2B e descarta a frase em volta, então o painel mostra a receita sem fonte.\nDepois: o extrator emite {value: '4.2B', source: '2024 Annual Report', page: 12, date: '2024-12-31'}. O time de analytics ainda remodela o registro, mas value, source, page e date continuam campos que ele pode manter ou mapear, e a atribuição permanece acoplada.",
    },
    keyTakeaway: {
      en: 'Exam pattern: inline prose citations are lost under downstream reshape → emit structured claim-source mappings (value + source + page/date) that travel with the data; do not rely on another store, formatting tricks, or asking the other team to keep text verbatim.',
      pt: 'Padrão do exame: citações em prosa embutida se perdem na remodelagem a jusante → emita mapeamentos estruturados claim-source (valor + fonte + página/data) que viajem com os dados; não dependa de outro repositório, truques de formatação ou de pedir ao outro time que mantenha o texto literal.',
    },
    domainHint: {
      en: 'D5 · 5.6 Information provenance and multi-source synthesis',
      pt: 'D5 · 5.6 Proveniência de informação e síntese multi-fonte',
    },
  },
  {
    id: 46,
    scenario: {
      en: 'Structured Data Extraction',
      pt: 'Extração Estruturada de Dados',
    },
    stem: {
      en: 'A structured data extraction system processes invoices, purchase orders, and contracts. The monitoring dashboard shows 97% overall extraction accuracy and the team considers the system production-ready. A detailed audit reveals: invoices 99.5% accuracy (80% of volume), purchase orders 98% accuracy (15% of volume), contracts 72% accuracy (5% of volume).\n\nWhat does this reveal and what action is required?',
      pt: 'Um sistema de extração estruturada de dados processa faturas, pedidos de compra e contratos. O painel de monitoramento mostra 97% de acurácia geral de extração e o time considera o sistema pronto para produção. Uma auditoria detalhada revela: faturas 99,5% de acurácia (80% do volume), pedidos de compra 98% (15% do volume), contratos 72% (5% do volume).\n\nO que isso revela e qual ação é necessária?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The training data needs rebalancing so that contracts represent a larger proportion, which will naturally improve contract accuracy',
          pt: 'Os dados de treinamento precisam ser rebalanceados para que os contratos representem uma proporção maior, o que vai melhorar naturalmente a acurácia em contratos',
        },
        why: {
          en: 'Incorrect. LLMs used for extraction are not retrained on production data this way. The issue is monitoring visibility and operational response, not model training data distribution.',
          pt: 'Incorreta. LLMs usados para extração não são retreinados em dados de produção desse jeito. O problema é visibilidade de monitoramento e resposta operacional, e não a distribuição dos dados de treinamento do modelo.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the system were a supervised model being retrained on production labels, and contract under-representation in training were the proven cause of the 72% accuracy.',
          pt: 'Ficaria correta apenas se o sistema fosse um modelo supervisionado sendo retreinado com rótulos de produção, e a sub-representação de contratos no treino fosse a causa comprovada dos 72% de acurácia.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The system is performing well. 72% on contracts is acceptable since contracts represent only 5% of volume and barely affect the overall metric',
          pt: 'O sistema está performando bem. 72% em contratos é aceitável, já que contratos representam só 5% do volume e quase não afetam a métrica geral',
        },
        why: {
          en: 'Incorrect. Acceptability depends on the business impact, not volume percentage. Contract extraction errors may have severe financial or legal consequences despite low volume. A 28% error rate on any document type is significant.',
          pt: 'Incorreta. A aceitabilidade depende do impacto de negócio, não do percentual de volume. Erros de extração em contratos podem ter consequências financeiras ou jurídicas graves, mesmo com volume baixo. Uma taxa de erro de 28% em qualquer tipo de documento é significativa.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the business had already accepted high contract error rates and measured impact showed that low volume made those errors harmless.',
          pt: 'Ficaria correta apenas se o negócio já tivesse aceitado altas taxas de erro em contratos e a medição de impacto mostrasse que o volume baixo tornava esses erros inofensivos.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The 97% threshold should be raised to 99% overall to force improvement across all document types',
          pt: 'O limiar de 97% deve subir para 99% no geral, para forçar melhoria em todos os tipos de documento',
        },
        why: {
          en: 'Incorrect. Raising the aggregate threshold does not address per-type disparities. Even at 99% overall, contract accuracy could remain low if invoice volume continues to dominate the metric. The solution is per-type metrics, not a higher aggregate bar.',
          pt: 'Incorreta. Subir o limiar agregado não resolve as disparidades por tipo. Mesmo com 99% no geral, a acurácia em contratos pode continuar baixa se o volume de faturas continuar dominando a métrica. A solução são métricas por tipo, e não uma barra agregada mais alta.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every document type already contributed equally to the aggregate, so a higher overall bar would necessarily lift the weakest type.',
          pt: 'Ficaria correta apenas se todo tipo de documento já contribuísse de forma igual para o agregado, de modo que uma barra geral mais alta necessariamente levantasse o tipo mais fraco.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The aggregate metric is masking a severe per-type disparity. Give contracts mandatory review and report per-type metrics.',
          pt: 'A métrica agregada está mascarando uma disparidade grave por tipo. Dê revisão obrigatória aos contratos e reporte métricas por tipo.',
        },
        why: {
          en: 'Correct. This is a textbook case of aggregate metrics hiding per-type problems. The 97% overall accuracy is driven by high-volume invoices at 99.5%, while contracts at 72% are masked. Per-type metrics should be reported, and contracts need mandatory review until quality is acceptable.',
          pt: 'Correta. Este é um caso clássico de métricas agregadas escondendo problemas por tipo. Os 97% gerais são puxados pelas faturas de alto volume a 99,5%, enquanto os contratos a 72% ficam mascarados. As métricas por tipo devem ser reportadas, e os contratos precisam de revisão obrigatória até que a qualidade seja aceitável.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 5.5 of the exam guide warns that aggregate accuracy metrics can mask poor performance on specific document types or fields, and that accuracy should be validated by document type and field segment before automating or reducing human review. Here invoices at 99.5% (80% of volume) and purchase orders at 98% (15%) produce a 97% overall figure that hides contracts at 72% (5%). The required actions are to report per-type metrics and give contracts mandatory review until quality is acceptable. Option A treats it as a training-data rebalance, which is not how these extraction LLMs are improved. Option B accepts a 28% error rate because volume is low. Option C raises an aggregate bar that volume-dominant invoices can still satisfy while contracts stay weak.',
      pt: 'A Task 5.5 do guia de estudo avisa que métricas agregadas de acurácia podem mascarar desempenho ruim em tipos de documento ou campos específicos, e que a acurácia deve ser validada por tipo de documento e segmento de campo antes de automatizar ou reduzir a revisão humana. Aqui, faturas a 99,5% (80% do volume) e pedidos a 98% (15%) produzem 97% no geral, que esconde contratos a 72% (5%). As ações necessárias são reportar métricas por tipo e dar revisão obrigatória aos contratos até que a qualidade seja aceitável. A opção A trata isso como rebalanceamento de dados de treino, o que não é como esses LLMs de extração melhoram. A B aceita uma taxa de erro de 28% porque o volume é baixo. A C sobe uma barra agregada que as faturas de alto volume ainda podem satisfazer enquanto os contratos continuam fracos.',
    },
    workedExample: {
      en: 'Before: the dashboard shows one number, 97%, and the team ships. Contract errors keep reaching Finance and Legal with wrong parties and amounts.\nAfter: the dashboard breaks accuracy into invoices, purchase orders and contracts. Contracts route to mandatory human review. Weekly reports show each type separately, so a weak segment cannot hide behind invoice volume again.',
      pt: 'Antes: o painel mostra um único número, 97%, e o time coloca em produção. Erros de contrato continuam chegando ao Financeiro e ao Jurídico com partes e valores errados.\nDepois: o painel quebra a acurácia em faturas, pedidos de compra e contratos. Contratos vão para revisão humana obrigatória. Relatórios semanais mostram cada tipo separadamente, então um segmento fraco não consegue se esconder de novo atrás do volume de faturas.',
    },
    keyTakeaway: {
      en: 'Exam pattern: high overall accuracy driven by high-volume types → aggregate metric is masking a weak document type; report per-type metrics and give the weak type mandatory review until quality is acceptable.',
      pt: 'Padrão do exame: acurácia geral alta puxada por tipos de alto volume → a métrica agregada está mascarando um tipo de documento fraco; reporte métricas por tipo e dê revisão obrigatória ao tipo fraco até que a qualidade seja aceitável.',
    },
    domainHint: {
      en: 'D5 · 5.5 Human review and confidence calibration',
      pt: 'D5 · 5.5 Revisão humana e calibração de confiança',
    },
  },
  {
    id: 47,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'The coordinator receives two requests simultaneously: (1) rename a utility class used across 60 files, and (2) add a new health-check endpoint to one microservice. Each spawn adds set-up and result-collection overhead, and the coordinator is already holding the migration plan and has no room left for the larger edit. The optimal strategy is the one that adds the least overhead. A developer proposes delegating both tasks to subagents.\n\nWhat is the optimal delegation strategy?',
      pt: 'O coordenador recebe duas requisições ao mesmo tempo: (1) renomear uma classe utilitária usada em 60 arquivos, e (2) adicionar um novo endpoint de health-check a um microsserviço. Cada spawn adiciona overhead de preparação e de coleta de resultado, e o coordenador já está guardando o plano de migração e não tem espaço restante para a edição maior. A estratégia ótima é a que adiciona o menor overhead. Um desenvolvedor propõe delegar as duas tarefas a subagentes.\n\nQual é a estratégia ótima de delegação?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Delegate both to subagents — task 1 to a rename specialist and task 2 to an API specialist',
          pt: 'Delegar as duas a subagentes — a tarefa 1 a um especialista em rename e a tarefa 2 a um especialista em API',
        },
        why: {
          en: 'Incorrect. While task 1 requires delegation due to its scope, task 2 is a simple, well-scoped addition to a single file. A second spawn adds set-up and result-collection overhead for nothing, so it fails the scenario’s least-overhead rule.',
          pt: 'Incorreta. Embora a tarefa 1 exija delegação pelo seu escopo, a tarefa 2 é uma adição simples e bem delimitada a um único arquivo. Um segundo spawn adiciona overhead de preparação e de coleta de resultado à toa, então falha a regra de menor overhead do cenário.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if both tasks were large or specialist-heavy enough that the coordinator could not handle either without exceeding its context or skill scope.',
          pt: 'Ficaria correta apenas se as duas tarefas fossem grandes ou especializadas o bastante para que o coordenador não pudesse tratar nenhuma sem estourar o contexto ou o escopo de habilidade.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Handle both tasks directly in the coordinator to minimise subagent communication overhead.',
          pt: 'Tratar as duas tarefas diretamente no coordenador para minimizar o overhead de comunicação com subagentes.',
        },
        why: {
          en: "Incorrect. Task 1 affects 60 files, and the scenario rules this out: the coordinator's context already holds the migration plan and cannot also take an edit of that size. The coordinator should delegate large, multi-file tasks and only handle simple ones directly.",
          pt: 'Incorreta. A tarefa 1 afeta 60 arquivos, e o cenário descarta isso: o contexto do coordenador já guarda o plano de migração e não pode também absorver uma edição desse tamanho. O coordenador deve delegar tarefas grandes e multiarquivo e tratar diretamente só as simples.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if both tasks were small enough to fit in the coordinator’s remaining context without a large multi-file edit.',
          pt: 'Ficaria correta apenas se as duas tarefas fossem pequenas o bastante para caber no contexto restante do coordenador, sem uma edição grande multiarquivo.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Delegate task 1 (60-file rename) to a subagent with scoped context, and have the coordinator handle task 2 (single-file health check) directly',
          pt: 'Delegar a tarefa 1 (rename em 60 arquivos) a um subagente com contexto delimitado, e deixar o coordenador tratar a tarefa 2 (health-check em um arquivo) diretamente',
        },
        why: {
          en: 'Correct. The coordinator should delegate when tasks are large or require specialist focus, and handle tasks directly when they are simple and well-scoped. A 60-file rename benefits from a dedicated subagent with focused context. A single-file endpoint addition is trivial enough for the coordinator to handle without delegation overhead.',
          pt: 'Correta. O coordenador deve delegar quando as tarefas são grandes ou pedem foco especializado, e tratar diretamente quando são simples e bem delimitadas. Um rename em 60 arquivos se beneficia de um subagente dedicado com contexto focado. A adição de um endpoint em um único arquivo é trivial o bastante para o coordenador tratar sem o overhead da delegação.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Delegate task 2 to a subagent, and have the coordinator handle task 1 since the coordinator has full codebase awareness needed for the rename.',
          pt: 'Delegar a tarefa 2 a um subagente, e deixar o coordenador tratar a tarefa 1, já que o coordenador tem a visão completa do codebase necessária para o rename.',
        },
        why: {
          en: "Incorrect. This inverts the correct strategy. The question says the coordinator’s context cannot also take a 60-file edit, and full codebase awareness does not change that. The rename needs a subagent with focused context, and the simple health check should stay with the coordinator.",
          pt: 'Incorreta. Isso inverte a estratégia correta. A questão diz que o contexto do coordenador não pode também absorver uma edição em 60 arquivos, e a visão completa do codebase não muda isso. O rename precisa de um subagente com contexto focado, e o health-check simples deve ficar com o coordenador.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the coordinator had spare context for the 60-file rename and the health check were the large specialist task.',
          pt: 'Ficaria correta apenas se o coordenador tivesse contexto sobrando para o rename em 60 arquivos e o health-check fosse a tarefa grande e especializada.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'Task 1.2 of the exam guide covers coordinator-subagent orchestration: the coordinator analyzes requirements and dynamically selects which work to delegate rather than always routing everything through subagents. Here the least-overhead rule and the context limit decide the split. The 60-file rename is large, and the coordinator’s context already holds the migration plan with no room for that edit, so it must go to a subagent with scoped context. The single-file health-check endpoint is simple and well-scoped, so a second spawn would add set-up and result-collection overhead for nothing. Option A over-delegates. Option B keeps the large edit in the coordinator. Option D inverts the split.',
      pt: 'A Task 1.2 do guia de estudo cobre a orquestração coordenador-subagente: o coordenador analisa os requisitos e seleciona dinamicamente o que delegar, em vez de sempre rotear tudo por subagentes. Aqui a regra de menor overhead e o limite de contexto decidem a divisão. O rename em 60 arquivos é grande, e o contexto do coordenador já guarda o plano de migração sem espaço para essa edição, então precisa ir a um subagente com contexto delimitado. O endpoint de health-check em um único arquivo é simples e bem delimitado, então um segundo spawn adicionaria overhead de preparação e de coleta de resultado à toa. A opção A delega demais. A B mantém a edição grande no coordenador. A D inverte a divisão.',
    },
    workedExample: {
      en: 'Before: the coordinator spawns two subagents for every incoming pair of tasks. The rename finishes correctly, but the health-check spawn costs an extra round trip and fills the coordinator with a result it could have produced itself.\nAfter: the coordinator sends only the 60-file rename to a subagent with a focused prompt listing the old and new class names. It edits the single health-check file itself, then merges the rename result into the migration plan.',
      pt: 'Antes: o coordenador dispara dois subagentes para cada par de tarefas que chega. O rename termina corretamente, mas o spawn do health-check custa uma ida e volta a mais e enche o coordenador com um resultado que ele mesmo poderia ter produzido.\nDepois: o coordenador envia só o rename em 60 arquivos a um subagente, com um prompt focado listando os nomes antigo e novo da classe. Ele mesmo edita o único arquivo do health-check e depois incorpora o resultado do rename ao plano de migração.',
    },
    keyTakeaway: {
      en: 'Exam pattern: least-overhead coordinator with full context → delegate the large multi-file task to a scoped subagent; handle the simple single-file task directly; do not spawn a subagent for every request.',
      pt: 'Padrão do exame: coordenador com menor overhead e contexto cheio → delegue a tarefa grande multiarquivo a um subagente delimitado; trate a tarefa simples de um arquivo diretamente; não dispare um subagente para cada requisição.',
    },
    domainHint: {
      en: 'D1 · 1.2 Multi-agent orchestration',
      pt: 'D1 · 1.2 Orquestração multiagente',
    },
  },
  {
    id: 48,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'The refactoring coordinator delegates a database migration task to a subagent. The subagent sometimes executes destructive SQL migrations (DROP TABLE, ALTER TABLE DROP COLUMN) before verifying that a rollback script exists. The team requires that every destructive migration has a verified rollback before execution. What approach provides the strongest guarantee?',
      pt: 'O coordenador de refatoração delega uma tarefa de migração de banco a um subagente. O subagente às vezes executa migrações SQL destrutivas (DROP TABLE, ALTER TABLE DROP COLUMN) antes de verificar se existe um script de rollback. O time exige que toda migração destrutiva tenha um rollback verificado antes da execução. Qual abordagem oferece a garantia mais forte?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: "Have the coordinator agent review the subagent's SQL for destructive statements and withhold approval until a rollback script is present.",
          pt: 'Fazer o agente coordenador revisar o SQL do subagente em busca de statements destrutivos e reter a aprovação até que um script de rollback esteja presente.',
        },
        why: {
          en: 'Incorrect. The coordinator is another LLM agent and provides probabilistic review, not deterministic enforcement. It may also miss destructive patterns in complex SQL statements. Programmatic gates are the correct approach for safety-critical operations.',
          pt: 'Incorreta. O coordenador é outro agente LLM e oferece revisão probabilística, não enforcement determinístico. Ele também pode deixar passar padrões destrutivos em statements SQL complexos. Gates programáticos são a abordagem correta para operações críticas de segurança.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the coordinator were a deterministic program that parsed SQL and blocked execution until a verified rollback gate returned success.',
          pt: 'Ficaria correta apenas se o coordenador fosse um programa determinístico que fizesse parse do SQL e bloqueasse a execução até que um gate de rollback verificado retornasse sucesso.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Run all migrations in a sandboxed database first and check for errors before applying to the real database',
          pt: 'Rodar todas as migrações primeiro em um banco sandboxed e checar erros antes de aplicar no banco real',
        },
        why: {
          en: 'Incorrect. Sandboxing tests for execution errors, not for the existence of rollback scripts. A migration that runs successfully in a sandbox still lacks a rollback plan. The requirement is specifically about verifying rollback scripts before execution.',
          pt: 'Incorreta. O sandbox testa erros de execução, não a existência de scripts de rollback. Uma migração que roda com sucesso no sandbox ainda pode não ter plano de rollback. O requisito é especificamente verificar scripts de rollback antes da execução.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the requirement were to catch runtime failures before production, rather than to guarantee a verified rollback exists before any destructive statement runs.',
          pt: 'Ficaria correta apenas se o requisito fosse pegar falhas de runtime antes da produção, e não garantir que exista um rollback verificado antes de qualquer statement destrutivo rodar.',
        },
      },
      {
        key: 'C',
        text: {
          en: "Add a prerequisite check in the system prompt: 'Always verify rollback scripts exist before executing destructive migrations'",
          pt: "Adicionar uma checagem de pré-requisito no system prompt: 'Always verify rollback scripts exist before executing destructive migrations'",
        },
        why: {
          en: "Incorrect. Prompt instructions are probabilistic. The agent 'sometimes' skips verification, proving that instructions alone are insufficient. Destructive database operations require deterministic guardrails.",
          pt: "Incorreta. Instruções em prompt são probabilísticas. O agente 'às vezes' pula a verificação, o que prova que instruções sozinhas são insuficientes. Operações destrutivas de banco exigem guardrails determinísticos.",
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the team accepted a non-zero failure rate and the requirement were soft guidance rather than a hard safety guarantee.',
          pt: 'Ficaria correta apenas se o time aceitasse uma taxa de falha diferente de zero e o requisito fosse orientação leve, e não uma garantia dura de segurança.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'A programmatic prerequisite gate that blocks any DROP or ALTER TABLE DROP until a rollback verification returns success.',
          pt: 'Um gate programático de pré-requisito que bloqueia qualquer DROP ou ALTER TABLE DROP até que a verificação de rollback retorne sucesso.',
        },
        why: {
          en: 'Correct. A programmatic prerequisite gate physically prevents destructive SQL execution until the rollback verification precondition is met. This provides a deterministic guarantee that no destructive migration runs without a verified rollback, eliminating the failure mode entirely.',
          pt: 'Correta. Um gate programático de pré-requisito impede fisicamente a execução de SQL destrutivo até que a pré-condição de verificação de rollback seja atendida. Isso oferece uma garantia determinística de que nenhuma migração destrutiva roda sem rollback verificado, eliminando o modo de falha por completo.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 1.4 of the exam guide distinguishes programmatic enforcement (hooks, prerequisite gates) from prompt-based guidance, and states that when deterministic compliance is required, prompt instructions alone have a non-zero failure rate. The skills include implementing programmatic prerequisites that block downstream tool calls until prerequisite steps have completed. Destructive SQL without a verified rollback is that kind of safety-critical sequence. Option D blocks DROP / ALTER TABLE DROP until rollback verification returns success. Option A is still probabilistic LLM review. Option B sandboxes for execution errors, not rollback existence. Option C is the prompt approach the scenario already shows failing when the agent sometimes skips verification.',
      pt: 'A Task 1.4 do guia de estudo distingue enforcement programático (hooks, gates de pré-requisito) de orientação por prompt, e afirma que, quando é exigida conformidade determinística, instruções em prompt sozinhas têm taxa de falha diferente de zero. As skills incluem implementar pré-requisitos programáticos que bloqueiam chamadas de tool a jusante até que os passos prévios tenham sido concluídos. SQL destrutivo sem rollback verificado é exatamente essa sequência crítica de segurança. A opção D bloqueia DROP / ALTER TABLE DROP até que a verificação de rollback retorne sucesso. A A ainda é revisão probabilística por LLM. A B faz sandbox de erros de execução, não de existência de rollback. A C é a abordagem por prompt que o cenário já mostra falhando quando o agente às vezes pula a verificação.',
    },
    workedExample: {
      en: 'Before: the subagent receives "migrate the users table" and sometimes runs ALTER TABLE users DROP COLUMN legacy_id before checking for a rollback script. Production has no way to undo the drop.\nAfter: a PreToolUse-style gate inspects outgoing SQL. Any DROP TABLE or ALTER TABLE ... DROP is blocked until verify_rollback(migration_id) returns success. The subagent must produce and verify the rollback first, then the destructive statement is allowed.',
      pt: 'Antes: o subagente recebe "migrate the users table" e às vezes roda ALTER TABLE users DROP COLUMN legacy_id antes de checar se existe script de rollback. Em produção não há como desfazer o drop.\nDepois: um gate no estilo PreToolUse inspeciona o SQL de saída. Qualquer DROP TABLE ou ALTER TABLE ... DROP é bloqueado até que verify_rollback(migration_id) retorne sucesso. O subagente precisa produzir e verificar o rollback primeiro; só então o statement destrutivo é permitido.',
    },
    keyTakeaway: {
      en: 'Exam pattern: safety-critical ordering (destructive action only after a verified prerequisite) → programmatic prerequisite gate, not prompt instructions, coordinator LLM review, or sandboxing for a different failure mode.',
      pt: 'Padrão do exame: ordenação crítica de segurança (ação destrutiva só depois de um pré-requisito verificado) → gate programático de pré-requisito, não instruções em prompt, revisão por LLM coordenador ou sandbox para outro modo de falha.',
    },
    domainHint: {
      en: 'D1 · 1.4 Workflow enforcement and handoff',
      pt: 'D1 · 1.4 Enforcement de fluxo e handoff',
    },
  },
  {
    id: 49,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'A coordinator agent receives a request to extract a payment processing module from the monolith into a standalone microservice. The task involves creating new API endpoints, migrating database tables, updating 40+ call sites, and writing integration tests. A junior developer suggests the coordinator should handle the entire task itself to avoid subagent communication overhead.\n\nWhy is this approach wrong?',
      pt: 'Um agente coordenador recebe um pedido para extrair um módulo de processamento de pagamentos do monólito para um microsserviço independente. A tarefa envolve criar novos endpoints de API, migrar tabelas de banco, atualizar 40+ call sites e escrever testes de integração. Um desenvolvedor júnior sugere que o coordenador trate a tarefa inteira sozinho para evitar o overhead de comunicação com subagentes.\n\nPor que essa abordagem está errada?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The coordinator cannot access file system tools, so it physically cannot make code changes.',
          pt: 'O coordenador não tem acesso a tools de sistema de arquivos, então fisicamente não consegue fazer mudanças de código.',
        },
        why: {
          en: 'Incorrect. There is no inherent restriction preventing a coordinator from having file system tools. The issue is architectural — a single agent processing too many files suffers from attention dilution, not tool access limitations.',
          pt: 'Incorreta. Não há restrição inerente impedindo o coordenador de ter tools de sistema de arquivos. O problema é arquitetural: um único agente processando arquivos demais sofre diluição de atenção, e não limitação de acesso a tools.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the coordinator’s allowedTools excluded Read, Write, Edit and similar file tools by design.',
          pt: 'Ficaria correta apenas se o allowedTools do coordenador excluísse por design Read, Write, Edit e tools semelhantes de arquivo.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'The coordinator should never write code — it should only route tasks.',
          pt: 'O coordenador nunca deve escrever código — deve apenas rotear tarefas.',
        },
        why: {
          en: 'Incorrect. The coordinator can handle simple, well-scoped tasks directly. The issue here is not a blanket rule against the coordinator writing code, but that this specific task is too large and cross-cutting for a single agent to handle effectively.',
          pt: 'Incorreta. O coordenador pode tratar diretamente tarefas simples e bem delimitadas. O problema aqui não é uma regra absoluta contra o coordenador escrever código, e sim que esta tarefa específica é grande demais e transversal demais para um único agente tratar com eficácia.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the architecture forbade the coordinator from any implementation work, which is not the guide’s rule for simple, well-scoped tasks.',
          pt: 'Ficaria correta apenas se a arquitetura proibisse o coordenador de qualquer trabalho de implementação, o que não é a regra do guia para tarefas simples e bem delimitadas.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Loading 40+ files into one context dilutes attention — the coordinator should delegate to scoped subagents instead',
          pt: 'Carregar 40+ arquivos em um único contexto dilui a atenção — o coordenador deve delegar a subagentes com contexto delimitado',
        },
        why: {
          en: 'Correct. Large, multi-file tasks suffer from attention dilution when processed in a single context. Delegating to specialist subagents ensures each agent works with focused context. The coordinator should handle task decomposition and context injection, delegating implementation to specialists.',
          pt: 'Correta. Tarefas grandes e multiarquivo sofrem diluição de atenção quando processadas em um único contexto. Delegar a subagentes especialistas garante que cada agente trabalhe com contexto focado. O coordenador deve cuidar da decomposição da tarefa e da injeção de contexto, delegando a implementação aos especialistas.',
        },
      },
      {
        key: 'D',
        text: {
          en: "The coordinator's API rate limits would be exceeded when processing 40+ files.",
          pt: 'Os rate limits de API do coordenador seriam excedidos ao processar 40+ arquivos.',
        },
        why: {
          en: 'Incorrect. API rate limits are a practical concern but not the architectural reason to delegate. The root issue is attention dilution — quality degrades when one agent processes too many items in a single context, regardless of rate limits.',
          pt: 'Incorreta. Rate limits de API são uma preocupação prática, mas não a razão arquitetural para delegar. A causa raiz é diluição de atenção: a qualidade cai quando um agente processa itens demais em um único contexto, independentemente de rate limits.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the failure mode were throttling or quota exhaustion, with quality unaffected by loading all 40+ files into one context.',
          pt: 'Ficaria correta apenas se o modo de falha fosse throttling ou esgotamento de cota, com a qualidade intacta ao carregar todos os 40+ arquivos em um único contexto.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'Task 1.6 of the exam guide covers task decomposition for complex workflows, including splitting large reviews into per-file local analysis plus a cross-file integration pass to avoid attention dilution. The same principle applies here: extracting a payment module across new APIs, database migration, 40+ call sites and tests is too large for one context. The coordinator should decompose and inject scoped context, then delegate implementation to specialist subagents. Avoiding subagent overhead is not worth the quality loss. Option A invents a tool-access ban that does not exist. Option B overstates a blanket ban on coordinator coding. Option D elevates rate limits over the architectural failure mode.',
      pt: 'A Task 1.6 do guia de estudo cobre decomposição de tarefas para fluxos complexos, incluindo dividir revisões grandes em análise local por arquivo mais uma passada de integração entre arquivos, para evitar diluição de atenção. O mesmo princípio vale aqui: extrair um módulo de pagamentos com novas APIs, migração de banco, 40+ call sites e testes é grande demais para um único contexto. O coordenador deve decompor e injetar contexto delimitado, e então delegar a implementação a subagentes especialistas. Evitar o overhead de subagentes não vale a perda de qualidade. A opção A inventa uma proibição de acesso a tools que não existe. A B exagera uma proibição absoluta de o coordenador escrever código. A D eleva rate limits acima do modo de falha arquitetural.',
    },
    workedExample: {
      en: 'Before: the coordinator loads dozens of call sites, the schema, the new service skeleton and the test suite into one session. It updates early files carefully, then invents inconsistent API shapes on later call sites and misses several tests.\nAfter: the coordinator splits the work into API surface, database migration, call-site updates and tests. Each subagent receives only the files and contracts it needs. An integration pass reconciles the pieces, and attention stays focused in every step.',
      pt: 'Antes: o coordenador carrega dezenas de call sites, o schema, o esqueleto do novo serviço e a suíte de testes em uma única sessão. Ele atualiza com cuidado os primeiros arquivos, depois inventa formas de API inconsistentes nos call sites finais e deixa passar vários testes.\nDepois: o coordenador divide o trabalho em superfície de API, migração de banco, atualização de call sites e testes. Cada subagente recebe só os arquivos e contratos de que precisa. Uma passada de integração reconcilia as partes, e a atenção permanece focada em cada etapa.',
    },
    keyTakeaway: {
      en: 'Exam pattern: large multi-file extraction into one agent context → attention dilution; coordinator should decompose and delegate to scoped subagents, not keep everything to avoid communication overhead.',
      pt: 'Padrão do exame: extração grande multiarquivo em um único contexto de agente → diluição de atenção; o coordenador deve decompor e delegar a subagentes delimitados, e não ficar com tudo para evitar overhead de comunicação.',
    },
    domainHint: {
      en: 'D1 · 1.6 Task decomposition strategies',
      pt: 'D1 · 1.6 Estratégias de decomposição de tarefas',
    },
  },
  {
    id: 50,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'A Claude Code agent has spent 30 minutes debugging a failing test suite mid-refactor, trying three different approaches that each modified configuration files. None worked, and its context now holds three sets of conflicting modifications and failed outputs. The developer wants to try a completely different strategy. The developer also wants the agent still to be aware of what has been ruled out, so it does not retry it.\n\nWhat session management approach should they use?',
      pt: 'Um agente Claude Code passou 30 minutos depurando uma suíte de testes que falhava no meio de uma refatoração, tentando três abordagens diferentes que cada uma modificou arquivos de configuração. Nenhuma funcionou, e o contexto dele agora guarda três conjuntos de modificações conflitantes e saídas que falharam. O desenvolvedor quer tentar uma estratégia completamente diferente. O desenvolvedor também quer que o agente continue ciente do que já foi descartado, para não tentar de novo.\n\nQual abordagem de gerenciamento de sessão eles devem usar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Use fork_session from the point before the first debugging attempt, then explore the new strategy.',
          pt: 'Usar fork_session a partir do ponto anterior à primeira tentativa de debug, e então explorar a nova estratégia.',
        },
        why: {
          en: 'Incorrect. Forking from 30 minutes ago creates a branch with no record of what has been ruled out, so the agent may retry a failed approach. Summary injection in a fresh session is more appropriate.',
          pt: 'Incorreta. Fazer fork de 30 minutos atrás cria um branch sem registro do que já foi descartado, então o agente pode tentar de novo uma abordagem que falhou. Injeção de resumo em uma sessão nova é mais apropriada.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the goal were to explore an alternative from a clean pre-debug baseline and the developer did not need the agent to remember what had already failed.',
          pt: 'Ficaria correta apenas se o objetivo fosse explorar uma alternativa a partir de uma baseline limpa pré-debug e o desenvolvedor não precisasse que o agente lembrasse do que já tinha falhado.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Start a fresh session summarising the three failed approaches and why each failed, then pursue the new strategy with clean context.',
          pt: 'Iniciar uma sessão nova resumindo as três abordagens que falharam e por que cada uma falhou, e então seguir a nova estratégia com contexto limpo.',
        },
        why: {
          en: 'Correct. Fresh start with summary injection preserves the knowledge of what has been tried (preventing repetition) while eliminating the polluted context from three sets of conflicting file modifications. The agent starts with clean context and the lessons learned from previous attempts.',
          pt: 'Correta. Um recomeço com injeção de resumo preserva o conhecimento do que já foi tentado (evitando repetição) e elimina o contexto poluído pelos três conjuntos de modificações conflitantes em arquivos. O agente começa com contexto limpo e com as lições das tentativas anteriores.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Continue in the current session and ask the agent to ignore all previous attempts and start fresh.',
          pt: 'Continuar na sessão atual e pedir que o agente ignore todas as tentativas anteriores e comece do zero.',
        },
        why: {
          en: 'Incorrect. Asking the agent to ignore context is unreliable. The three sets of conflicting modifications and failed outputs remain in the context window, and the model may still reason from them. This is a stale/polluted context problem.',
          pt: 'Incorreta. Pedir que o agente ignore o contexto é pouco confiável. Os três conjuntos de modificações conflitantes e saídas que falharam permanecem na janela de contexto, e o modelo ainda pode raciocinar a partir deles. Este é um problema de contexto obsoleto/poluído.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the polluted turns could be removed from the context window by a reliable mechanism other than a verbal "ignore this" instruction.',
          pt: 'Ficaria correta apenas se as turnadas poluídas pudessem ser removidas da janela de contexto por um mecanismo confiável diferente de uma instrução verbal de "ignore isto".',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Start a completely new session with no prior context at all, re-read the failing tests from scratch, and apply the new strategy fresh.',
          pt: 'Iniciar uma sessão completamente nova, sem nenhum contexto prévio, reler os testes que falham do zero e aplicar a nova estratégia em fresco.',
        },
        why: {
          en: 'Incorrect. A completely blank session leaves the agent unaware of what has been ruled out, so it may retry a failed approach. Summary injection preserves that knowledge.',
          pt: 'Incorreta. Uma sessão completamente em branco deixa o agente sem saber o que já foi descartado, então ele pode tentar de novo uma abordagem que falhou. A injeção de resumo preserva esse conhecimento.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if nothing from the failed attempts needed to be remembered and starting blank carried no risk of repeating a ruled-out approach.',
          pt: 'Ficaria correta apenas se nada das tentativas que falharam precisasse ser lembrado e começar em branco não trouxesse risco de repetir uma abordagem já descartada.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 1.7 of the exam guide covers session state, resumption and forking. It notes that starting a new session with a structured summary is more reliable than resuming with stale tool results, and that fork_session creates independent branches from a shared baseline. Here the context is polluted by three conflicting sets of config changes and failed outputs, so continuing (C) keeps that pollution. A blank new session (D) forgets what was ruled out. Forking from before the first attempt (A) also loses that record. The fit is a fresh session with a summary of the three failed approaches and why each failed, then the new strategy on clean context.',
      pt: 'A Task 1.7 do guia de estudo cobre estado de sessão, retomada e forking. Ela observa que iniciar uma sessão nova com um resumo estruturado é mais confiável do que retomar com resultados de tools obsoletos, e que fork_session cria branches independentes a partir de uma baseline compartilhada. Aqui o contexto está poluído por três conjuntos conflitantes de mudanças de config e saídas que falharam, então continuar (C) mantém essa poluição. Uma sessão nova em branco (D) esquece o que foi descartado. Fazer fork de antes da primeira tentativa (A) também perde esse registro. O encaixe é uma sessão nova com um resumo das três abordagens que falharam e por que cada uma falhou, e então a nova estratégia em contexto limpo.',
    },
    workedExample: {
      en: 'Before: the session still contains edits that flipped the test runner to Jest, then to Vitest, then back, plus three failing stack traces. Asking the agent to "ignore prior attempts" still leaves those turns in context, and it proposes Jest again.\nAfter: a new session opens with a short summary: "Tried Jest config X (failed: module resolution), Vitest Y (failed: missing globals), custom runner Z (failed: timeout). Do not retry those. Next strategy: isolate the flaky suite and fix the shared fixture." The agent pursues that plan without reopening the ruled-out paths.',
      pt: 'Antes: a sessão ainda contém edições que trocaram o test runner para Jest, depois Vitest, depois de volta, mais três stack traces de falha. Pedir que o agente "ignore as tentativas anteriores" ainda deixa essas turnadas no contexto, e ele propõe Jest de novo.\nDepois: uma sessão nova abre com um resumo curto: "Tentamos Jest config X (falhou: resolução de módulos), Vitest Y (falhou: globals ausentes), runner custom Z (falhou: timeout). Não repita essas. Próxima estratégia: isolar a suíte flaky e corrigir o fixture compartilhado." O agente segue esse plano sem reabrir os caminhos já descartados.',
    },
    keyTakeaway: {
      en: 'Exam pattern: polluted context after failed attempts + need to remember what was ruled out → fresh session with summary injection; not fork-from-before (loses lessons), continue-and-ignore (keeps pollution), or blank session (may retry failures).',
      pt: 'Padrão do exame: contexto poluído após tentativas que falharam + necessidade de lembrar o que foi descartado → sessão nova com injeção de resumo; não fork-de-antes (perde as lições), continuar-e-ignorar (mantém a poluição) nem sessão em branco (pode repetir falhas).',
    },
    domainHint: {
      en: 'D1 · 1.7 Session state and resumption',
      pt: 'D1 · 1.7 Estado de sessão e retomada',
    },
  },
  {
    id: 51,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'You are planning how Claude should tackle a large, unfamiliar refactoring effort. Which characteristics of the work indicate dynamic adaptive decomposition rather than a fixed sequential pipeline?',
      pt: 'Você está planejando como o Claude deve atacar um esforço grande e desconhecido de refatoração. Quais características do trabalho indicam decomposição dinâmica adaptativa, e não um pipeline sequencial fixo?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The useful subtasks only become clear as intermediate findings come in.',
          pt: 'As subtarefas úteis só ficam claras à medida que os achados intermediários chegam.',
        },
        why: {
          en: 'Correct. Adaptive plans generate subtasks from what each step discovers, which a fixed pipeline cannot do.',
          pt: 'Correta. Planos adaptativos geram subtarefas a partir do que cada etapa descobre, o que um pipeline fixo não consegue fazer.',
        },
      },
      {
        key: 'B',
        text: {
          en: "Each step's output feeds the next in a stable, known order.",
          pt: 'A saída de cada etapa alimenta a próxima em uma ordem estável e conhecida.',
        },
        why: {
          en: 'Incorrect. A stable, known step order is the defining property of a sequential pipeline, not of adaptive decomposition.',
          pt: 'Incorreta. Uma ordem de etapas estável e conhecida é a propriedade definidora de um pipeline sequencial, e não de decomposição adaptativa.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the question asked for signs of a fixed sequential pipeline rather than dynamic adaptive decomposition.',
          pt: 'Ficaria correta se a pergunta pedisse sinais de um pipeline sequencial fixo, e não de decomposição dinâmica adaptativa.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'The review covers the same predictable set of aspects on every run.',
          pt: 'A revisão cobre o mesmo conjunto previsível de aspectos a cada execução.',
        },
        why: {
          en: 'Incorrect. A predictable multi-aspect review is exactly where a fixed prompt-chaining pipeline fits best.',
          pt: 'Incorreta. Uma revisão previsível de múltiplos aspectos é exatamente onde um pipeline fixo de prompt chaining se encaixa melhor.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the question asked when to use a fixed sequential pipeline, since predictable multi-aspect reviews are that case.',
          pt: 'Ficaria correta se a pergunta pedisse quando usar um pipeline sequencial fixo, já que revisões previsíveis de múltiplos aspectos são exatamente esse caso.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The task is open-ended, like adding comprehensive tests to a legacy codebase you have not mapped yet.',
          pt: 'A tarefa é aberta, como adicionar testes abrangentes a um codebase legado que você ainda não mapeou.',
        },
        why: {
          en: 'Correct. Open-ended work fits adaptive decomposition: map structure first, then build a prioritized plan that adapts as dependencies surface.',
          pt: 'Correta. Trabalho aberto se encaixa em decomposição adaptativa: mapear a estrutura primeiro, depois montar um plano priorizado que se adapta conforme as dependências aparecem.',
        },
      },
    ],
    correct: ['A', 'D'],
    explanation: {
      en: 'Task 1.6 of the exam guide contrasts fixed sequential pipelines (prompt chaining) with dynamic adaptive decomposition based on intermediate findings. Fixed pipelines suit predictable, repeatable workflows, such as a review that covers the same aspects every run or steps that feed the next in a known order (B and C). Dynamic decomposition suits open-ended investigation where useful subtasks only become clear as findings arrive (A), for example adding comprehensive tests to a legacy codebase you have not mapped yet (D): map structure, identify high-impact areas, then adapt the plan as dependencies appear.',
      pt: 'A Task 1.6 do guia de estudo contrasta pipelines sequenciais fixos (prompt chaining) com decomposição dinâmica adaptativa baseada em achados intermediários. Pipelines fixos servem a fluxos previsíveis e repetíveis, como uma revisão que cobre os mesmos aspectos a cada execução ou etapas que alimentam a próxima em ordem conhecida (B e C). A decomposição dinâmica serve a investigação aberta, em que as subtarefas úteis só ficam claras conforme os achados chegam (A), por exemplo adicionar testes abrangentes a um codebase legado ainda não mapeado (D): mapear a estrutura, identificar áreas de alto impacto e adaptar o plano conforme as dependências aparecem.',
    },
    workedExample: {
      en: 'Before: the coordinator always runs the same four steps — inventory files, rename symbols, update imports, run tests — even when the first pass shows half the pain is in a shared fixture the plan never mentioned.\nAfter: the coordinator maps the legacy test layout first. Intermediate findings show a shared fixture and three flaky suites. It then builds a prioritized plan for those discoveries and adapts when a new dependency appears, instead of forcing a fixed pipeline.',
      pt: 'Antes: o coordenador sempre roda as mesmas quatro etapas — inventariar arquivos, renomear símbolos, atualizar imports, rodar testes — mesmo quando a primeira passada mostra que metade da dor está em um fixture compartilhado que o plano nunca mencionou.\nDepois: o coordenador mapeia primeiro o layout de testes legado. Achados intermediários mostram um fixture compartilhado e três suítes flaky. Ele então monta um plano priorizado para essas descobertas e se adapta quando uma nova dependência aparece, em vez de forçar um pipeline fixo.',
    },
    keyTakeaway: {
      en: 'Exam pattern: choose dynamic adaptive decomposition when subtasks emerge from intermediate findings and the work is open-ended; choose a fixed sequential pipeline when step order and aspects are stable and predictable.',
      pt: 'Padrão do exame: escolha decomposição dinâmica adaptativa quando as subtarefas emergem de achados intermediários e o trabalho é aberto; escolha um pipeline sequencial fixo quando a ordem das etapas e os aspectos são estáveis e previsíveis.',
    },
    domainHint: {
      en: 'D1 · 1.6 Task decomposition strategies',
      pt: 'D1 · 1.6 Estratégias de decomposição de tarefas',
    },
  },
  {
    id: 52,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: "The team's refactoring pipeline uses a PreToolUse hook to enforce that every new microservice includes a Dockerfile. The hook checks for the Dockerfile at the moment the create_service tool is called. A developer points out that some services have their Dockerfiles added in a later commit by a different subagent. That split is deliberate, and unfinished work must not fail the build. What should the team change?",
      pt: 'O pipeline de refatoração do time usa um hook PreToolUse para exigir que todo microsserviço novo inclua um Dockerfile. O hook checa o Dockerfile no momento em que a tool create_service é chamada. Um desenvolvedor aponta que alguns serviços têm o Dockerfile adicionado em um commit posterior por outro subagente. Essa divisão é deliberada, e trabalho incompleto não deve falhar o build. O que o time deve mudar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Switch the hook to PostToolUse on create_service, so it checks after creation whether a Dockerfile was added',
          pt: 'Trocar o hook para PostToolUse em create_service, para checar depois da criação se um Dockerfile foi adicionado',
        },
        why: {
          en: 'Incorrect. PostToolUse checks after the tool executes but still only at that single point in time. If the Dockerfile is added in a later commit by a different subagent, PostToolUse on create_service will still miss it.',
          pt: 'Incorreta. O PostToolUse checa depois que a tool executa, mas ainda só naquele único ponto no tempo. Se o Dockerfile for adicionado em um commit posterior por outro subagente, o PostToolUse em create_service ainda vai deixar passar.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if create_service itself always added the Dockerfile in the same call, so a check immediately after that tool would see a complete service.',
          pt: 'Ficaria correta apenas se o próprio create_service sempre adicionasse o Dockerfile na mesma chamada, de modo que uma checagem logo após essa tool veria um serviço completo.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Keep the PreToolUse hook on create_service and add a timeout that waits for the Dockerfile to appear',
          pt: 'Manter o hook PreToolUse em create_service e adicionar um timeout que espera o Dockerfile aparecer',
        },
        why: {
          en: 'Incorrect. Adding a timeout introduces non-deterministic behaviour and race conditions. The correct fix is to move the enforcement gate to the right point in the workflow, not to add polling delays.',
          pt: 'Incorreta. Adicionar um timeout introduz comportamento não determinístico e race conditions. A correção certa é mover o gate de enforcement para o ponto certo do fluxo, e não adicionar atrasos de polling.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the Dockerfile were guaranteed to appear within a fixed window of the same create_service call, which the deliberate later-commit split rules out.',
          pt: 'Ficaria correta apenas se o Dockerfile tivesse garantia de aparecer dentro de uma janela fixa da mesma chamada create_service, o que a divisão deliberada em commit posterior descarta.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Run the check on every file write and keep failing the build until a Dockerfile appears',
          pt: 'Rodar a checagem em toda escrita de arquivo e continuar falhando o build até que um Dockerfile apareça',
        },
        why: {
          en: 'Incorrect. Running a Dockerfile check on every file write fails the build on services whose Dockerfile is still to come, and the question says that split is deliberate. The check should happen once at the right boundary (deployment or merge), not continuously during development.',
          pt: 'Incorreta. Rodar uma checagem de Dockerfile em toda escrita de arquivo falha o build em serviços cujo Dockerfile ainda vai chegar, e a questão diz que essa divisão é deliberada. A checagem deve acontecer uma vez no limite certo (deploy ou merge), e não continuamente durante o desenvolvimento.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every service had to be complete at every write and unfinished intermediate states were forbidden, which the scenario rejects.',
          pt: 'Ficaria correta apenas se todo serviço tivesse que estar completo em toda escrita e estados intermediários incompletos fossem proibidos, o que o cenário rejeita.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Move the check to the deployment or merge tool, where the service must be complete',
          pt: 'Mover a checagem para a tool de deploy ou de merge, onde o serviço precisa estar completo',
        },
        why: {
          en: 'Correct. Enforce a compliance check at the boundary where the precondition must hold, which here is deployment or merge. Checking when the service is created is too early, because the workflow adds Dockerfiles in later steps. A gate at deployment or merge finds every required file, whichever subagent added it.',
          pt: 'Correta. Aplique a checagem de conformidade no limite em que a pré-condição precisa valer, que aqui é o deploy ou o merge. Checar na criação do serviço é cedo demais, porque o fluxo adiciona Dockerfiles em etapas posteriores. Um gate no deploy ou no merge encontra todo arquivo exigido, independentemente de qual subagente o adicionou.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 1.5 of the exam guide covers Agent SDK hooks that intercept outgoing tool calls to enforce compliance rules. The failure here is not the hook type alone, but the enforcement point: PreToolUse on create_service runs before the Dockerfile exists by design. Switching to PostToolUse on the same tool (A) still checks at creation time. A timeout wait (B) adds races. Checking every write (C) fails unfinished work that the team allows. The strongest fix is to move the gate to the deployment or merge tool, where the service must be complete and any subagent’s later Dockerfile will already be present.',
      pt: 'A Task 1.5 do guia de estudo cobre hooks do Agent SDK que interceptam chamadas de tool de saída para aplicar regras de conformidade. A falha aqui não é só o tipo do hook, e sim o ponto de enforcement: PreToolUse em create_service roda antes de o Dockerfile existir, por design. Trocar para PostToolUse na mesma tool (A) ainda checa no momento da criação. Um timeout de espera (B) adiciona races. Checar toda escrita (C) falha trabalho incompleto que o time permite. A correção mais forte é mover o gate para a tool de deploy ou de merge, onde o serviço precisa estar completo e o Dockerfile posterior de qualquer subagente já estará presente.',
    },
    workedExample: {
      en: 'Before: create_service runs, PreToolUse looks for Dockerfile, finds none, and fails the build even though another subagent will add Dockerfile in the next commit.\nAfter: create_service and the Dockerfile subagent finish without that early gate. At merge_or_deploy, a PreToolUse hook requires Dockerfile for every new service path. Incomplete mid-pipeline work no longer fails; incomplete services never ship.',
      pt: 'Antes: create_service roda, o PreToolUse procura Dockerfile, não encontra e falha o build, mesmo que outro subagente vá adicionar o Dockerfile no próximo commit.\nDepois: create_service e o subagente do Dockerfile terminam sem esse gate antecipado. Em merge_or_deploy, um hook PreToolUse exige Dockerfile em todo caminho de serviço novo. Trabalho incompleto no meio do pipeline não falha mais; serviços incompletos não sobem.',
    },
    keyTakeaway: {
      en: 'Exam pattern: compliance hook firing too early in a deliberate multi-step workflow → move the gate to the boundary where completeness is required (deploy/merge); do not only switch Pre/Post on the early tool, add timeouts, or fail every write.',
      pt: 'Padrão do exame: hook de conformidade disparando cedo demais em um fluxo multi-etapas deliberado → mova o gate para o limite em que a completude é exigida (deploy/merge); não troque só Pre/Post na tool antecipada, não adicione timeouts nem falhe toda escrita.',
    },
    domainHint: {
      en: 'D1 · 1.5 Agent SDK hooks',
      pt: 'D1 · 1.5 Hooks do Agent SDK',
    },
  },
  {
    id: 53,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: "During refactoring, the team wants every Java file that Claude Code creates or edits to be formatted automatically with the project's Checkstyle rules. The team wants the formatter to run once the change is on disk. Developers occasionally forget to run the formatter manually. What is the correct hook configuration?",
      pt: 'Durante a refatoração, o time quer que todo arquivo Java que o Claude Code cria ou edita seja formatado automaticamente com as regras Checkstyle do projeto. O time quer que o formatador rode depois que a mudança estiver em disco. Os desenvolvedores ocasionalmente esquecem de rodar o formatador manualmente. Qual é a configuração correta de hook?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'A PreToolUse hook on the Read tool that verifies all Java files are Checkstyle-compliant before they are read into context, blocking any non-compliant reads',
          pt: 'Um hook PreToolUse na tool Read que verifica se todos os arquivos Java estão em conformidade com o Checkstyle antes de serem lidos no contexto, bloqueando qualquer leitura não conforme',
        },
        why: {
          en: 'Incorrect. Checking files on read does not address the requirement. The goal is to format files when they are written, not to validate files when they are read. Existing legacy files may not be Checkstyle-compliant and should not block reading.',
          pt: 'Incorreta. Checar arquivos na leitura não atende ao requisito. O objetivo é formatar arquivos quando são escritos, e não validar quando são lidos. Arquivos legados existentes podem não estar em conformidade com o Checkstyle e não devem bloquear a leitura.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the goal were to block reading of non-compliant files into context, rather than to format files after they are written.',
          pt: 'Ficaria correta apenas se o objetivo fosse bloquear a leitura de arquivos não conformes no contexto, e não formatar arquivos depois de escritos.',
        },
      },
      {
        key: 'B',
        text: {
          en: "Add 'Always run Checkstyle before saving files' to the project CLAUDE.md",
          pt: "Adicionar 'Always run Checkstyle before saving files' ao CLAUDE.md do projeto",
        },
        why: {
          en: "Incorrect. Prompt instructions are probabilistic. The question states developers 'occasionally forget', and an LLM-based instruction has the same failure mode. A hook provides deterministic enforcement that cannot be skipped.",
          pt: "Incorreta. Instruções em prompt são probabilísticas. A questão diz que os desenvolvedores 'ocasionalmente esquecem', e uma instrução baseada em LLM tem o mesmo modo de falha. Um hook oferece enforcement determinístico que não pode ser pulado.",
        },
        howToMakeCorrect: {
          en: 'Would be correct only if soft guidance were enough and the team accepted a non-zero rate of unformatted writes.',
          pt: 'Ficaria correta apenas se orientação leve bastasse e o time aceitasse uma taxa diferente de zero de escritas sem formatação.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'A PreToolUse hook on the Write tool that runs Checkstyle on the content before the file is written',
          pt: 'Um hook PreToolUse na tool Write que roda Checkstyle no conteúdo antes de o arquivo ser escrito',
        },
        why: {
          en: 'Incorrect. PreToolUse fires before the tool executes. The file has not been written yet, so there is no file on disk to format. PreToolUse is suited for blocking or validating inputs, not for post-processing outputs.',
          pt: 'Incorreta. O PreToolUse dispara antes de a tool executar. O arquivo ainda não foi escrito, então não há arquivo em disco para formatar. O PreToolUse serve para bloquear ou validar entradas, e não para pós-processar saídas.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the goal were to block non-compliant content from being written at all, rather than to format the file once it is on disk.',
          pt: 'Ficaria correta apenas se o objetivo fosse impedir que conteúdo não conforme fosse escrito, e não formatar o arquivo depois que ele estiver em disco.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'A PostToolUse hook on file write operations that runs the Checkstyle formatter on the written file, automatically correcting any style violations',
          pt: 'Um hook PostToolUse nas operações de escrita de arquivo que roda o formatador Checkstyle no arquivo escrito, corrigindo automaticamente qualquer violação de estilo',
        },
        why: {
          en: "Correct. PostToolUse fires after the file is written to disk. A hook that runs the Checkstyle formatter on the output file ensures every written Java file conforms to the project's style rules, regardless of what the model generated. This provides deterministic enforcement without relying on prompt instructions.",
          pt: 'Correta. O PostToolUse dispara depois que o arquivo é escrito em disco. Um hook que roda o formatador Checkstyle no arquivo de saída garante que todo Java escrito fique conforme as regras de estilo do projeto, independentemente do que o modelo gerou. Isso oferece enforcement determinístico sem depender de instruções em prompt.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 1.5 of the exam guide covers PostToolUse hooks that intercept tool results for transformation before the model continues, and distinguishes hooks for deterministic guarantees from prompt instructions for probabilistic compliance. The team wants the formatter to run once the change is on disk, so the hook must fire after the write: PostToolUse on file write operations, running Checkstyle on the written file. Option C fires PreToolUse before the write, when there is no file on disk to format. Option A checks on Read, which is the wrong lifecycle point and would block legacy non-compliant files. Option B puts the rule in CLAUDE.md, which is probabilistic and shares the same "occasionally forget" failure mode. (The mock labels this item under D3 3.1 because option B mentions CLAUDE.md; the decisive pattern is the PostToolUse hook.)',
      pt: 'A Task 1.5 do guia de estudo cobre hooks PostToolUse que interceptam resultados de tools para transformação antes de o modelo continuar, e distingue hooks para garantias determinísticas de instruções em prompt para conformidade probabilística. O time quer que o formatador rode depois que a mudança estiver em disco, então o hook precisa disparar após a escrita: PostToolUse nas operações de escrita, rodando Checkstyle no arquivo escrito. A opção C dispara PreToolUse antes da escrita, quando ainda não há arquivo em disco para formatar. A A checa no Read, que é o ponto errado do ciclo de vida e bloquearia arquivos legados não conformes. A B coloca a regra no CLAUDE.md, que é probabilística e compartilha o mesmo modo de falha de "ocasionalmente esquecer". (O mock rotula este item em D3 3.1 porque a opção B menciona CLAUDE.md; o padrão decisivo é o hook PostToolUse.)',
    },
    workedExample: {
      en: 'Before: Claude writes PaymentService.java with inconsistent braces. Developers sometimes remember to run Checkstyle, sometimes not, and CI fails later.\nAfter: a PostToolUse hook on Write/Edit runs the Checkstyle formatter on the path just written. The file on disk is already compliant before the next tool call, and forgetting the manual step no longer matters.',
      pt: 'Antes: o Claude escreve PaymentService.java com chaves inconsistentes. Os desenvolvedores às vezes lembram de rodar o Checkstyle, às vezes não, e o CI falha depois.\nDepois: um hook PostToolUse em Write/Edit roda o formatador Checkstyle no caminho acabado de escrever. O arquivo em disco já está conforme antes da próxima chamada de tool, e esquecer o passo manual deixa de importar.',
    },
    keyTakeaway: {
      en: 'Exam pattern: format or transform a file after it lands on disk → PostToolUse on write operations; PreToolUse is for blocking/validating before execution; CLAUDE.md instructions are not a deterministic substitute.',
      pt: 'Padrão do exame: formatar ou transformar um arquivo depois que ele cai em disco → PostToolUse nas operações de escrita; PreToolUse é para bloquear/validar antes da execução; instruções no CLAUDE.md não substituem de forma determinística.',
    },
    domainHint: {
      en: 'D3 · 3.1 CLAUDE.md hierarchy (hook pattern: D1 · 1.5)',
      pt: 'D3 · 3.1 Hierarquia do CLAUDE.md (padrão de hook: D1 · 1.5)',
    },
  },
  {
    id: 54,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'The team wants three Claude Code instances working in parallel: one extracting the authentication service, one extracting the billing service, and one updating shared libraries. All three need to commit to the same repository without conflicts. What is the correct setup?',
      pt: 'O time quer três instâncias do Claude Code trabalhando em paralelo: uma extraindo o serviço de autenticação, uma extraindo o serviço de billing e uma atualizando bibliotecas compartilhadas. As três precisam fazer commit no mesmo repositório sem conflitos. Qual é a configuração correta?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Use git worktree to create three separate working directories, each on its own branch, with one Claude Code instance per worktree',
          pt: 'Usar git worktree para criar três diretórios de trabalho separados, cada um no seu próprio branch, com uma instância do Claude Code por worktree',
        },
        why: {
          en: 'Correct. git worktree creates multiple working directories from the same repository, each checked out to a different branch. Each Claude Code instance operates in its own isolated file system while sharing the same git history. This eliminates file system conflicts between parallel instances.',
          pt: 'Correta. O git worktree cria vários diretórios de trabalho a partir do mesmo repositório, cada um com checkout em um branch diferente. Cada instância do Claude Code opera no seu próprio sistema de arquivos isolado, compartilhando o mesmo histórico git. Isso elimina conflitos de sistema de arquivos entre instâncias paralelas.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Use fork_session to run the three tasks as parallel branches within a single Claude Code session',
          pt: 'Usar fork_session para rodar as três tarefas como branches paralelos dentro de uma única sessão do Claude Code',
        },
        why: {
          en: 'Incorrect. fork_session creates parallel exploration branches within the conversation context, not separate file system environments. Three large extraction tasks need their own working directory to avoid file conflicts, which requires git worktree.',
          pt: 'Incorreta. O fork_session cria branches paralelos de exploração dentro do contexto da conversa, e não ambientes separados de sistema de arquivos. Três tarefas grandes de extração precisam do próprio diretório de trabalho para evitar conflitos de arquivo, o que exige git worktree.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the goal were to explore divergent reasoning paths from a shared analysis baseline inside one conversation, not to write and commit three parallel codebases.',
          pt: 'Ficaria correta apenas se o objetivo fosse explorar caminhos divergentes de raciocínio a partir de uma baseline compartilhada dentro de uma conversa, e não escrever e commitar três codebases em paralelo.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Run all three in one checkout, each started with --add-dir pointing at its own service directory',
          pt: 'Rodar as três em um único checkout, cada uma iniciada com --add-dir apontando para o próprio diretório de serviço',
        },
        why: {
          en: 'Incorrect. --add-dir gives a Claude Code instance access to directories beyond its working directory; it does not create a separate checkout or branch. All three instances would still share one working tree and one index, so their staging and commits collide. It suits a case where one session needs to read or edit files in another directory.',
          pt: 'Incorreta. O --add-dir dá a uma instância do Claude Code acesso a diretórios além do seu diretório de trabalho; não cria um checkout ou branch separado. As três instâncias ainda compartilhariam uma working tree e um index, então o staging e os commits colidem. Serve para o caso em que uma sessão precisa ler ou editar arquivos em outro diretório.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if a single session needed extra directory access, not if three parallel writers needed isolated working trees and branches.',
          pt: 'Ficaria correta apenas se uma única sessão precisasse de acesso extra a diretórios, e não se três escritores em paralelo precisassem de working trees e branches isolados.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Run the three instances in sequence on one branch, each committing before the next one starts',
          pt: 'Rodar as três instâncias em sequência em um único branch, cada uma fazendo commit antes de a próxima começar',
        },
        why: {
          en: 'Incorrect. Running them one after another avoids conflicts but gives up the parallel work, so the three extractions take three times as long. Sequencing fits when the tasks depend on each other, for example when the service extractions need the updated shared libraries first.',
          pt: 'Incorreta. Rodá-las uma após a outra evita conflitos, mas abre mão do trabalho paralelo, então as três extrações demoram o triplo. A sequência serve quando as tarefas dependem umas das outras, por exemplo quando as extrações de serviço precisam primeiro das bibliotecas compartilhadas atualizadas.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if parallelism were not required and the three tasks had a hard dependency order that forbade concurrent commits.',
          pt: 'Ficaria correta apenas se o paralelismo não fosse exigido e as três tarefas tivessem uma ordem dura de dependência que proibisse commits concorrentes.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 3.6 of the exam guide covers integrating Claude Code into automated pipelines and session context isolation. For three parallel writers that must commit to one repository without conflicts, each instance needs its own working directory and branch. git worktree gives exactly that: separate checkouts from the same repo, one Claude Code instance per worktree. fork_session (B) only branches conversation context, not the file system. --add-dir (C) widens one instance’s directory access inside a shared checkout, so three instances still collide on the same index. Sequencing on one branch (D) avoids conflicts by giving up parallelism, which the scenario asks for.',
      pt: 'A Task 3.6 do guia de estudo cobre a integração do Claude Code em pipelines automatizados e o isolamento de contexto de sessão. Para três escritores em paralelo que precisam fazer commit em um repositório sem conflitos, cada instância precisa do próprio diretório de trabalho e branch. O git worktree dá exatamente isso: checkouts separados do mesmo repo, uma instância do Claude Code por worktree. O fork_session (B) só ramifica o contexto da conversa, não o sistema de arquivos. O --add-dir (C) amplia o acesso a diretórios de uma instância dentro de um checkout compartilhado, então três instâncias ainda colidem no mesmo index. Sequenciar em um branch (D) evita conflitos abrindo mão do paralelismo, que o cenário pede.',
    },
    workedExample: {
      en: 'Before: three Claude Code processes run in the same clone. Auth and billing both stage src/shared/config.ts, and one commit overwrites the other’s work.\nAfter: git worktree add ../auth-extract -b extract/auth, git worktree add ../billing-extract -b extract/billing, and a third worktree for shared libs. Each Claude Code instance works only in its worktree, commits on its branch, and later PRs or merges reconcile the three branches.',
      pt: 'Antes: três processos do Claude Code rodam no mesmo clone. Auth e billing ambos fazem stage de src/shared/config.ts, e um commit sobrescreve o trabalho do outro.\nDepois: git worktree add ../auth-extract -b extract/auth, git worktree add ../billing-extract -b extract/billing, e um terceiro worktree para as libs compartilhadas. Cada instância do Claude Code trabalha só no seu worktree, faz commit no seu branch, e depois PRs ou merges reconciliam os três branches.',
    },
    keyTakeaway: {
      en: 'Exam pattern: parallel Claude Code writers on one repo without conflicts → git worktree (separate working directories + branches); not fork_session, not --add-dir on one checkout, and not sequential runs when parallelism is required.',
      pt: 'Padrão do exame: escritores Claude Code em paralelo no mesmo repo sem conflitos → git worktree (diretórios de trabalho + branches separados); não fork_session, não --add-dir em um único checkout, e não execuções sequenciais quando o paralelismo é exigido.',
    },
    domainHint: {
      en: 'D3 · 3.6 CI/CD integration',
      pt: 'D3 · 3.6 Integração CI/CD',
    },
  },
  {
    id: 55,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: "Project-level .claude/CLAUDE.md says 'use 4-space indentation matching the existing codebase.' A senior architect has 'use 2-space indentation' in their user-level ~/.claude/CLAUDE.md. In recent sessions the architect's code has come back in 2 spaces and broken the build. The team needs a guarantee that 4-space indentation is applied on every save. What should they do?",
      pt: "O .claude/CLAUDE.md em nível de projeto diz 'use 4-space indentation matching the existing codebase.' Um arquiteto sênior tem 'use 2-space indentation' no ~/.claude/CLAUDE.md em nível de usuário. Nas sessões recentes, o código do arquiteto voltou com 2 espaços e quebrou o build. O time precisa de uma garantia de que a indentação de 4 espaços seja aplicada em todo save. O que eles devem fazer?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Ask the architect to delete their user-level ~/.claude/CLAUDE.md so there is no conflict to resolve.',
          pt: 'Pedir que o arquiteto apague o ~/.claude/CLAUDE.md em nível de usuário, para não haver conflito a resolver.',
        },
        why: {
          en: 'Incorrect. This does not scale: every new teammate would have to do the same. It treats a personal config as a team problem and does not fix the fragility of relying on guidance-style config for a rule that must be enforced.',
          pt: 'Incorreta. Isso não escala: todo novo colega teria que fazer o mesmo. Trata uma config pessoal como problema de time e não corrige a fragilidade de depender de config no estilo orientação para uma regra que precisa ser enforced.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the only conflict source were one person’s file and soft guidance were enough once that file was gone.',
          pt: 'Ficaria correta apenas se a única fonte de conflito fosse o arquivo de uma pessoa e orientação leve bastasse depois que esse arquivo sumisse.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Move the 4-space rule into a CLAUDE.local.md at the project root so it is appended last and reads after the user-level file.',
          pt: 'Mover a regra de 4 espaços para um CLAUDE.local.md na raiz do projeto, para que seja anexado por último e lido depois do arquivo em nível de usuário.',
        },
        why: {
          en: 'Incorrect. Files are loaded in order, but the docs describe load order, not hard precedence, and warn that conflicts may resolve arbitrarily. Local files are also typically gitignored, so they are a poor home for team standards.',
          pt: 'Incorreta. Os arquivos são carregados em ordem, mas a documentação descreve ordem de carga, não precedência dura, e avisa que conflitos podem se resolver de forma arbitrária. Arquivos local também costumam ser gitignored, então são um mau lugar para padrões de time.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if load order were documented as hard override precedence and local files were shared via version control for the whole team.',
          pt: 'Ficaria correta apenas se a ordem de carga fosse documentada como precedência dura de override e os arquivos local fossem compartilhados via version control para o time inteiro.',
        },
      },
      {
        key: 'C',
        text: {
          en: "Leave the rule in project-level .claude/CLAUDE.md — the more specific scope wins on conflicts, so the project rule will override the architect's user-level preference.",
          pt: 'Deixar a regra no .claude/CLAUDE.md em nível de projeto — o escopo mais específico vence nos conflitos, então a regra do projeto vai sobrescrever a preferência em nível de usuário do arquiteto.',
        },
        why: {
          en: 'Incorrect. "More specific scope wins" is a popular paraphrase, not the documented behaviour. CLAUDE.md files are concatenated into context rather than overriding each other, and conflicts may be picked arbitrarily. The team has already seen this assumption fail in production.',
          pt: 'Incorreta. "O escopo mais específico vence" é uma paráfrase popular, não o comportamento documentado. Os arquivos CLAUDE.md são concatenados no contexto em vez de se sobrescreverem, e conflitos podem ser escolhidos de forma arbitrária. O time já viu essa hipótese falhar em produção.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if Anthropic documented hard scope precedence where project rules always override user-level rules, which the scenario’s broken builds already contradict.',
          pt: 'Ficaria correta apenas se a Anthropic documentasse precedência dura de escopo em que regras de projeto sempre sobrescrevem as de usuário, o que os builds quebrados do cenário já contradizem.',
        },
      },
      {
        key: 'D',
        text: {
          en: "Add a PostToolUse hook that runs the team's formatter after every Write/Edit, so 4-space indentation is enforced regardless of what Claude generates",
          pt: 'Adicionar um hook PostToolUse que roda o formatador do time depois de todo Write/Edit, para que a indentação de 4 espaços seja enforced independentemente do que o Claude gerar',
        },
        why: {
          en: "Correct. CLAUDE.md is delivered as guidance with no guarantee of strict compliance, and conflicting rules may be picked arbitrarily. Hooks execute as shell commands at fixed lifecycle events and apply regardless of what Claude decides. A PostToolUse hook running the formatter is the option that gives a hard guarantee on every save.",
          pt: 'Correta. O CLAUDE.md é entregue como orientação, sem garantia de conformidade estrita, e regras conflitantes podem ser escolhidas de forma arbitrária. Hooks executam como comandos de shell em eventos fixos do ciclo de vida e se aplicam independentemente do que o Claude decidir. Um hook PostToolUse rodando o formatador é a opção que dá garantia dura em todo save.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 3.1 of the exam guide covers the CLAUDE.md hierarchy (user / project / directory) and diagnosing inconsistent behaviour across sessions. For a rule that must hold on every save, CLAUDE.md alone is the wrong enforcement layer: it is guidance, conflicts can resolve arbitrarily, and the architect’s 2-space user-level rule already beats the project’s 4-space intent in practice. Task 1.5’s PostToolUse pattern fits: run the team formatter after Write/Edit so indentation is corrected on disk regardless of what Claude emitted. Option A does not scale. Option B misreads load order as hard precedence and parks a team standard in a typically gitignored local file. Option C relies on the unsupported “more specific scope wins” paraphrase the team has already seen fail.',
      pt: 'A Task 3.1 do guia de estudo cobre a hierarquia do CLAUDE.md (usuário / projeto / diretório) e o diagnóstico de comportamento inconsistente entre sessões. Para uma regra que precisa valer em todo save, o CLAUDE.md sozinho é a camada errada de enforcement: é orientação, conflitos podem se resolver de forma arbitrária, e a regra de 2 espaços em nível de usuário do arquiteto já vence na prática a intenção de 4 espaços do projeto. O padrão PostToolUse da Task 1.5 se encaixa: rodar o formatador do time depois de Write/Edit para corrigir a indentação em disco independentemente do que o Claude emitiu. A opção A não escala. A B lê ordem de carga como precedência dura e guarda um padrão de time em um arquivo local tipicamente gitignored. A C depende da paráfrase sem suporte "o escopo mais específico vence", que o time já viu falhar.',
    },
    workedExample: {
      en: 'Before: project CLAUDE.md asks for 4 spaces; the architect’s ~/.claude/CLAUDE.md asks for 2. Claude sometimes follows the user file, CI rejects the diff, and asking people to delete personal configs does not stop the next hire from repeating it.\nAfter: a PostToolUse hook on Write/Edit runs the project formatter. Whatever Claude writes is rewritten to 4 spaces on disk before the next step, so the build no longer depends on which CLAUDE.md line Claude preferred.',
      pt: 'Antes: o CLAUDE.md do projeto pede 4 espaços; o ~/.claude/CLAUDE.md do arquiteto pede 2. O Claude às vezes segue o arquivo de usuário, o CI rejeita o diff, e pedir que as pessoas apaguem configs pessoais não impede o próximo contratado de repetir isso.\nDepois: um hook PostToolUse em Write/Edit roda o formatador do projeto. O que o Claude escrever é reescrito para 4 espaços em disco antes do próximo passo, então o build deixa de depender de qual linha do CLAUDE.md o Claude preferiu.',
    },
    keyTakeaway: {
      en: 'Exam pattern: CLAUDE.md conflict + rule that must always hold → PostToolUse formatter hook for hard enforcement; do not rely on deleting user files, CLAUDE.local.md load order, or “more specific scope wins.”',
      pt: 'Padrão do exame: conflito de CLAUDE.md + regra que precisa sempre valer → hook PostToolUse com formatador para enforcement duro; não dependa de apagar arquivos de usuário, ordem de carga de CLAUDE.local.md ou “o escopo mais específico vence.”',
    },
    domainHint: {
      en: 'D3 · 3.1 CLAUDE.md hierarchy (enforcement: D1 · 1.5 hooks)',
      pt: 'D3 · 3.1 Hierarquia do CLAUDE.md (enforcement: D1 · 1.5 hooks)',
    },
  },
  {
    id: 56,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: "A developer asks Claude Code to 'explain the order processing pipeline' before refactoring it. The pipeline spans 15 classes across 4 packages with deep inheritance and callback chains. Claude Code reads 3 files and produces a superficial summary that misses the callback chain entirely. Nobody can yet say which classes the callback chain passes through. The callback chain has to be traced across all four packages in one pass. The main session's context must stay free for the refactor that follows.\n\nWhat approach would produce a more thorough analysis?",
      pt: "Um desenvolvedor pede ao Claude Code para 'explain the order processing pipeline' antes de refatorá-lo. O pipeline cobre 15 classes em 4 pacotes, com herança profunda e cadeias de callback. O Claude Code lê 3 arquivos e produz um resumo superficial que deixa passar a cadeia de callback por completo. Ninguém ainda sabe por quais classes a cadeia de callback passa. A cadeia de callback precisa ser rastreada pelos quatro pacotes em uma única passada. O contexto da sessão principal precisa ficar livre para a refatoração que vem a seguir.\n\nQual abordagem produziria uma análise mais completa?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Re-prompt Claude Code with more specific instructions listing all 15 classes to read',
          pt: 'Reenviar o prompt ao Claude Code com instruções mais específicas listando todas as 15 classes a ler',
        },
        why: {
          en: 'Incorrect. Listing all 15 classes has Claude read them in the main session, which the question says must stay free for the refactor, and it fixes the prompt when the problem is that the initial exploration was too shallow.',
          pt: 'Incorreta. Listar todas as 15 classes faz o Claude lê-las na sessão principal, que a questão diz que precisa ficar livre para a refatoração, e corrige o prompt quando o problema é que a exploração inicial foi rasa demais.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if keeping discovery out of the main session were not required and a fuller file list alone would produce the cross-package callback map.',
          pt: 'Ficaria correta apenas se manter a descoberta fora da sessão principal não fosse exigido e uma lista mais completa de arquivos sozinha produzisse o mapa de callbacks entre pacotes.',
        },
      },
      {
        key: 'B',
        text: {
          en: "Use an Explore subagent for verbose discovery across the pipeline's classes and callback chains",
          pt: 'Usar um subagente Explore para descoberta verbosa pelas classes e cadeias de callback do pipeline',
        },
        why: {
          en: 'Correct. The Explore subagent is purpose-built for verbose, thorough codebase discovery. It systematically follows references, traces inheritance, and maps control flow across files — exactly what is needed for a complex event-driven pipeline. Regular Claude Code defaults to efficient, minimal reads; the Explore subagent prioritises comprehensive discovery and returns a summary so the main session stays free for the refactor.',
          pt: 'Correta. O subagente Explore é feito para descoberta verbosa e completa de codebase. Ele segue referências de forma sistemática, rastreia herança e mapeia fluxo de controle entre arquivos — exatamente o que um pipeline event-driven complexo precisa. O Claude Code regular tende a leituras eficientes e mínimas; o Explore prioriza descoberta abrangente e devolve um resumo para a sessão principal ficar livre para a refatoração.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Switch to plan mode and ask Claude Code to create a plan for understanding the pipeline',
          pt: 'Mudar para plan mode e pedir que o Claude Code crie um plano para entender o pipeline',
        },
        why: {
          en: 'Incorrect. Plan mode can safely explore a codebase before you commit to changes, but it drives toward a change plan, and the guide names the Explore subagent as the tool that keeps verbose discovery out of the main conversation, which the question says must stay free for the refactor. (Current product behaviour may also isolate plan research in a Plan subagent; the exam follows the guide’s Explore naming for this case.)',
          pt: 'Incorreta. O plan mode pode explorar com segurança um codebase antes de você se comprometer com mudanças, mas ele aponta para um plano de mudança, e o guia nomeia o subagente Explore como a ferramenta que mantém a descoberta verbosa fora da conversa principal, que a questão diz que precisa ficar livre para a refatoração. (O comportamento atual do produto também pode isolar a pesquisa do plan em um subagente Plan; o exame segue a nomenclatura Explore do guia neste caso.)',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the immediate goal were an implementation plan for the refactor rather than a thorough discovery pass that must stay out of the main session context.',
          pt: 'Ficaria correta se o objetivo imediato fosse um plano de implementação da refatoração, e não uma passada completa de descoberta que precisa ficar fora do contexto da sessão principal.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Run multiple Claude Code sessions, each analysing a different package, then manually combine the results',
          pt: 'Rodar várias sessões do Claude Code, cada uma analisando um pacote diferente, e depois combinar os resultados manualmente',
        },
        why: {
          en: "Incorrect. Splitting analysis across sessions loses the cross-package context, and the scenario asks for the callback chain to be traced across all four packages in one pass. The pipeline's complexity comes from how the 4 packages interact, which requires analysing all four together.",
          pt: 'Incorreta. Dividir a análise entre sessões perde o contexto entre pacotes, e o cenário pede que a cadeia de callback seja rastreada pelos quatro pacotes em uma única passada. A complexidade do pipeline vem de como os 4 pacotes interagem, o que exige analisar os quatro juntos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if each package were independent and no single cross-package callback chain had to be traced in one pass.',
          pt: 'Ficaria correta apenas se cada pacote fosse independente e nenhuma cadeia de callback entre pacotes tivesse que ser rastreada em uma única passada.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 3.4 of the exam guide names the Explore subagent for isolating verbose discovery output and returning summaries so the main conversation context stays available for later work. The pipeline spans 15 classes across 4 packages; a shallow three-file read missed the callback chain; discovery must cross all four packages in one pass; and the main session must stay free for the refactor. That is exactly Explore’s job. Option A dumps the full read into the main session. Option C steers toward a change plan when the need is thorough discovery kept out of the main context. Option D splits packages across sessions and loses the cross-package callback map.',
      pt: 'A Task 3.4 do guia de estudo nomeia o subagente Explore para isolar a saída verbosa de descoberta e devolver resumos, de modo que o contexto da conversa principal fique disponível para o trabalho seguinte. O pipeline cobre 15 classes em 4 pacotes; uma leitura rasa de três arquivos deixou passar a cadeia de callback; a descoberta precisa cruzar os quatro pacotes em uma passada; e a sessão principal precisa ficar livre para a refatoração. Esse é exatamente o trabalho do Explore. A opção A despeja a leitura completa na sessão principal. A C aponta para um plano de mudança quando a necessidade é descoberta completa mantida fora do contexto principal. A D divide os pacotes entre sessões e perde o mapa de callbacks entre pacotes.',
    },
    workedExample: {
      en: 'Before: Claude Code reads OrderService, PaymentHandler and ShippingClient, then summarises happy-path calls. The async callback that hops Package A → B → C → D never appears, and the main session is already full of those three reads.\nAfter: an Explore subagent traces the callback chain across all four packages, returns a structured map of classes and edges, and the main session keeps that summary only — leaving room to plan and execute the refactor.',
      pt: 'Antes: o Claude Code lê OrderService, PaymentHandler e ShippingClient, depois resume as chamadas do happy path. O callback assíncrono que salta Pacote A → B → C → D nunca aparece, e a sessão principal já está cheia dessas três leituras.\nDepois: um subagente Explore rastreia a cadeia de callback pelos quatro pacotes, devolve um mapa estruturado de classes e arestas, e a sessão principal guarda só esse resumo — sobrando espaço para planejar e executar a refatoração.',
    },
    keyTakeaway: {
      en: 'Exam pattern: verbose cross-file discovery that must not pollute the main session → Explore subagent; not a bigger main-session file list, not plan mode for discovery isolation, and not split sessions that break one-pass cross-package tracing.',
      pt: 'Padrão do exame: descoberta verbosa entre arquivos que não pode poluir a sessão principal → subagente Explore; não uma lista maior de arquivos na sessão principal, não plan mode para isolar descoberta, e não sessões divididas que quebram o rastreamento entre pacotes em uma passada.',
    },
    domainHint: {
      en: 'D3 · 3.4 Plan mode vs direct execution',
      pt: 'D3 · 3.4 Plan mode versus execução direta',
    },
  },
  {
    id: 57,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: "The refactoring team's Java naming convention must be applied on every run. A senior developer's user-level CLAUDE.md (~/.claude/CLAUDE.md) contradicts it, and reviewers have already caught Claude following the developer's personal preference over the team rule.\n\nWhere should the team move the rule so it is guaranteed to be honoured?",
      pt: 'A convenção de nomenclatura Java do time de refatoração precisa ser aplicada em toda execução. O CLAUDE.md em nível de usuário de um desenvolvedor sênior (~/.claude/CLAUDE.md) a contradiz, e os revisores já pegaram o Claude seguindo a preferência pessoal do desenvolvedor em vez da regra do time.\n\nPara onde o time deve mover a regra para que ela tenha garantia de ser honrada?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Keep the rule in CLAUDE.md but move it into a CLAUDE.local.md so it appends last and overrides the personal preference',
          pt: 'Manter a regra no CLAUDE.md, mas movê-la para um CLAUDE.local.md para que seja anexada por último e sobrescreva a preferência pessoal',
        },
        why: {
          en: "Incorrect. Load order does put CLAUDE.local.md after CLAUDE.md within a directory, but the docs call this 'load order,' not precedence — conflicts may still be picked arbitrarily. CLAUDE.local.md is also gitignored, so a team rule belongs there even less than in the shared CLAUDE.md.",
          pt: "Incorreta. A ordem de carga coloca CLAUDE.local.md depois do CLAUDE.md dentro de um diretório, mas a documentação chama isso de 'load order,' não de precedência — conflitos ainda podem ser escolhidos de forma arbitrária. O CLAUDE.local.md também é gitignored, então uma regra de time cabe ali ainda menos do que no CLAUDE.md compartilhado.",
        },
        howToMakeCorrect: {
          en: 'Would be correct only if load order were hard override precedence and local files were shared via version control for the whole team.',
          pt: 'Ficaria correta apenas se a ordem de carga fosse precedência dura de override e os arquivos local fossem compartilhados via version control para o time inteiro.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Into a PreToolUse hook, an enforcement-grade location that the Claude Code client applies regardless of what the model decides',
          pt: 'Para um hook PreToolUse, um local de enforcement que o cliente Claude Code aplica independentemente do que o modelo decidir',
        },
        why: {
          en: 'Correct. CLAUDE.md files are concatenated into context rather than overriding each other, so contradictory rules may be picked arbitrarily, with no guarantee of strict compliance. A settings rule can only allow, ask about, or deny a tool — it cannot check a naming convention. A naming convention is a check on what gets written, so it belongs in a PreToolUse hook that runs as a shell command at a fixed lifecycle event and applies regardless of what Claude decides.',
          pt: 'Correta. Os arquivos CLAUDE.md são concatenados no contexto em vez de se sobrescreverem, então regras contraditórias podem ser escolhidas de forma arbitrária, sem garantia de conformidade estrita. Uma settings rule só pode permitir, perguntar ou negar uma tool — não consegue checar uma convenção de nomenclatura. Uma convenção de nomenclatura é uma checagem do que será escrito, então cabe em um hook PreToolUse que roda como comando de shell em um evento fixo do ciclo de vida e se aplica independentemente do que o Claude decidir.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Leave the rule in the repository-root CLAUDE.md — the more specific scope wins on conflicts, so it will override the user-level file',
          pt: 'Deixar a regra no CLAUDE.md da raiz do repositório — o escopo mais específico vence nos conflitos, então ela vai sobrescrever o arquivo em nível de usuário',
        },
        why: {
          en: 'Incorrect. "More specific scope wins" is a popular paraphrase the official docs do not assert. Files are concatenated into context rather than overriding each other, and conflicts may be picked arbitrarily. Treating CLAUDE.md scope as a precedence chain is exactly the assumption that has already failed the team in the scenario.',
          pt: 'Incorreta. "O escopo mais específico vence" é uma paráfrase popular que a documentação oficial não afirma. Os arquivos são concatenados no contexto em vez de se sobrescreverem, e conflitos podem ser escolhidos de forma arbitrária. Tratar o escopo do CLAUDE.md como uma cadeia de precedência é exatamente a hipótese que já falhou para o time no cenário.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if Anthropic documented hard scope precedence where project rules always override user-level rules, which the reviewers’ findings already contradict.',
          pt: 'Ficaria correta apenas se a Anthropic documentasse precedência dura de escopo em que regras de projeto sempre sobrescrevem as de usuário, o que os achados dos revisores já contradizem.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Promote the rule into the user-level CLAUDE.md of every team member so it loads first and sets the baseline',
          pt: 'Promover a regra para o CLAUDE.md em nível de usuário de cada membro do time, para que carregue primeiro e defina a baseline',
        },
        why: {
          en: 'Incorrect. User-level CLAUDE.md is not version-controlled or shared via git, and the docs treat it as the broadest scope, not the highest priority. Asking every teammate to maintain a personal copy of a team rule is fragile and still gives no enforcement guarantee — contradictory rules can still resolve arbitrarily.',
          pt: 'Incorreta. O CLAUDE.md em nível de usuário não é versionado nem compartilhado via git, e a documentação o trata como o escopo mais amplo, não como a prioridade mais alta. Pedir que cada colega mantenha uma cópia pessoal de uma regra de time é frágil e ainda não dá garantia de enforcement — regras contraditórias ainda podem se resolver de forma arbitrária.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if user-level files were the documented highest-precedence, shared team store — which they are not.',
          pt: 'Ficaria correta apenas se os arquivos em nível de usuário fossem o repositório compartilhado de maior precedência documentado — o que eles não são.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 3.1 of the exam guide covers the CLAUDE.md hierarchy and diagnosing inconsistent behaviour when user-level and project-level instructions conflict. For a rule that must be honoured on every run, CLAUDE.md is the wrong layer: files are concatenated, conflicts may resolve arbitrarily, and reviewers have already seen Claude follow the personal preference. A settings permission rule can only allow, ask, or deny a tool — it cannot validate a naming convention on the content about to be written. That check belongs in a PreToolUse hook (Task 1.5), which runs at a fixed lifecycle event regardless of what the model decides. Option A misreads load order as precedence and parks a team rule in a gitignored local file. Option C relies on “more specific scope wins.” Option D pushes a team standard into personal, unshared user files.',
      pt: 'A Task 3.1 do guia de estudo cobre a hierarquia do CLAUDE.md e o diagnóstico de comportamento inconsistente quando instruções de usuário e de projeto conflitam. Para uma regra que precisa ser honrada em toda execução, o CLAUDE.md é a camada errada: os arquivos são concatenados, conflitos podem se resolver de forma arbitrária, e os revisores já viram o Claude seguir a preferência pessoal. Uma settings rule de permissão só pode permitir, perguntar ou negar uma tool — não valida uma convenção de nomenclatura no conteúdo prestes a ser escrito. Essa checagem cabe em um hook PreToolUse (Task 1.5), que roda em um evento fixo do ciclo de vida independentemente do que o modelo decidir. A opção A lê ordem de carga como precedência e guarda uma regra de time em um arquivo local gitignored. A C depende de “o escopo mais específico vence.” A D empurra um padrão de time para arquivos pessoais e não compartilhados.',
    },
    workedExample: {
      en: 'Before: project CLAUDE.md says use Service suffix for Java services; the senior’s ~/.claude/CLAUDE.md prefers shorter names. Claude writes AuthHandler.java, reviewers catch it, and moving the rule between CLAUDE.md files does not stop the next arbitrary pick.\nAfter: a PreToolUse hook on Write/Edit runs a naming check on the target path and content. Non-compliant names are blocked before the write lands, so the convention holds regardless of which CLAUDE.md line Claude preferred.',
      pt: 'Antes: o CLAUDE.md do projeto pede sufixo Service em serviços Java; o ~/.claude/CLAUDE.md do sênior prefere nomes mais curtos. O Claude escreve AuthHandler.java, os revisores pegam, e mover a regra entre arquivos CLAUDE.md não impede a próxima escolha arbitrária.\nDepois: um hook PreToolUse em Write/Edit roda uma checagem de nomenclatura no caminho e no conteúdo. Nomes não conformes são bloqueados antes de a escrita cair em disco, então a convenção vale independentemente de qual linha do CLAUDE.md o Claude preferiu.',
    },
    keyTakeaway: {
      en: 'Exam pattern: CLAUDE.md conflict + rule that must always be honoured on writes → PreToolUse hook for content checks; not CLAUDE.local.md load order, not “more specific scope wins,” and not copying the rule into every user-level file. (Contrast: format-after-write → PostToolUse.)',
      pt: 'Padrão do exame: conflito de CLAUDE.md + regra que precisa sempre ser honrada nas escritas → hook PreToolUse para checagens de conteúdo; não ordem de carga de CLAUDE.local.md, não “o escopo mais específico vence,” e não copiar a regra para todo arquivo em nível de usuário. (Contraste: formatar depois da escrita → PostToolUse.)',
    },
    domainHint: {
      en: 'D3 · 3.1 CLAUDE.md hierarchy (enforcement: D1 · 1.5 hooks)',
      pt: 'D3 · 3.1 Hierarquia do CLAUDE.md (enforcement: D1 · 1.5 hooks)',
    },
  },
  {
    id: 58,
    scenario: {
      en: 'Large-Scale Codebase Refactoring with Multi-Agent Claude Code',
      pt: 'Refatoração de Codebase em Grande Escala com Claude Code Multiagente',
    },
    stem: {
      en: 'A team lead is about to start two Claude Code instances on the same repository. Instance A will extract the payment service (branch: extract/payment). Instance B will extract the inventory service (branch: extract/inventory). Both instances need to modify the shared OrderService.java file. Instance A needs to remove payment logic, and Instance B needs to remove inventory logic. The lead wants both running this afternoon rather than one after the other.\n\nHow should the lead run them so the parallel edits do not collide?',
      pt: 'Um tech lead está prestes a iniciar duas instâncias do Claude Code no mesmo repositório. A instância A vai extrair o serviço de pagamento (branch: extract/payment). A instância B vai extrair o serviço de inventário (branch: extract/inventory). As duas precisam modificar o arquivo compartilhado OrderService.java. A A precisa remover a lógica de pagamento, e a B a lógica de inventário. O lead quer as duas rodando esta tarde, e não uma depois da outra.\n\nComo o lead deve rodá-las para que as edições em paralelo não colidam?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Create a third Claude Code instance dedicated to modifying only shared files, with Instances A and B handling everything else.',
          pt: 'Criar uma terceira instância do Claude Code dedicada a modificar só arquivos compartilhados, com as instâncias A e B tratando todo o resto.',
        },
        why: {
          en: 'Incorrect. A third session adds coordination without isolation; the logic each instance removes belongs to its own branch, and a worktree already gives each one a separate copy.',
          pt: 'Incorreta. Uma terceira sessão adiciona coordenação sem isolamento; a lógica que cada instância remove pertence ao próprio branch, e um worktree já dá a cada uma uma cópia separada.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if shared-file edits had to be serialized through a single owner and A/B were forbidden from touching OrderService.java at all.',
          pt: 'Ficaria correta apenas se as edições de arquivos compartilhados tivessem que ser serializadas por um único dono e A/B fossem proibidas de tocar em OrderService.java.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Run both in the main checkout and tell each instance which methods of OrderService.java it owns.',
          pt: 'Rodar as duas no checkout principal e dizer a cada instância quais métodos de OrderService.java ela possui.',
        },
        why: {
          en: 'Incorrect. Two sessions editing the same file in one checkout overwrite each other; the docs fall back to partitioning files between workers only where worktree isolation is unavailable, as with agent teams.',
          pt: 'Incorreta. Duas sessões editando o mesmo arquivo em um único checkout se sobrescrevem; a documentação só cai na partição de arquivos entre workers quando o isolamento por worktree não está disponível, como em agent teams.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if worktrees were unavailable and the only remaining option were soft ownership of methods inside one shared working tree.',
          pt: 'Ficaria correta apenas se worktrees não estivessem disponíveis e a única opção restante fosse propriedade soft de métodos dentro de uma working tree compartilhada.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Use file locking via git to prevent both instances from modifying OrderService.java simultaneously, so the second edit waits for the first.',
          pt: 'Usar file locking via git para impedir que as duas instâncias modifiquem OrderService.java ao mesmo tempo, de modo que a segunda edição espere a primeira.',
        },
        why: {
          en: 'Incorrect. Git has no per-file write lock for working copies; the documented isolation for parallel sessions is a separate worktree each.',
          pt: 'Incorreta. O Git não tem write lock por arquivo para working copies; o isolamento documentado para sessões paralelas é um worktree separado para cada uma.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if git provided a working-copy per-file lock that serialized parallel Claude Code edits, which it does not.',
          pt: 'Ficaria correta apenas se o git fornecesse um lock por arquivo na working copy que serializasse edições paralelas do Claude Code, o que ele não faz.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Give each instance its own git worktree, a separate checkout of the repository.',
          pt: 'Dar a cada instância o seu próprio git worktree, um checkout separado do repositório.',
        },
        why: {
          en: 'Correct. That is the documented answer to tasks that touch the same files: a worktree is a separate checkout, so each instance edits its own copy of OrderService.java and the two branches reconcile at merge.',
          pt: 'Correta. Essa é a resposta documentada para tarefas que tocam os mesmos arquivos: um worktree é um checkout separado, então cada instância edita a própria cópia de OrderService.java e os dois branches se reconciliam no merge.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 3.6 of the exam guide covers integrating Claude Code into workflows where parallel work must not collide. Instance A and Instance B both edit OrderService.java this afternoon on different branches. Soft method ownership in one checkout (B) still shares one working tree and one index, so writes overwrite each other. Git has no per-file working-copy lock (C). A third “shared files” instance (A) adds coordination without giving A and B isolated copies. git worktree gives each instance a separate checkout of the repository on its branch; each edits its own OrderService.java, and the branches reconcile at merge.',
      pt: 'A Task 3.6 do guia de estudo cobre a integração do Claude Code em fluxos em que o trabalho paralelo não pode colidir. As instâncias A e B ambas editam OrderService.java esta tarde em branches diferentes. Propriedade soft de métodos em um único checkout (B) ainda compartilha uma working tree e um index, então as escritas se sobrescrevem. O Git não tem write lock por arquivo na working copy (C). Uma terceira instância só de “arquivos compartilhados” (A) adiciona coordenação sem dar a A e B cópias isoladas. O git worktree dá a cada instância um checkout separado do repositório no seu branch; cada uma edita o próprio OrderService.java, e os branches se reconciliam no merge.',
    },
    workedExample: {
      en: 'Before: both Claude Code processes run in the same clone. A deletes payment methods from OrderService.java while B deletes inventory methods; the second write overwrites the first, and one branch loses half the intended change.\nAfter: git worktree add ../payment-extract -b extract/payment and git worktree add ../inventory-extract -b extract/inventory. Each instance works only in its worktree. At merge, git reconciles the two OrderService.java edits, or a conflict is resolved once with both removals kept.',
      pt: 'Antes: os dois processos do Claude Code rodam no mesmo clone. A apaga métodos de pagamento de OrderService.java enquanto B apaga métodos de inventário; a segunda escrita sobrescreve a primeira, e um branch perde metade da mudança pretendida.\nDepois: git worktree add ../payment-extract -b extract/payment e git worktree add ../inventory-extract -b extract/inventory. Cada instância trabalha só no seu worktree. No merge, o git reconcilia as duas edições de OrderService.java, ou um conflito é resolvido uma vez com as duas remoções mantidas.',
    },
    keyTakeaway: {
      en: 'Exam pattern: parallel Claude Code instances editing the same file → one git worktree (separate checkout) per instance; not soft method ownership in one checkout, not a fake git file lock, and not a third coordinator session for shared files.',
      pt: 'Padrão do exame: instâncias Claude Code em paralelo editando o mesmo arquivo → um git worktree (checkout separado) por instância; não propriedade soft de métodos em um checkout, não um file lock fictício do git, e não uma terceira sessão coordenadora para arquivos compartilhados.',
    },
    domainHint: {
      en: 'D3 · 3.6 CI/CD integration',
      pt: 'D3 · 3.6 Integração CI/CD',
    },
  },
  {
    id: 59,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: 'Airport policy says that passengers are told of a gate change only after the airfield system has confirmed the reassignment. This is because a message about a gate that then fails to change strands people at the wrong pier. The team enforced this with a PreToolUse hook on reassign_gate that checks whether notify_passengers has already run. That hook blocked every reassignment and changed nothing about the order of the two calls. The rule must hold without exception and notifications must still be sent within a minute of a confirmed change.\n\nWhere should the team enforce the rule?',
      pt: 'A política do aeroporto diz que os passageiros só são avisados de uma mudança de gate depois que o sistema do pátio confirmou a reatribuição. Isso porque uma mensagem sobre um gate que depois falha em mudar deixa as pessoas no píer errado. O time aplicou isso com um hook PreToolUse em reassign_gate que checa se notify_passengers já rodou. Esse hook bloqueou toda reatribuição e não mudou nada na ordem das duas chamadas. A regra precisa valer sem exceção e as notificações ainda precisam ser enviadas em até um minuto após a mudança confirmada.\n\nOnde o time deve aplicar a regra?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'A PostToolUse hook on notify_passengers that cancels the message if no reassignment has been confirmed yet',
          pt: 'Um hook PostToolUse em notify_passengers que cancela a mensagem se nenhuma reatribuição tiver sido confirmada ainda',
        },
        why: {
          en: 'Incorrect. PostToolUse runs after the tool has executed, so the message has already gone out by the time the hook sees it. Cancelling after the fact does not stop passengers walking to the wrong pier.',
          pt: 'Incorreta. O PostToolUse roda depois que a tool já executou, então a mensagem já saiu quando o hook a vê. Cancelar depois do fato não impede os passageiros de irem ao píer errado.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if notify_passengers could be fully rolled back before any passenger saw the message, which the scenario’s stranded-passenger cost rules out.',
          pt: 'Ficaria correta apenas se notify_passengers pudesse ser totalmente revertida antes de qualquer passageiro ver a mensagem, o que o custo de passageiros no píer errado do cenário descarta.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'A system prompt instruction that the agent must call reassign_gate first and notify_passengers second in every gate change',
          pt: 'Uma instrução no system prompt de que o agente deve chamar reassign_gate primeiro e notify_passengers em segundo em toda mudança de gate',
        },
        why: {
          en: "Incorrect. Ordering by instruction is probabilistic. The policy has a stranded-passenger cost per miss and must hold without exception, which is the guide's case for a hook.",
          pt: 'Incorreta. Ordenar por instrução é probabilístico. A política tem um custo de passageiro no píer errado por falha e precisa valer sem exceção, que é o caso do guia para um hook.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the team accepted a non-zero miss rate and soft ordering guidance were enough.',
          pt: 'Ficaria correta apenas se o time aceitasse uma taxa de falha diferente de zero e orientação soft de ordenação bastasse.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'A PreToolUse hook on reassign_gate that blocks it until a notify_passengers call is queued, so both actions happen together',
          pt: 'Um hook PreToolUse em reassign_gate que o bloqueia até que uma chamada notify_passengers esteja enfileirada, para que as duas ações aconteçam juntas',
        },
        why: {
          en: 'Incorrect. Queuing the notification before the reassignment is confirmed is the failure the policy exists to prevent. The hook is still on the wrong tool.',
          pt: 'Incorreta. Enfileirar a notificação antes de a reatribuição ser confirmada é a falha que a política existe para prevenir. O hook ainda está na tool errada.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if policy required notifying before confirmation, which is the opposite of the stranded-passenger rule.',
          pt: 'Ficaria correta apenas se a política exigisse notificar antes da confirmação, o que é o oposto da regra do passageiro no píer errado.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'A PreToolUse hook on notify_passengers that blocks it until a confirmed reassign_gate result exists for that same flight',
          pt: 'Um hook PreToolUse em notify_passengers que o bloqueia até existir um resultado confirmado de reassign_gate para o mesmo voo',
        },
        why: {
          en: 'Correct. The rule constrains the notification, so the gate belongs on the notification tool. Blocking notify_passengers until the reassignment is confirmed enforces the order and leaves gate changes free to proceed.',
          pt: 'Correta. A regra restringe a notificação, então o gate cabe na tool de notificação. Bloquear notify_passengers até a reatribuição ser confirmada aplica a ordem e deixa as mudanças de gate livres para seguir.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 1.5 of the exam guide covers hooks that intercept outgoing tool calls to enforce compliance rules, and Task 1.4 adds programmatic prerequisites that block downstream tools until prior steps complete. Hooks enforce a rule at the point where the constrained action is about to happen. Here the order rule constrains the notification, not the reassignment, so PreToolUse belongs on notify_passengers with a confirmed reassign_gate result as its prerequisite. The team’s original PreToolUse on reassign_gate (and option C) put the gate on the wrong tool and blocked every reassignment. PostToolUse on notify_passengers (A) is too late: the message already went out. A system prompt (B) is probabilistic when the policy must hold without exception.',
      pt: 'A Task 1.5 do guia de estudo cobre hooks que interceptam chamadas de tool de saída para aplicar regras de conformidade, e a Task 1.4 adiciona pré-requisitos programáticos que bloqueiam tools a jusante até que os passos prévios terminem. Hooks aplicam a regra no ponto em que a ação restringida está prestes a acontecer. Aqui a regra de ordem restringe a notificação, não a reatribuição, então o PreToolUse cabe em notify_passengers, com um resultado confirmado de reassign_gate como pré-requisito. O PreToolUse original em reassign_gate (e a opção C) colocou o gate na tool errada e bloqueou toda reatribuição. PostToolUse em notify_passengers (A) é tarde demais: a mensagem já saiu. Um system prompt (B) é probabilístico quando a política precisa valer sem exceção.',
    },
    workedExample: {
      en: 'Before: PreToolUse on reassign_gate demands that notify_passengers already ran. Every gate change is blocked, passengers never get a timely update, and the order of the two calls is unchanged.\nAfter: PreToolUse on notify_passengers requires a confirmed reassign_gate result for that flight_id. reassign_gate runs freely; notify_passengers is blocked until confirmation exists, then fires within the one-minute window.',
      pt: 'Antes: PreToolUse em reassign_gate exige que notify_passengers já tenha rodado. Toda mudança de gate é bloqueada, os passageiros nunca recebem atualização a tempo, e a ordem das duas chamadas não muda.\nDepois: PreToolUse em notify_passengers exige um resultado confirmado de reassign_gate para aquele flight_id. reassign_gate roda livremente; notify_passengers fica bloqueado até existir confirmação e então dispara dentro da janela de um minuto.',
    },
    keyTakeaway: {
      en: 'Exam pattern: order rule that constrains action B until action A is confirmed → PreToolUse on B with A’s confirmed result as prerequisite; put the gate on the constrained tool, not on the prerequisite tool, and not in a prompt or PostToolUse after the message already sent.',
      pt: 'Padrão do exame: regra de ordem que restringe a ação B até a ação A ser confirmada → PreToolUse em B com o resultado confirmado de A como pré-requisito; coloque o gate na tool restringida, não na tool pré-requisito, e não em prompt nem em PostToolUse depois que a mensagem já saiu.',
    },
    domainHint: {
      en: 'D1 · 1.5 Agent SDK hooks',
      pt: 'D1 · 1.5 Hooks do Agent SDK',
    },
  },
  {
    id: 60,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "When the agent cannot resolve an incident, it pages the duty manager. The pager delivers 300 characters. The manager has no access to the agent's session or its tool outputs. The airport expects a manager decision within two minutes of the page. The current page reads 'Ops agent needs a decision, please call ops.'\n\nWhich three things must the page carry?",
      pt: "Quando o agente não consegue resolver um incidente, ele pagina o duty manager. O pager entrega 300 caracteres. O manager não tem acesso à sessão do agente nem às saídas das tools. O aeroporto espera uma decisão do manager em até dois minutos após o page. O page atual diz 'Ops agent needs a decision, please call ops.'\n\nQuais três coisas o page precisa carregar?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'The action the agent recommends, so the manager can approve or override it in one reply',
          pt: 'A ação que o agente recomenda, para o manager poder aprovar ou sobrescrever em uma única resposta',
        },
        why: {
          en: "Correct. A recommended action turns the page into a decision the manager can make in one message. It is the last element of the guide's structured handoff.",
          pt: 'Correta. Uma ação recomendada transforma o page em uma decisão que o manager pode tomar em uma mensagem. É o último elemento do handoff estruturado do guia.',
        },
      },
      {
        key: 'B',
        text: {
          en: "The agent's own confidence that the incident can wait, so the manager can triage this page against the others",
          pt: 'A própria confiança do agente de que o incidente pode esperar, para o manager poder fazer triage deste page contra os outros',
        },
        why: {
          en: 'Incorrect. Self-reported confidence is an unreliable proxy for how serious a case is. It also spends characters on a number the manager cannot act on.',
          pt: 'Incorreta. Confiança autorreportada é um proxy pouco confiável de quão grave é o caso. Também gasta caracteres em um número com o qual o manager não consegue agir.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if calibrated severity from a validated source were available and the page budget prioritized triage scores over case facts.',
          pt: 'Ficaria correta apenas se houvesse severidade calibrada de uma fonte validada e o orçamento do page priorizasse scores de triage sobre os fatos do caso.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'A link to the full session transcript so the manager can read the tool outputs before deciding',
          pt: 'Um link para a transcript completa da sessão, para o manager ler as saídas das tools antes de decidir',
        },
        why: {
          en: "Incorrect. Two minutes is not enough to read a transcript, and the guide's handoff is a compiled summary precisely because the human lacks the conversation. The link is a fallback, not the payload.",
          pt: 'Incorreta. Dois minutos não bastam para ler uma transcript, e o handoff do guia é um resumo compilado justamente porque o humano não tem a conversa. O link é um fallback, não o payload.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the manager had ample time and required the raw tool outputs rather than a decision-ready summary.',
          pt: 'Ficaria correta apenas se o manager tivesse tempo de sobra e precisasse das saídas brutas das tools em vez de um resumo pronto para decisão.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'The flight and stand concerned and the fault the agent found, so the manager knows which aircraft and what is wrong',
          pt: 'O voo e o stand envolvidos e a falha que o agente encontrou, para o manager saber qual aeronave e o que está errado',
        },
        why: {
          en: 'Correct. A handoff to someone without the transcript starts with identity and root cause. Without the flight and the fault, the manager has to phone ops to learn what the page is about.',
          pt: 'Correta. Um handoff para alguém sem a transcript começa com identidade e causa raiz. Sem o voo e a falha, o manager precisa ligar para ops para saber do que o page trata.',
        },
      },
      {
        key: 'E',
        text: {
          en: 'What the agent has already done and what it is blocked on, so nothing is repeated and the block is clear',
          pt: 'O que o agente já fez e no que está bloqueado, para nada ser repetido e o bloqueio ficar claro',
        },
        why: {
          en: 'Correct. The manager is inheriting a case mid-process. The actions already taken and the reason for the escalation are what stop them redoing work or guessing why they were paged.',
          pt: 'Correta. O manager está herdando um caso no meio do processo. As ações já tomadas e o motivo da escalação são o que impede de refazer trabalho ou adivinhar por que foi paginado.',
        },
      },
    ],
    correct: ['A', 'D', 'E'],
    explanation: {
      en: 'Task 1.4 of the exam guide covers structured handoff protocols for mid-process escalation to humans who lack the conversation transcript, including identifiers, root cause analysis and recommended actions. With a 300-character pager and a two-minute decision window, the page must carry: the flight and stand plus the fault found (identity and root cause), what the agent has already done and what blocks it, and the recommended action so the manager can approve or override in one reply. Self-reported confidence (B) is an unreliable triage proxy and wastes characters. A transcript link (C) is not readable in two minutes and is not the handoff payload.',
      pt: 'A Task 1.4 do guia de estudo cobre protocolos de handoff estruturado para escalação no meio do processo a humanos que não têm a transcript da conversa, incluindo identificadores, análise de causa raiz e ações recomendadas. Com um pager de 300 caracteres e uma janela de decisão de dois minutos, o page precisa carregar: o voo e o stand mais a falha encontrada (identidade e causa raiz), o que o agente já fez e no que está bloqueado, e a ação recomendada para o manager aprovar ou sobrescrever em uma resposta. Confiança autorreportada (B) é um proxy pouco confiável de triage e desperdiça caracteres. Um link de transcript (C) não é legível em dois minutos e não é o payload do handoff.',
    },
    workedExample: {
      en: "Before: the page says 'Ops agent needs a decision, please call ops.' The manager phones ops, spends the two-minute window reconstructing the case, and the aircraft waits.\nAfter: the page reads 'FLT BA412 stand A12 — pushback towbar fault. Tried spare towbar + alt tug; blocked: no certified tug free. Recommend: delay 20m + reassign tug T7. Approve?' The manager replies Approve in one message.",
      pt: "Antes: o page diz 'Ops agent needs a decision, please call ops.' O manager liga para ops, gasta a janela de dois minutos reconstruindo o caso, e a aeronave espera.\nDepois: o page diz 'FLT BA412 stand A12 — pushback towbar fault. Tried spare towbar + alt tug; blocked: no certified tug free. Recommend: delay 20m + reassign tug T7. Approve?' O manager responde Approve em uma mensagem.",
    },
    keyTakeaway: {
      en: 'Exam pattern: short page to a human without the transcript → identifiers + root cause + what was tried/blocked + recommended action; not self-reported confidence or a transcript link.',
      pt: 'Padrão do exame: page curto para um humano sem a transcript → identificadores + causa raiz + o que foi tentado/bloqueado + ação recomendada; não confiança autorreportada nem link de transcript.',
    },
    domainHint: {
      en: 'D1 · 1.4 Workflow enforcement and handoff',
      pt: 'D1 · 1.4 Enforcement de fluxo e handoff',
    },
  },
  {
    id: 61,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "During a turnaround, a ground-crew chief sends the agent one message. The message says that the baggage belt on stand 12 has jammed. It says that the inbound flight due at that stand should go to gate B14 instead. It also says that the passengers already told to wait at 12 need a corrected message. Under the airport's rules, moving the aircraft to another gate is a decision for the duty manager. The chief expects a single reply. The flight's status has already been fetched for this turnaround. The airline expects the agent to settle whatever lies within its authority and to raise anything beyond it on the chief's behalf.\n\nHow should the agent handle the message?",
      pt: 'Durante um turnaround, um chefe de equipe de solo envia ao agente uma mensagem. A mensagem diz que a esteira de bagagem no stand 12 emperrou. Diz que o voo de chegada previsto naquele stand deve ir para o gate B14. Também diz que os passageiros já avisados para esperar no 12 precisam de uma mensagem corrigida. Pelas regras do aeroporto, mover a aeronave para outro gate é decisão do duty manager. O chefe espera uma única resposta. O status do voo já foi buscado para este turnaround. A companhia espera que o agente resolva o que está dentro da sua autoridade e eleve o que estiver além dela em nome do chefe.\n\nComo o agente deve tratar a mensagem?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Take the three requests one after another, replying to the chief after each, and raise the gate move with the manager when its turn arrives',
          pt: 'Tratar as três requisições uma após a outra, respondendo ao chefe depois de cada uma, e elevar a mudança de gate com o manager quando chegar a vez dela',
        },
        why: {
          en: 'Incorrect. Sequential handling gives the chief three replies and leaves the belt and the passengers waiting on the gate decision. The concerns do not depend on each other.',
          pt: 'Incorreta. O tratamento sequencial dá ao chefe três respostas e deixa a esteira e os passageiros esperando a decisão do gate. As preocupações não dependem umas das outras.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if each concern depended on the previous one’s outcome and the chief expected three separate replies.',
          pt: 'Ficaria correta apenas se cada preocupação dependesse do resultado da anterior e o chefe esperasse três respostas separadas.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Resolve the belt fault and the corrected message now, and tell the chief to take the gate request to the duty manager themselves',
          pt: 'Resolver agora a falha da esteira e a mensagem corrigida, e dizer ao chefe para levar o pedido de gate ao duty manager sozinho',
        },
        why: {
          en: "Incorrect. Pushing the gate request back to the chief drops the concern the agent could have escalated with everything it knows. Raising what lies beyond its authority on the chief's behalf is the agent's job.",
          pt: 'Incorreta. Empurrar o pedido de gate de volta ao chefe abandona a preocupação que o agente poderia ter escalado com tudo o que sabe. Elevar o que está além da sua autoridade em nome do chefe é o trabalho do agente.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if policy forbade the agent from paging the manager and required the chief to escalate personally.',
          pt: 'Ficaria correta apenas se a política proibisse o agente de paginar o manager e exigisse que o chefe escalasse pessoalmente.',
        },
      },
      {
        key: 'C',
        text: {
          en: "Page the duty manager with the whole message and the flight's status, since one of its three requests needs a decision only the manager can make",
          pt: 'Paginar o duty manager com a mensagem inteira e o status do voo, já que um dos três pedidos precisa de uma decisão que só o manager pode tomar',
        },
        why: {
          en: "Incorrect. Handing the whole message up makes the manager do the belt fault and the passenger message too. The scenario expects the agent to settle what lies within its own authority. Only the gate move needs the manager's authority.",
          pt: 'Incorreta. Entregar a mensagem inteira faz o manager tratar também a falha da esteira e a mensagem aos passageiros. O cenário espera que o agente resolva o que está na própria autoridade. Só a mudança de gate precisa da autoridade do manager.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if all three requests required manager authority, so nothing could be settled by the agent.',
          pt: 'Ficaria correta apenas se os três pedidos exigissem autoridade do manager, de modo que nada pudesse ser resolvido pelo agente.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Split it into three items, resolve the belt fault and the message over the shared status, page the manager with a handoff for the gate move, and reply once',
          pt: 'Dividir em três itens, resolver a falha da esteira e a mensagem sobre o status compartilhado, paginar o manager com um handoff da mudança de gate, e responder uma vez',
        },
        why: {
          en: "Correct. The two concerns inside the agent's authority are investigated in parallel over the status it already holds and closed in one reply. The one outside it goes to the manager as a structured handoff instead of stalling the rest.",
          pt: 'Correta. As duas preocupações dentro da autoridade do agente são investigadas em paralelo sobre o status que ele já tem e fechadas em uma única resposta. A que está fora vai ao manager como handoff estruturado, em vez de travar o resto.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 1.4 of the exam guide covers decomposing multi-concern requests into distinct items, investigating each in parallel using shared context, then synthesizing a unified resolution, and compiling a structured handoff when escalating what lies beyond the agent’s authority. The chief’s one message has three concerns: belt jam and corrected passenger message (within authority) plus a gate move (duty manager only). Option D splits them, resolves the first two in parallel over the already-fetched flight status, pages the manager with a handoff for the gate move, and replies once. Option A serializes independent concerns into three replies. Option B dumps the escalation back on the chief. Option C hands the whole message up and makes the manager do in-scope work too.',
      pt: 'A Task 1.4 do guia de estudo cobre decompor requisições com múltiplas preocupações em itens distintos, investigar cada uma em paralelo usando contexto compartilhado, depois sintetizar uma resolução unificada, e compilar um handoff estruturado ao escalar o que está além da autoridade do agente. A mensagem única do chefe tem três preocupações: esteira emperrada e mensagem corrigida aos passageiros (dentro da autoridade) mais mudança de gate (só o duty manager). A opção D as divide, resolve as duas primeiras em paralelo sobre o status do voo já buscado, pagina o manager com um handoff da mudança de gate e responde uma vez. A A serializa preocupações independentes em três respostas. A B devolve a escalação ao chefe. A C sobe a mensagem inteira e faz o manager fazer também o trabalho que está no escopo do agente.',
    },
    workedExample: {
      en: 'Before: the agent either pages the manager with the whole message or answers the belt first and makes the chief wait three turns. Passengers stay at stand 12 with the wrong instruction while the gate decision is pending.\nAfter: the agent opens three items. In parallel it logs the belt fault and queues the corrected wait message using the turnaround status it already holds. It pages the duty manager with flight, stand, fault and recommended gate B14. One reply to the chief reports belt + passenger message done and gate move escalated.',
      pt: 'Antes: o agente ou pagina o manager com a mensagem inteira ou responde a esteira primeiro e faz o chefe esperar três turnos. Os passageiros ficam no stand 12 com a instrução errada enquanto a decisão do gate está pendente.\nDepois: o agente abre três itens. Em paralelo registra a falha da esteira e enfileira a mensagem corrigida de espera usando o status do turnaround que já tem. Pagina o duty manager com voo, stand, falha e gate B14 recomendado. Uma resposta ao chefe reporta esteira + mensagem aos passageiros feitas e mudança de gate escalada.',
    },
    keyTakeaway: {
      en: 'Exam pattern: one multi-concern message → split into items; settle in-scope concerns in parallel over shared context; escalate out-of-scope with a structured handoff; reply once — do not serialize, dump escalation on the user, or hand the whole message up.',
      pt: 'Padrão do exame: uma mensagem com múltiplas preocupações → divida em itens; resolva as do escopo em paralelo sobre contexto compartilhado; escale as fora do escopo com handoff estruturado; responda uma vez — não serialize, não devolva a escalação ao usuário nem suba a mensagem inteira.',
    },
    domainHint: {
      en: 'D1 · 1.4 Workflow enforcement and handoff',
      pt: 'D1 · 1.4 Enforcement de fluxo e handoff',
    },
  },
  {
    id: 62,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: 'Airport safety rules say no gate may be reassigned while the aircraft is on pushback. The agent already calls get_flight_status early in every incident. A system prompt rule tells it to confirm the aircraft is still at the stand before it calls reassign_gate. In a review of forty incidents, the agent reassigned twice after the aircraft had begun to move. It based those reassignments on a status it had fetched eleven minutes earlier. The airfield MCP server is supplied by a vendor and cannot be changed, and the rule must hold every time.\n\nWhat should the team build?',
      pt: 'As regras de segurança do aeroporto dizem que nenhum gate pode ser reatribuído enquanto a aeronave está em pushback. O agente já chama get_flight_status cedo em todo incidente. Uma regra no system prompt diz para confirmar que a aeronave ainda está no stand antes de chamar reassign_gate. Em uma revisão de quarenta incidentes, o agente reatribuiu duas vezes depois que a aeronave já tinha começado a se mover. Ele baseou essas reatribuições em um status buscado onze minutos antes. O servidor MCP do pátio é de um fornecedor e não pode ser alterado, e a regra precisa valer toda vez.\n\nO que o time deve construir?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'A programmatic gate on reassign_gate that requires some get_flight_status call earlier in the same incident',
          pt: 'Um gate programático em reassign_gate que exige alguma chamada get_flight_status mais cedo no mesmo incidente',
        },
        why: {
          en: 'Incorrect. This is the gate the two failures already satisfied. A status fetched eleven minutes ago passes it, so the aircraft can still be moving when the reassignment goes through.',
          pt: 'Incorreta. Este é o gate que as duas falhas já satisfizeram. Um status buscado onze minutos atrás passa nele, então a aeronave ainda pode estar se movendo quando a reatribuição segue.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if any prior status in the incident were guaranteed still valid at reassignment time, which the eleven-minute stale cases contradict.',
          pt: 'Ficaria correta apenas se qualquer status prévio no incidente tivesse garantia de ainda ser válido na hora da reatribuição, o que os casos obsoletos de onze minutos contradizem.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'A stronger system prompt rule telling the agent to fetch a fresh status immediately before every reassignment',
          pt: 'Uma regra mais forte no system prompt dizendo ao agente para buscar um status fresco imediatamente antes de toda reatribuição',
        },
        why: {
          en: 'Incorrect. Prompt guidance has a non-zero failure rate, and the existing rule has already failed twice. When the rule must hold every time, enforcement has to be programmatic.',
          pt: 'Incorreta. Orientação por prompt tem taxa de falha diferente de zero, e a regra existente já falhou duas vezes. Quando a regra precisa valer toda vez, o enforcement tem que ser programático.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the team accepted a non-zero miss rate and soft prompt reinforcement were enough.',
          pt: 'Ficaria correta apenas se o time aceitasse uma taxa de falha diferente de zero e reforço soft por prompt bastasse.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'A programmatic gate on reassign_gate that requires a get_flight_status result under sixty seconds old showing the aircraft at the stand',
          pt: 'Um gate programático em reassign_gate que exige um resultado de get_flight_status com menos de sessenta segundos, mostrando a aeronave no stand',
        },
        why: {
          en: 'Correct. A prerequisite gate blocks the downstream call until the prerequisite has genuinely been met. Here the prerequisite is a fresh status, so the gate checks the age of the result as well as its content.',
          pt: 'Correta. Um gate de pré-requisito bloqueia a chamada a jusante até que o pré-requisito tenha sido genuinamente atendido. Aqui o pré-requisito é um status fresco, então o gate checa a idade do resultado e também o conteúdo.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'A change to reassign_gate so the airfield server re-checks the aircraft is still at the stand before accepting',
          pt: 'Uma mudança em reassign_gate para que o servidor do pátio recheque se a aeronave ainda está no stand antes de aceitar',
        },
        why: {
          en: "Incorrect. This would be sound engineering if the tool were the team's own. The airfield server is a vendor product that cannot be changed, so the check has to live on the agent side.",
          pt: 'Incorreta. Isso seria engenharia sólida se a tool fosse do próprio time. O servidor do pátio é um produto de fornecedor e não pode ser alterado, então a checagem tem que ficar no lado do agente.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the team owned reassign_gate and could change the vendor airfield server.',
          pt: 'Ficaria correta apenas se o time fosse dono de reassign_gate e pudesse alterar o servidor do pátio do fornecedor.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'Task 1.4 of the exam guide covers programmatic prerequisites that block downstream tool calls until prerequisite steps have completed, and contrasts that with prompt-based guidance that has a non-zero failure rate when deterministic compliance is required. The safety rule needs a fresh “at stand” status at reassignment time. Option A only requires some earlier get_flight_status — the failure mode the review already saw with an eleven-minute-old result. Option B strengthens the prompt that already failed twice. Option D would push the check into the vendor MCP tool the team cannot change. Option C puts a programmatic gate on reassign_gate that requires a get_flight_status result under sixty seconds old showing the aircraft at the stand — age and content both checked on the agent side.',
      pt: 'A Task 1.4 do guia de estudo cobre pré-requisitos programáticos que bloqueiam chamadas de tool a jusante até que os passos prévios tenham sido concluídos, e contrapõe isso à orientação por prompt, que tem taxa de falha diferente de zero quando a conformidade precisa ser determinística. A regra de segurança precisa de um status fresco “no stand” na hora da reatribuição. A opção A só exige algum get_flight_status anterior — o modo de falha que a revisão já viu com um resultado de onze minutos. A B reforça o prompt que já falhou duas vezes. A D empurraria a checagem para a tool MCP do fornecedor, que o time não pode alterar. A C coloca um gate programático em reassign_gate que exige um get_flight_status com menos de sessenta segundos mostrando a aeronave no stand — idade e conteúdo checados no lado do agente.',
    },
    workedExample: {
      en: 'Before: get_flight_status at T+0 shows at_stand. Eleven minutes later the agent calls reassign_gate on that stale result while the aircraft is on pushback. The prompt said to re-check; twice it did not.\nAfter: PreToolUse on reassign_gate rejects the call unless the latest get_flight_status for that flight is < 60s old and status == at_stand. If the cache is stale, the agent must fetch again before the gate opens.',
      pt: 'Antes: get_flight_status em T+0 mostra at_stand. Onze minutos depois o agente chama reassign_gate com esse resultado obsoleto enquanto a aeronave está em pushback. O prompt dizia para rechecar; duas vezes ele não fez.\nDepois: PreToolUse em reassign_gate rejeita a chamada a menos que o get_flight_status mais recente daquele voo tenha < 60s e status == at_stand. Se o cache está obsoleto, o agente precisa buscar de novo antes de o gate abrir.',
    },
    keyTakeaway: {
      en: 'Exam pattern: safety rule must hold every time + stale prior prerequisite already caused failures → programmatic gate that checks freshness and content of the prerequisite result; not “any prior call,” not a stronger prompt, and not a change to a vendor tool you cannot modify.',
      pt: 'Padrão do exame: regra de segurança precisa valer toda vez + pré-requisito prévio obsoleto já causou falhas → gate programático que checa frescor e conteúdo do resultado pré-requisito; não “qualquer chamada anterior,” não um prompt mais forte, e não uma mudança em tool de fornecedor que você não pode alterar.',
    },
    domainHint: {
      en: 'D1 · 1.4 Workflow enforcement and handoff',
      pt: 'D1 · 1.4 Enforcement de fluxo e handoff',
    },
  },
  {
    id: 63,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "The operations agent's loop was written for one tool call per turn. When the model asks for get_flight_status and raise_baggage_fault in the same response, the loop runs the first block. It returns that single result and discards the second request. So the model asks for the baggage tool again on its next turn. During a bank of arrivals, that extra round trip pushes gate decisions past the turnaround clock. The safety team will not accept requests being dropped silently.\n\nHow should the loop be corrected?",
      pt: 'O loop do agente de operações foi escrito para uma tool call por turno. Quando o modelo pede get_flight_status e raise_baggage_fault na mesma resposta, o loop roda o primeiro bloco. Ele devolve esse único resultado e descarta o segundo pedido. Então o modelo pede a tool de bagagem de novo no turno seguinte. Durante um banco de chegadas, essa ida e volta a mais empurra as decisões de gate além do relógio do turnaround. O time de segurança não aceita pedidos sendo descartados em silêncio.\n\nComo o loop deve ser corrigido?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Merge get_flight_status and raise_baggage_fault into one incident tool so a turn can request no more than a single call',
          pt: 'Mesclar get_flight_status e raise_baggage_fault em uma única tool de incidente, para que um turno peça no máximo uma chamada',
        },
        why: {
          en: 'Incorrect. This bends the tool design around a loop bug. The two tools do different things, and the model would lose the ability to fetch a status without also raising a fault.',
          pt: 'Incorreta. Isso dobra o design das tools em torno de um bug do loop. As duas tools fazem coisas diferentes, e o modelo perderia a capacidade de buscar um status sem também levantar uma falha.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the two operations were always required together and a single combined tool were the right product design, independent of the loop bug.',
          pt: 'Ficaria correta apenas se as duas operações fossem sempre exigidas juntas e uma tool combinada fosse o design de produto certo, independente do bug do loop.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Run every tool_use block in the response and return all of their results together before the next model call is ever made',
          pt: 'Rodar todo bloco tool_use da resposta e devolver todos os resultados juntos antes de qualquer próxima chamada ao modelo',
        },
        why: {
          en: 'Correct. The loop’s job is to execute whatever the model requested and hand every result back for the next iteration. One response can carry several tool_use blocks, and the API expects a result for each of them in the following message.',
          pt: 'Correta. O trabalho do loop é executar o que o modelo pediu e devolver todo resultado para a próxima iteração. Uma resposta pode carregar vários blocos tool_use, e a API espera um resultado para cada um deles na mensagem seguinte.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Set disable_parallel_tool_use so the model asks for one tool per turn and the loop keeps running exactly one call at a time',
          pt: 'Definir disable_parallel_tool_use para o modelo pedir uma tool por turno e o loop continuar rodando exatamente uma chamada por vez',
        },
        why: {
          en: 'Incorrect. This removes the mismatch by paying for it in round trips. Every incident that needs two lookups now costs two model calls, which is the latency the turnaround clock cannot absorb.',
          pt: 'Incorreta. Isso remove o desalinhamento pagando em idas e voltas. Todo incidente que precisa de duas consultas agora custa duas chamadas ao modelo, que é a latência que o relógio do turnaround não aguenta.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if extra round-trip latency were acceptable and the team preferred forcing serial tool use over fixing the loop.',
          pt: 'Ficaria correta apenas se a latência extra de ida e volta fosse aceitável e o time preferisse forçar tool use serial em vez de corrigir o loop.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Return the first result from the response as now, adding a note that the second block was skipped so the model can ask again',
          pt: 'Devolver o primeiro resultado da resposta como agora, adicionando uma nota de que o segundo bloco foi pulado para o modelo pedir de novo',
        },
        why: {
          en: 'Incorrect. The model already re-asks on its own, so the extra round trip stays. The API also expects one tool_result for every tool_use block, so skipping one is not a valid continuation. The safety team will not accept silent drops.',
          pt: 'Incorreta. O modelo já pede de novo sozinho, então a ida e volta a mais permanece. A API também espera um tool_result para cada bloco tool_use, então pular um não é uma continuação válida. O time de segurança não aceita descartes silenciosos.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the API allowed omitting tool_result blocks and the extra round trip were acceptable to the turnaround clock.',
          pt: 'Ficaria correta apenas se a API permitisse omitir blocos tool_result e a ida e volta a mais fosse aceitável para o relógio do turnaround.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 1.1 of the exam guide covers the agentic loop: when stop_reason is tool_use, execute the requested tools and return results for the next iteration. Spawning parallel work by emitting multiple tool calls in one response is also an in-scope pattern (Task 1.3 for Task tools; the same API shape applies to ordinary tools). The broken loop runs only the first tool_use, drops the rest, and forces an extra model turn. Option B runs every tool_use block and returns all results together before the next model call. Option A redesigns unrelated tools around the bug. Option C forces serial tool use and keeps the latency the bank of arrivals cannot absorb. Option D still drops a request and violates the one tool_result per tool_use contract.',
      pt: 'A Task 1.1 do guia de estudo cobre o loop agentic: quando stop_reason é tool_use, execute as tools pedidas e devolva os resultados para a próxima iteração. Disparar trabalho paralelo emitindo várias tool calls em uma resposta também é padrão no escopo (Task 1.3 para tools Task; o mesmo formato de API vale para tools comuns). O loop quebrado roda só o primeiro tool_use, descarta o resto e força um turno extra do modelo. A opção B roda todo bloco tool_use e devolve todos os resultados juntos antes da próxima chamada ao modelo. A A redesenha tools não relacionadas em torno do bug. A C força tool use serial e mantém a latência que o banco de chegadas não aguenta. A D ainda descarta um pedido e viola o contrato de um tool_result por tool_use.',
    },
    workedExample: {
      en: 'Before: one assistant message contains tool_use for get_flight_status and raise_baggage_fault. The loop executes only get_flight_status, returns that result, and the baggage request vanishes. The model spends another turn asking for raise_baggage_fault while the turnaround clock runs.\nAfter: the loop executes both tool_use blocks, appends both tool_result blocks in the next user message, and only then calls the model again. One round trip covers both lookups.',
      pt: 'Antes: uma mensagem assistant contém tool_use para get_flight_status e raise_baggage_fault. O loop executa só get_flight_status, devolve esse resultado, e o pedido de bagagem some. O modelo gasta outro turno pedindo raise_baggage_fault enquanto o relógio do turnaround corre.\nDepois: o loop executa os dois blocos tool_use, anexa os dois tool_result na próxima mensagem user e só então chama o modelo de novo. Uma ida e volta cobre as duas consultas.',
    },
    keyTakeaway: {
      en: 'Exam pattern: model emits multiple tool_use blocks in one response → loop must run all of them and return every tool_result before the next model call; do not drop silently, force serial tool use for latency-sensitive work, or merge unrelated tools to hide a loop bug.',
      pt: 'Padrão do exame: o modelo emite vários blocos tool_use em uma resposta → o loop deve rodar todos e devolver cada tool_result antes da próxima chamada ao modelo; não descarte em silêncio, não force tool use serial em trabalho sensível a latência nem mescle tools não relacionadas para esconder um bug do loop.',
    },
    domainHint: {
      en: 'D1 · 1.1 Agentic loops',
      pt: 'D1 · 1.1 Loops agentic',
    },
  },
  {
    id: 64,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "The airfield server exposes hold_flight and hold_gate. hold_flight places a ground hold on an aircraft and needs the duty manager's authority. hold_gate keeps a stand allocated past its scheduled release and is routine. Both descriptions are precise, list their inputs and say when to use them, and the team has reviewed them twice. Even so, when ground crew ask the agent to 'hold the gate for a late bag', it has called hold_flight twice in a month. Each call was blocked only because the duty manager rule caught it. The vendor will change tool names and descriptions this quarter but not schemas.\n\nWhat should the team ask for?",
      pt: "O servidor do pátio expõe hold_flight e hold_gate. hold_flight coloca um ground hold em uma aeronave e precisa da autoridade do duty manager. hold_gate mantém um stand alocado além da liberação prevista e é rotineiro. As duas descrições são precisas, listam os inputs e dizem quando usá-las, e o time as revisou duas vezes. Mesmo assim, quando a equipe de solo pede ao agente para 'hold the gate for a late bag', ele chamou hold_flight duas vezes em um mês. Cada chamada só foi bloqueada porque a regra do duty manager pegou. O fornecedor vai mudar nomes e descrições de tools neste trimestre, mas não os schemas.\n\nO que o time deve pedir?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: "Add a system prompt rule naming hold_flight as duty-manager-only, never to be chosen for a crew request about a gate",
          pt: 'Adicionar uma regra no system prompt nomeando hold_flight como só do duty manager, nunca a escolher para um pedido de equipe sobre um gate',
        },
        why: {
          en: "Incorrect. A prompt rule is probabilistic and keyword-sensitive. The phrase 'hold the gate' still strongly matches hold_flight, so the fix is placed outside the tool surface rather than curing the selection defect.",
          pt: "Incorreta. Uma regra de prompt é probabilística e sensível a palavras-chave. A frase 'hold the gate' ainda casa fortemente com hold_flight, então a correção fica fora da superfície das tools em vez de curar o defeito de seleção.",
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the names were already distinct and the remaining failures were rare enough that soft prompt guidance were an accepted control.',
          pt: 'Ficaria correta apenas se os nomes já fossem distintos e as falhas restantes fossem raras o bastante para orientação soft por prompt ser um controle aceito.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Rename hold_flight to request_ground_hold and hold_gate to extend_stand_allocation, so the two names no longer share a verb, and keep the descriptions',
          pt: 'Renomear hold_flight para request_ground_hold e hold_gate para extend_stand_allocation, para que os dois nomes não compartilhem mais um verbo, e manter as descrições',
        },
        why: {
          en: "Correct. The descriptions already differentiate the tools, so the misrouting comes from the names. The guide's remedy for overlapping names is to rename so each reflects its distinct function, and that is the change the vendor will make this quarter.",
          pt: 'Correta. As descrições já diferenciam as tools, então o desvio de rota vem dos nomes. O remédio do guia para nomes sobrepostos é renomear para que cada um reflita a função distinta, e essa é a mudança que o fornecedor fará neste trimestre.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Add a PreToolUse hook that blocks hold_flight unless the duty manager has been paged for that flight, and leave the names alone',
          pt: 'Adicionar um hook PreToolUse que bloqueia hold_flight a menos que o duty manager tenha sido paginado para aquele voo, e deixar os nomes como estão',
        },
        why: {
          en: 'Incorrect. A hook stops the damage but not the mistake. The agent still picks the wrong tool, the request stalls, and this treats enforcement as a guarantee layer rather than fixing tool selection.',
          pt: 'Incorreta. Um hook para o dano, mas não o erro. O agente ainda escolhe a tool errada, o pedido trava, e isso trata o enforcement como camada de garantia em vez de corrigir a seleção de tools.',
        },
        howToMakeCorrect: {
          en: 'Would be correct as a safety net alongside a rename, but not as the primary fix when the vendor can change names this quarter.',
          pt: 'Ficaria correta como rede de segurança junto de um rename, mas não como correção principal quando o fornecedor pode mudar os nomes neste trimestre.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Expand both descriptions again with boundary text saying hold_gate is a stand matter and hold_flight is an aircraft matter',
          pt: 'Expandir de novo as duas descrições com texto de fronteira dizendo que hold_gate é assunto de stand e hold_flight é assunto de aeronave',
        },
        why: {
          en: 'Incorrect. Longer descriptions repeat what the current ones already state. When accurate descriptions have been reviewed twice and misrouting persists, the remaining issue is the overlap in the names themselves.',
          pt: 'Incorreta. Descrições mais longas repetem o que as atuais já dizem. Quando descrições precisas foram revisadas duas vezes e o desvio de rota persiste, o problema restante é a sobreposição nos próprios nomes.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the descriptions were still thin or overlapping and had not already been reviewed as precise.',
          pt: 'Ficaria correta apenas se as descrições ainda fossem rasas ou sobrepostas e ainda não tivessem sido revisadas como precisas.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 2.1 of the exam guide treats tool descriptions as the primary selection mechanism and includes renaming tools to eliminate functional overlap when similar names cause misrouting. Here both descriptions are already precise and twice-reviewed, yet “hold the gate” still routes to hold_flight because the names share a verb. Expanding descriptions again (D) repeats what is already there. A prompt rule (A) is probabilistic and keyword-sensitive. A PreToolUse hook (C) blocks the damage but leaves the wrong selection in place. The vendor will change names and descriptions this quarter but not schemas, so the ask is to rename to request_ground_hold and extend_stand_allocation and keep the good descriptions.',
      pt: 'A Task 2.1 do guia de estudo trata as descrições de tools como o mecanismo principal de seleção e inclui renomear tools para eliminar sobreposição funcional quando nomes semelhantes causam desvio de rota. Aqui as duas descrições já são precisas e revisadas duas vezes, mas “hold the gate” ainda cai em hold_flight porque os nomes compartilham um verbo. Expandir as descrições de novo (D) repete o que já está lá. Uma regra de prompt (A) é probabilística e sensível a palavras-chave. Um hook PreToolUse (C) para o dano, mas deixa a seleção errada no lugar. O fornecedor vai mudar nomes e descrições neste trimestre, mas não schemas, então o pedido é renomear para request_ground_hold e extend_stand_allocation e manter as boas descrições.',
    },
    workedExample: {
      en: 'Before: crew says “hold the gate for a late bag.” The agent selects hold_flight; the duty-manager hook blocks it; the stand is not extended and the bag is late anyway.\nAfter: the vendor renames to request_ground_hold and extend_stand_allocation. The same crew phrase maps to extend_stand_allocation. request_ground_hold is only chosen for true aircraft ground holds that need the manager.',
      pt: 'Antes: a equipe diz “hold the gate for a late bag.” O agente seleciona hold_flight; o hook do duty manager bloqueia; o stand não é estendido e a bagagem atrasa mesmo assim.\nDepois: o fornecedor renomeia para request_ground_hold e extend_stand_allocation. A mesma frase da equipe mapeia para extend_stand_allocation. request_ground_hold só é escolhido para ground holds verdadeiros de aeronave que precisam do manager.',
    },
    keyTakeaway: {
      en: 'Exam pattern: accurate, reviewed descriptions still misroute between similarly named tools → rename so each name reflects a distinct function; do not only lengthen descriptions, add prompt rules, or rely on a blocking hook as the primary fix.',
      pt: 'Padrão do exame: descrições precisas e revisadas ainda desviam a rota entre tools com nomes semelhantes → renomeie para que cada nome reflita uma função distinta; não alongue só as descrições, não adicione só regras de prompt nem use um hook de bloqueio como correção principal.',
    },
    domainHint: {
      en: 'D2 · 2.1 Tool interface design',
      pt: 'D2 · 2.1 Design de interface de tools',
    },
  },
  {
    id: 65,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "The agent runs in two modes. In unattended mode it processes status feeds with nobody reading its text. In about three percent of turns, it replies with prose such as 'I would move this flight to B14' instead of calling a tool. As a result, nothing happens. In attended mode a duty manager chats with it, and forced tool calls there produce nonsense actions. Separately, every baggage incident must begin with a get_flight_status call before any other tool is used.\n\nWhich two tool_choice settings should the team apply?",
      pt: "O agente roda em dois modos. No modo unattended ele processa feeds de status sem ninguém lendo o texto. Em cerca de três por cento dos turnos, responde com prosa como 'I would move this flight to B14' em vez de chamar uma tool. Como resultado, nada acontece. No modo attended um duty manager conversa com ele, e tool calls forçadas ali produzem ações sem sentido. Separadamente, todo incidente de bagagem deve começar com uma chamada get_flight_status antes de qualquer outra tool.\n\nQuais duas configurações de tool_choice o time deve aplicar?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: "tool_choice 'any' on all turns, attended and unattended alike, so the model cannot answer a duty manager with prose instead of an action",
          pt: "tool_choice 'any' em todos os turnos, attended e unattended, para o modelo não poder responder a um duty manager com prosa em vez de uma ação",
        },
        why: {
          en: "Incorrect. Forcing a tool call while a manager is chatting is the nonsense-action problem the team already saw. 'any' belongs on the turns where a tool call is the only useful output.",
          pt: "Incorreta. Forçar uma tool call enquanto um manager conversa é o problema de ação sem sentido que o time já viu. 'any' cabe nos turnos em que uma tool call é a única saída útil.",
        },
        howToMakeCorrect: {
          en: 'Would be correct only if attended mode also required a tool on every turn and never needed prose replies to the manager.',
          pt: 'Ficaria correta apenas se o modo attended também exigisse uma tool em todo turno e nunca precisasse de respostas em prosa ao manager.',
        },
      },
      {
        key: 'B',
        text: {
          en: "tool_choice 'auto' everywhere with a system prompt line telling the model to call a tool such as get_flight_status on each turn",
          pt: "tool_choice 'auto' em todo lugar, com uma linha no system prompt dizendo ao modelo para chamar uma tool como get_flight_status em cada turno",
        },
        why: {
          en: "'auto' lets the model return text whenever it judges that best, and a prompt rule does not change that. The three percent of prose turns would remain.",
          pt: "'auto' deixa o modelo devolver texto sempre que julgar melhor, e uma regra de prompt não muda isso. Os três por cento de turnos em prosa permaneceriam.",
        },
        howToMakeCorrect: {
          en: "Would be correct only if 'auto' plus prompt guidance were enough to eliminate silent prose turns on the unattended feed.",
          pt: "Ficaria correta apenas se 'auto' mais orientação por prompt bastassem para eliminar turnos silenciosos em prosa no feed unattended.",
        },
      },
      {
        key: 'C',
        text: {
          en: "tool_choice 'any' on unattended turns, so the model must call one of its tools rather than describe an action",
          pt: "tool_choice 'any' nos turnos unattended, para o modelo ter que chamar uma das tools em vez de descrever uma ação",
        },
        why: {
          en: "Correct. With 'any' the model has to call a tool, though it still chooses which. That is the guarantee the unattended feed needs, and it leaves the attended conversation on 'auto'.",
          pt: "Correta. Com 'any' o modelo tem que chamar uma tool, embora ainda escolha qual. Essa é a garantia que o feed unattended precisa, e deixa a conversa attended em 'auto'.",
        },
      },
      {
        key: 'D',
        text: {
          en: "A forced tool_choice naming reassign_gate whenever a baggage incident's delay passes twenty minutes, so gate moves do not wait",
          pt: 'Um tool_choice forçado nomeando reassign_gate sempre que o atraso de um incidente de bagagem passar de vinte minutos, para mudanças de gate não esperarem',
        },
        why: {
          en: "Incorrect. This hard-codes a decision the model should be making from the incident's context. Forced selection is for guaranteeing a required first step, not for replacing judgement with a threshold.",
          pt: 'Incorreta. Isso codifica uma decisão que o modelo deveria tomar a partir do contexto do incidente. Seleção forçada serve para garantir um primeiro passo exigido, não para substituir julgamento por um limiar.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if policy required reassign_gate as a hard first or mandatory step at that threshold, independent of incident judgement.',
          pt: 'Ficaria correta apenas se a política exigisse reassign_gate como primeiro passo duro ou obrigatório naquele limiar, independente do julgamento do incidente.',
        },
      },
      {
        key: 'E',
        text: {
          en: "A forced tool_choice naming get_flight_status on the first turn of a baggage incident, then 'auto' for the turns that follow",
          pt: "Um tool_choice forçado nomeando get_flight_status no primeiro turno de um incidente de bagagem, depois 'auto' nos turnos seguintes",
        },
        why: {
          en: "Correct. Forced selection makes a specific tool run first, which is what the baggage rule requires. Later turns go back to 'auto' so the model can choose its next action normally. (Exam guide answer; some current Claude models reject 'any' and forced tool_choice — see explanation.)",
          pt: "Correta. A seleção forçada faz uma tool específica rodar primeiro, que é o que a regra de bagagem exige. Os turnos seguintes voltam para 'auto' para o modelo escolher a próxima ação normalmente. (Resposta do guia; alguns modelos Claude atuais rejeitam 'any' e tool_choice forçado — ver explicação.)",
        },
      },
    ],
    correct: ['C', 'E'],
    explanation: {
      en: 'Task 2.3 of the exam guide covers tool_choice: "auto" (model may return text), "any" (model must call a tool but chooses which), and forced tool selection (model must call a named tool). Unattended turns need a guaranteed tool call without naming which one → "any". Attended chat must stay on "auto" so the manager can get prose; applying "any" everywhere (A) recreates the nonsense-action problem. "auto" plus a prompt (B) leaves the 3% silent prose turns. Forced reassign_gate on a delay threshold (D) replaces judgement with a hard-coded decision. Forced get_flight_status on the first baggage turn, then "auto" (E), is the required first-step pattern. Caveat: as of current Claude docs, some models (including Fable 5.2 / Mythos 5.2 / Opus 5.5 / Sonnet 5.5 and manual extended thinking) reject both "any" and forced selection; production may fall back to "auto" with strict tool use. The exam follows the guide’s wording.',
      pt: 'A Task 2.3 do guia de estudo cobre tool_choice: "auto" (o modelo pode devolver texto), "any" (o modelo deve chamar uma tool, mas escolhe qual) e seleção forçada (o modelo deve chamar uma tool nomeada). Turnos unattended precisam de uma tool call garantida sem nomear qual → "any". O chat attended deve ficar em "auto" para o manager poder receber prosa; aplicar "any" em todo lugar (A) recria o problema de ação sem sentido. "auto" mais um prompt (B) deixa os 3% de turnos silenciosos em prosa. Forçar reassign_gate num limiar de atraso (D) substitui julgamento por uma decisão hardcoded. Forçar get_flight_status no primeiro turno de bagagem e depois "auto" (E) é o padrão de primeiro passo exigido. Ressalva: na documentação atual do Claude, alguns modelos (incluindo Fable 5.2 / Mythos 5.2 / Opus 5.5 / Sonnet 5.5 e extended thinking manual) rejeitam "any" e seleção forçada; em produção pode-se cair para "auto" com strict tool use. O exame segue o texto do guia.',
    },
    workedExample: {
      en: "Before: an unattended feed turn returns 'I would move this flight to B14' and nothing runs. A baggage incident starts with raise_baggage_fault before status is known.\nAfter: unattended turns use tool_choice 'any', so a tool always fires. The first baggage turn forces get_flight_status; later turns use 'auto'. Attended manager chat stays on 'auto' so prose answers are allowed.",
      pt: "Antes: um turno do feed unattended devolve 'I would move this flight to B14' e nada roda. Um incidente de bagagem começa com raise_baggage_fault antes de o status ser conhecido.\nDepois: turnos unattended usam tool_choice 'any', então uma tool sempre dispara. O primeiro turno de bagagem força get_flight_status; os turnos seguintes usam 'auto'. O chat attended com o manager fica em 'auto' para respostas em prosa serem permitidas.",
    },
    keyTakeaway: {
      en: "Exam pattern: unattended needs a tool every time → tool_choice 'any'; required first step → forced tool then 'auto'; attended chat → 'auto'. Do not force tools on chat turns, rely on 'auto'+prompt for unattended, or hard-code later judgements with forced selection.",
      pt: "Padrão do exame: unattended precisa de uma tool toda vez → tool_choice 'any'; primeiro passo exigido → tool forçada e depois 'auto'; chat attended → 'auto'. Não force tools em turnos de chat, não dependa de 'auto'+prompt no unattended nem hardcode julgamentos posteriores com seleção forçada.",
    },
    domainHint: {
      en: 'D2 · 2.3 Tool distribution and tool choice',
      pt: 'D2 · 2.3 Distribuição de tools e tool choice',
    },
  },
  {
    id: 66,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "The ops team pasted the airport's ground-handling manual into the agent's system prompt, including the line 'raise any baggage irregularity with the duty manager'. Since then, the agent calls page_duty_manager for the routine belt jams that raise_baggage_fault exists to handle. The manager was paged thirty-one times in one shift. Both tool descriptions are precise, the team has reviewed and expanded them twice, and the paging continued. The tool names are fixed by the systems supplier. The safety office controls the manual's wording and will not change it. The manual must stay the reference that ground staff follow.\n\nWhat should change?",
      pt: "O time de ops colou o manual de ground-handling do aeroporto no system prompt do agente, incluindo a linha 'raise any baggage irregularity with the duty manager'. Desde então, o agente chama page_duty_manager para as esteiras emperradas rotineiras que raise_baggage_fault existe para tratar. O manager foi paginado trinta e uma vezes em um turno. As duas descrições de tools são precisas, o time as revisou e expandiu duas vezes, e o paging continuou. Os nomes das tools são fixos pelo fornecedor dos sistemas. O escritório de segurança controla o texto do manual e não vai mudá-lo. O manual precisa continuar sendo a referência que a equipe de solo segue.\n\nO que deve mudar?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: "Ask the safety office to reword the manual before it goes into the system prompt, replacing 'raise' with 'report' in its procedures.",
          pt: "Pedir que o escritório de segurança reescreva o manual antes de ele ir para o system prompt, trocando 'raise' por 'report' nos procedimentos.",
        },
        why: {
          en: "Incorrect. The safety office will not change the manual's wording, as the question says, so the reworded line is not on offer. The manual is written for people, not for tool selection, and a line that still sends irregularities to the duty manager would keep the pull towards page_duty_manager.",
          pt: 'Incorreta. O escritório de segurança não vai mudar o texto do manual, como a questão diz, então a linha reescrita não está disponível. O manual é escrito para pessoas, não para seleção de tools, e uma linha que ainda manda irregularidades ao duty manager manteria a atração para page_duty_manager.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the safety office were willing to rewrite the manual for agent use and that rewrite removed the duty-manager pull for routine faults.',
          pt: 'Ficaria correta apenas se o escritório de segurança aceitasse reescrever o manual para uso do agente e essa reescrita removesse a atração pelo duty manager em falhas rotineiras.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Add a line to raise_baggage_fault\'s description saying it is the correct tool for any baggage irregularity.',
          pt: 'Adicionar uma linha à descrição de raise_baggage_fault dizendo que ela é a tool correta para qualquer irregularidade de bagagem.',
        },
        why: {
          en: 'Incorrect. The descriptions are already precise and have been expanded twice without stopping the paging, as the question says. A system prompt instruction that names the duty manager pulls harder than a description.',
          pt: 'Incorreta. As descrições já são precisas e foram expandidas duas vezes sem parar o paging, como a questão diz. Uma instrução no system prompt que nomeia o duty manager puxa mais forte do que uma descrição.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the descriptions were still thin and the system prompt did not contain keyword-sensitive wording that overrides them.',
          pt: 'Ficaria correta apenas se as descrições ainda fossem rasas e o system prompt não contivesse texto sensível a palavras-chave que as sobrescreve.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Rename page_duty_manager to escalate_incident so that the manual\'s phrase no longer shares words with the tool\'s name.',
          pt: 'Renomear page_duty_manager para escalate_incident para que a frase do manual não compartilhe mais palavras com o nome da tool.',
        },
        why: {
          en: "Incorrect. The tool names are fixed by the supplier, and renaming would treat the symptom in the tool rather than the cause in the prompt. The instruction still says to raise irregularities with the duty manager, and the model will still look for the tool that does that.",
          pt: 'Incorreta. Os nomes das tools são fixos pelo fornecedor, e renomear trataria o sintoma na tool em vez da causa no prompt. A instrução ainda diz para elevar irregularidades ao duty manager, e o modelo ainda vai procurar a tool que faz isso.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the supplier allowed renaming and the misrouting were driven by name overlap rather than by prompt wording that names the duty manager.',
          pt: 'Ficaria correta apenas se o fornecedor permitisse renomear e o desvio de rota fosse puxado pela sobreposição de nomes, e não pelo texto do prompt que nomeia o duty manager.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Keep the manual out of the system prompt and paraphrase its procedures without the phrasing that matches the tool',
          pt: 'Manter o manual fora do system prompt e parafrasear os procedimentos sem a formulação que casa com a tool',
        },
        why: {
          en: 'Correct. Keyword-sensitive instructions in the system prompt can override well-written tool descriptions. The fix is to review the prompt wording, which the team controls, rather than the tools or the manual.',
          pt: 'Correta. Instruções sensíveis a palavras-chave no system prompt podem sobrescrever descrições bem escritas de tools. A correção é revisar o texto do prompt, que o time controla, e não as tools ou o manual.',
        },
      },
    ],
    correct: ['D'],
    explanation: {
      en: 'Task 2.1 of the exam guide warns that system prompt wording can be keyword-sensitive and create unintended tool associations that override well-written descriptions, and that teams should review prompts for that failure mode. Pasting the manual’s “raise any baggage irregularity with the duty manager” into the system prompt pulls the model toward page_duty_manager even though raise_baggage_fault is the right routine tool and descriptions were expanded twice. Option A asks the safety office to change the manual, which they will not. Option B expands descriptions further when that already failed. Option C renames a supplier-fixed tool and leaves the prompt cause in place. Option D keeps the manual as the human reference, out of the system prompt, and paraphrases procedures without the phrasing that matches the wrong tool.',
      pt: 'A Task 2.1 do guia de estudo avisa que o texto do system prompt pode ser sensível a palavras-chave e criar associações não intencionais de tools que sobrescrevem descrições bem escritas, e que os times devem revisar prompts para esse modo de falha. Colar o “raise any baggage irregularity with the duty manager” do manual no system prompt puxa o modelo para page_duty_manager mesmo com raise_baggage_fault sendo a tool rotineira certa e as descrições já expandidas duas vezes. A opção A pede que o escritório de segurança mude o manual, o que eles não farão. A B expande descrições de novo quando isso já falhou. A C renomeia uma tool fixa do fornecedor e deixa a causa no prompt. A D mantém o manual como referência humana, fora do system prompt, e parafraseia os procedimentos sem a formulação que casa com a tool errada.',
    },
    workedExample: {
      en: 'Before: the system prompt contains the manual verbatim. On a routine belt jam the agent pages the duty manager thirty-one times in a shift because “raise … with the duty manager” outweighs raise_baggage_fault’s description.\nAfter: the manual stays the staff reference. The system prompt says something like “For routine belt and bag-handling faults, open a baggage fault record; page the duty manager only for policy exceptions or blocked progress.” Paging drops; raise_baggage_fault is selected for routine jams.',
      pt: 'Antes: o system prompt contém o manual literalmente. Em uma esteira emperrada rotineira o agente pagina o duty manager trinta e uma vezes em um turno porque “raise … with the duty manager” pesa mais que a descrição de raise_baggage_fault.\nDepois: o manual continua a referência da equipe. O system prompt diz algo como “Para falhas rotineiras de esteira e bagagem, abra um registro de falha de bagagem; pagine o duty manager só para exceções de política ou progresso bloqueado.” O paging cai; raise_baggage_fault é selecionada para emperramentos rotineiros.',
    },
    keyTakeaway: {
      en: 'Exam pattern: precise tool descriptions still misroute after pasting procedural text into the system prompt → rephrase/remove keyword-sensitive prompt wording; do not rewrite a frozen manual, expand already-good descriptions again, or rename a supplier-fixed tool.',
      pt: 'Padrão do exame: descrições precisas de tools ainda desviam a rota depois de colar texto procedural no system prompt → reescreva/remova o texto sensível a palavras-chave do prompt; não reescreva um manual congelado, não expanda de novo descrições já boas nem renomeie uma tool fixa do fornecedor.',
    },
    domainHint: {
      en: 'D2 · 2.1 Tool interface design',
      pt: 'D2 · 2.1 Design de interface de tools',
    },
  },
  {
    id: 67,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "Incident summaries for the duty manager combine readings from three sources. get_flight_status is queried live. The baggage system is polled on a ten-minute cycle that the airport cannot change. The passenger-messaging log is read on demand. Summaries regularly report a conflict such as 'the baggage system shows belt 4 running while the airfield feed shows the stand blocked'. Managers lose minutes deciding which one to believe. In most of those cases the belt reading was simply older than the stand reading.\n\nWhat should the architect change in how readings are passed to the summary?",
      pt: "Os resumos de incidente para o duty manager combinam leituras de três fontes. get_flight_status é consultado ao vivo. O sistema de bagagem é polled em um ciclo de dez minutos que o aeroporto não pode mudar. O log de mensagens aos passageiros é lido sob demanda. Os resumos regularmente reportam um conflito como 'the baggage system shows belt 4 running while the airfield feed shows the stand blocked'. Os managers perdem minutos decidindo em qual acreditar. Na maioria desses casos a leitura da esteira era simplesmente mais antiga que a do stand.\n\nO que o arquiteto deve mudar na forma como as leituras são passadas ao resumo?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Add a standing note to every summary that the baggage system can lag by up to ten minutes and its readings may be stale.',
          pt: 'Adicionar uma nota fixa a todo resumo de que o sistema de bagagem pode atrasar até dez minutos e suas leituras podem estar obsoletas.',
        },
        why: {
          en: "Incorrect. A blanket warning tells the manager to distrust the baggage system without telling them what this reading's age actually is. They still cannot see whether the two readings describe the same moment.",
          pt: 'Incorreta. Um aviso genérico diz ao manager para desconfiar do sistema de bagagem sem dizer qual é a idade real desta leitura. Eles ainda não conseguem ver se as duas leituras descrevem o mesmo momento.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only as a supplement to per-reading timestamps, not as a substitute that leaves each value’s age unknown.',
          pt: 'Ficaria correta apenas como suplemento a timestamps por leitura, não como substituto que deixa a idade de cada valor desconhecida.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Require every reading to carry its collection time in its structured output, and have the summary show the times beside any difference',
          pt: 'Exigir que toda leitura carregue o horário de coleta na saída estruturada, e fazer o resumo mostrar os horários ao lado de qualquer diferença',
        },
        why: {
          en: 'Correct. With a collection time on each reading, the summary can say that the belt was running at 14:02 and the stand blocked at 14:11. Two readings from different moments are then a sequence, not a contradiction, and the manager reads them at a glance.',
          pt: 'Correta. Com um horário de coleta em cada leitura, o resumo pode dizer que a esteira rodava às 14:02 e o stand estava bloqueado às 14:11. Duas leituras de momentos diferentes viram uma sequência, não uma contradição, e o manager as lê de relance.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Re-poll the baggage system immediately before each summary is written, so that all three sources describe the same moment in time.',
          pt: 'Fazer re-poll do sistema de bagagem imediatamente antes de cada resumo ser escrito, para que as três fontes descrevam o mesmo momento no tempo.',
        },
        why: {
          en: 'Incorrect. The poll cycle is fixed, so the summary gets whatever the last poll returned, up to ten minutes old. Even where a source can be re-read, the summary still needs the time on each value to show what it is comparing.',
          pt: 'Incorreta. O ciclo de poll é fixo, então o resumo recebe o que o último poll devolveu, com até dez minutos de atraso. Mesmo onde uma fonte pode ser relida, o resumo ainda precisa do horário em cada valor para mostrar o que está comparando.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the airport could change the poll cycle and force a synchronous refresh that aligned all three sources to one instant.',
          pt: 'Ficaria correta apenas se o aeroporto pudesse mudar o ciclo de poll e forçar um refresh síncrono que alinhasse as três fontes a um único instante.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Have the summary treat the airfield feed as authoritative whenever two sources disagree, since it is the one that is queried live.',
          pt: 'Fazer o resumo tratar o feed do pátio como autoritativo sempre que duas fontes discordarem, já que é o consultado ao vivo.',
        },
        why: {
          en: 'Incorrect. Choosing one source by rule discards information. The belt reading is not wrong, it is older, and a summary that silently prefers the airfield feed will one day hide a real belt fault behind a fresher stand reading.',
          pt: 'Incorreta. Escolher uma fonte por regra descarta informação. A leitura da esteira não está errada, está mais antiga, e um resumo que prefere em silêncio o feed do pátio um dia vai esconder uma falha real de esteira atrás de uma leitura mais fresca do stand.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if policy declared the airfield feed always authoritative and other sources were advisory-only with no need to show temporal differences.',
          pt: 'Ficaria correta apenas se a política declarasse o feed do pátio sempre autoritativo e as outras fontes fossem só consultivas, sem necessidade de mostrar diferenças temporais.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 5.6 of the exam guide covers temporal data in multi-source synthesis: require publication or collection dates in structured outputs so temporal differences are not misread as contradictions, and annotate conflicts with source attribution rather than arbitrarily picking one value. Here the baggage poll can be up to ten minutes older than a live airfield reading. Option B puts collection time on every reading and shows those times beside differences, turning “belt running vs stand blocked” into a sequence (14:02 vs 14:11). Option A gives a blanket lag warning without per-reading age. Option C cannot change the fixed poll cycle and still needs timestamps. Option D silently prefers the live feed and discards older-but-valid information.',
      pt: 'A Task 5.6 do guia de estudo cobre dados temporais na síntese multi-fonte: exigir datas de publicação ou coleta nas saídas estruturadas para que diferenças temporais não sejam lidas como contradições, e anotar conflitos com atribuição de fonte em vez de escolher um valor arbitrariamente. Aqui o poll de bagagem pode ter até dez minutos a mais que uma leitura ao vivo do pátio. A opção B coloca horário de coleta em toda leitura e mostra esses horários ao lado das diferenças, transformando “esteira rodando vs stand bloqueado” em uma sequência (14:02 vs 14:11). A A dá um aviso genérico de atraso sem idade por leitura. A C não consegue mudar o ciclo fixo de poll e ainda precisa de timestamps. A D prefere em silêncio o feed ao vivo e descarta informação mais antiga, mas válida.',
    },
    workedExample: {
      en: "Before: the summary says 'CONFLICT: belt 4 running; stand 12 blocked.' The manager spends minutes asking which system is wrong.\nAfter: each reading carries collected_at. The summary says 'Belt 4 running (baggage poll 14:02); stand 12 blocked (airfield 14:11).' The manager sees a sequence, not a fight between sources.",
      pt: "Antes: o resumo diz 'CONFLICT: belt 4 running; stand 12 blocked.' O manager gasta minutos perguntando qual sistema está errado.\nDepois: cada leitura carrega collected_at. O resumo diz 'Belt 4 running (baggage poll 14:02); stand 12 blocked (airfield 14:11).' O manager vê uma sequência, não uma briga entre fontes.",
    },
    keyTakeaway: {
      en: 'Exam pattern: multi-source “conflicts” that are really different collection times → put collection time on every structured reading and show times beside differences; do not use blanket staleness notes, forced re-polls you cannot do, or silently prefer one source.',
      pt: 'Padrão do exame: “conflitos” multi-fonte que na verdade são horários de coleta diferentes → coloque horário de coleta em toda leitura estruturada e mostre os horários ao lado das diferenças; não use notas genéricas de obsolescência, re-polls forçados que você não pode fazer nem prefira uma fonte em silêncio.',
    },
    domainHint: {
      en: 'D5 · 5.6 Information provenance and multi-source synthesis',
      pt: 'D5 · 5.6 Proveniência de informação e síntese multi-fonte',
    },
  },
  {
    id: 68,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "The operations agent delegates baggage work to a baggage subagent, and only the coordinator may page the duty manager. After an overnight change to the baggage system, every raise_baggage_fault call returns a permission error with isRetryable false. This happens because the subagent's credential lost write access to pier B. The subagent's error handling treats every failure the same way. It retries five times with backoff, then sends the coordinator a report that reads 'baggage system unavailable'. Each attempt burns about four minutes while time runs short on four turnarounds. The duty manager can restore access or raise the fault by hand within two minutes of being told.\n\nHow should the subagent handle this error?",
      pt: "O agente de operações delega o trabalho de bagagem a um subagente de bagagem, e só o coordenador pode paginar o duty manager. Depois de uma mudança overnight no sistema de bagagem, toda chamada raise_baggage_fault devolve um erro de permissão com isRetryable false. Isso acontece porque a credencial do subagente perdeu acesso de escrita ao píer B. O tratamento de erro do subagente trata toda falha do mesmo jeito. Ele tenta cinco vezes com backoff e depois envia ao coordenador um relatório que diz 'baggage system unavailable'. Cada tentativa queima cerca de quatro minutos enquanto o tempo aperta em quatro turnarounds. O duty manager pode restaurar o acesso ou levantar a falha à mão em até dois minutos depois de ser avisado.\n\nComo o subagente deve tratar este erro?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Propagate the permission failure at once, with what was attempted, the fault details it already holds and the manual-raise alternative.',
          pt: 'Propagar a falha de permissão imediatamente, com o que foi tentado, os detalhes da falha que já tem e a alternativa de raise manual.',
        },
        why: {
          en: 'Correct. The failure type tells the coordinator this is not a retry decision. What was attempted, the fault details and the alternative let it page the duty manager with something actionable, and the manual raise then takes two minutes rather than twenty.',
          pt: 'Correta. O tipo de falha diz ao coordenador que isto não é uma decisão de retry. O que foi tentado, os detalhes da falha e a alternativa permitem paginar o duty manager com algo acionável, e o raise manual então leva dois minutos em vez de vinte.',
        },
      },
      {
        key: 'B',
        text: {
          en: "Report 'baggage system unavailable' after the first failure instead of the fifth, so the coordinator can raise the fault sooner.",
          pt: "Reportar 'baggage system unavailable' depois da primeira falha em vez da quinta, para o coordenador poder levantar a falha mais cedo.",
        },
        why: {
          en: 'Incorrect. Reporting sooner helps, but a generic status still hides the failure type, the attempts and the fault details. The coordinator cannot tell a permission problem from an outage, so it cannot choose the manual raise.',
          pt: 'Incorreta. Reportar mais cedo ajuda, mas um status genérico ainda esconde o tipo de falha, as tentativas e os detalhes da falha. O coordenador não distingue um problema de permissão de uma outage, então não consegue escolher o raise manual.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the report also carried failure type, attempts, fault details and alternatives — which is option A’s payload, not a generic unavailable status.',
          pt: 'Ficaria correta apenas se o relatório também trouxesse tipo de falha, tentativas, detalhes da falha e alternativas — que é o payload da opção A, não um status genérico de unavailable.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Page the duty manager from inside the subagent as soon as the permission error appears, bypassing the coordinator and its incident view.',
          pt: 'Paginar o duty manager de dentro do subagente assim que o erro de permissão aparecer, contornando o coordenador e a visão de incidente dele.',
        },
        why: {
          en: 'Incorrect. Only the coordinator may page the duty manager, and it holds the incident picture the subagent lacks. A subagent that pages people directly bypasses the recovery logic and can double up on pages the coordinator is already sending.',
          pt: 'Incorreta. Só o coordenador pode paginar o duty manager, e ele guarda a visão do incidente que o subagente não tem. Um subagente que pagina pessoas diretamente contorna a lógica de recuperação e pode duplicar pages que o coordenador já está enviando.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if policy allowed subagents to page humans directly and the coordinator were not the sole owner of escalation.',
          pt: 'Ficaria correta apenas se a política permitisse subagentes paginarem humanos diretamente e o coordenador não fosse o único dono da escalação.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Keep the retry loop but lengthen the backoff, so a permission restored between attempts is picked up without a report going out.',
          pt: 'Manter o loop de retry, mas alongar o backoff, para que uma permissão restaurada entre tentativas seja pegada sem um relatório sair.',
        },
        why: {
          en: 'Incorrect. Nobody has been told, so nothing restores the permission while the subagent waits. A failure the subagent cannot fix should leave it at once, with enough context for the coordinator to act on.',
          pt: 'Incorreta. Ninguém foi avisado, então nada restaura a permissão enquanto o subagente espera. Uma falha que o subagente não consegue corrigir deve sair dele imediatamente, com contexto suficiente para o coordenador agir.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the error were transient (isRetryable true) and waiting with backoff could reasonably clear it without human action.',
          pt: 'Ficaria correta apenas se o erro fosse transitório (isRetryable true) e esperar com backoff pudesse razoavelmente limpá-lo sem ação humana.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 5.3 of the exam guide covers structured error propagation: failure type, what was attempted, partial results and alternatives so the coordinator can recover intelligently. Subagents recover locally only from transient failures and propagate what they cannot resolve. Task 2.2 adds isRetryable and permission vs transient categories. Here isRetryable is false (permission loss on pier B). Retrying five times burns ~20 minutes while the manager could fix or raise by hand in two. Option A propagates immediately with attempts, fault details and the manual-raise alternative. Option B reports sooner but still as a generic unavailable status. Option C has the subagent page the manager, which only the coordinator may do. Option D lengthens backoff on a non-retryable error while nobody has been told.',
      pt: 'A Task 5.3 do guia de estudo cobre propagação estruturada de erros: tipo de falha, o que foi tentado, resultados parciais e alternativas para o coordenador recuperar com inteligência. Subagentes recuperam localmente só de falhas transitórias e propagam o que não conseguem resolver. A Task 2.2 adiciona isRetryable e as categorias permissão vs transitório. Aqui isRetryable é false (perda de permissão no píer B). Tentar cinco vezes queima ~20 minutos enquanto o manager poderia corrigir ou levantar à mão em dois. A opção A propaga imediatamente com tentativas, detalhes da falha e a alternativa de raise manual. A B reporta mais cedo, mas ainda como status genérico de unavailable. A C faz o subagente paginar o manager, o que só o coordenador pode. A D alonga o backoff em um erro não retentável enquanto ninguém foi avisado.',
    },
    workedExample: {
      en: "Before: raise_baggage_fault returns permission/isRetryable false. The subagent retries five times (~20 minutes), then tells the coordinator 'baggage system unavailable.' Four turnarounds miss the window.\nAfter: on the first permission error the subagent returns {failureType: 'permission', attempted: 'raise_baggage_fault pier B', partial: fault details already collected, alternative: 'manual raise or restore write access'}. The coordinator pages the duty manager once; access or the fault is fixed in about two minutes.",
      pt: "Antes: raise_baggage_fault devolve permission/isRetryable false. O subagente tenta cinco vezes (~20 minutos) e depois diz ao coordenador 'baggage system unavailable.' Quatro turnarounds perdem a janela.\nDepois: no primeiro erro de permissão o subagente devolve {failureType: 'permission', attempted: 'raise_baggage_fault pier B', partial: detalhes da falha já coletados, alternative: 'manual raise or restore write access'}. O coordenador pagina o duty manager uma vez; o acesso ou a falha é resolvido em cerca de dois minutos.",
    },
    keyTakeaway: {
      en: 'Exam pattern: permission / isRetryable false in a subagent → propagate immediately with structured context (type, attempted, partial, alternatives); do not retry as if transient, send a generic unavailable status, or page humans from the subagent.',
      pt: 'Padrão do exame: permissão / isRetryable false em um subagente → propague imediatamente com contexto estruturado (tipo, tentado, parcial, alternativas); não faça retry como se fosse transitório, não envie status genérico de unavailable nem pagine humanos a partir do subagente.',
    },
    domainHint: {
      en: 'D5 · 5.3 Error propagation in multi-agent systems',
      pt: 'D5 · 5.3 Propagação de erros em sistemas multiagente',
    },
  },
  {
    id: 69,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "A disruption afternoon puts three issues into one long session. They are a stand conflict on B14, a baggage belt fault affecting four flights, and a crew that is out of hours on a fifth. After the session's history is summarised, the agent starts attributing the belt fault to the wrong flights and forgets which stand it had already released. The session cannot be split because the issues share resources, and the summariser is a platform service the team cannot tune.\n\nWhat should the architect add?",
      pt: 'Uma tarde de disrupção coloca três issues em uma sessão longa. São um conflito de stand em B14, uma falha de esteira de bagagem afetando quatro voos, e uma tripulação fora de horas em um quinto. Depois que o histórico da sessão é sumarizado, o agente começa a atribuir a falha da esteira aos voos errados e esquece qual stand já tinha liberado. A sessão não pode ser dividida porque as issues compartilham recursos, e o sumarizador é um serviço de plataforma que o time não pode ajustar.\n\nO que o arquiteto deve adicionar?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'A structured issue layer, one record per issue with flight, fault, status and owner, kept apart from the summarised history',
          pt: 'Uma camada estruturada de issues, um registro por issue com voo, falha, status e owner, mantida aparte do histórico sumarizado',
        },
        why: {
          en: "Correct. The guide's pattern for multi-issue sessions is to persist structured issue data in a separate context layer that summarisation never touches. Each turn then reads exact identifiers rather than a compressed narrative.",
          pt: 'Correta. O padrão do guia para sessões multi-issue é persistir dados estruturados de issue em uma camada de contexto separada que a sumarização nunca toca. Cada turno então lê identificadores exatos em vez de uma narrativa comprimida.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'A larger context budget for the session, so that the history is summarised much later and the fine details survive for longer.',
          pt: 'Um orçamento de contexto maior para a sessão, para que o histórico seja sumarizado bem mais tarde e os detalhes finos sobrevivam por mais tempo.',
        },
        why: {
          en: 'Incorrect. A bigger window postpones the summarisation and the loss comes with it. Disruption afternoons run long enough to reach any budget.',
          pt: 'Incorreta. Uma janela maior adia a sumarização e a perda vem com ela. Tardes de disrupção duram o bastante para atingir qualquer orçamento.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if sessions were guaranteed to end before any summarisation and a larger window alone preserved every identifier.',
          pt: 'Ficaria correta apenas se as sessões tivessem garantia de terminar antes de qualquer sumarização e uma janela maior sozinha preservasse todo identificador.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'A separate session per issue with a shared scratchpad file that each session reads before it acts.',
          pt: 'Uma sessão separada por issue com um arquivo scratchpad compartilhado que cada sessão lê antes de agir.',
        },
        why: {
          en: 'Incorrect. The issues share resources, which is why the team keeps them in one session. Splitting them moves the coordination problem into a file the sessions have to agree on.',
          pt: 'Incorreta. As issues compartilham recursos, por isso o time as mantém em uma sessão. Dividi-las move o problema de coordenação para um arquivo com o qual as sessões precisam concordar.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the issues did not share resources and could run independently without cross-issue coordination in one session.',
          pt: 'Ficaria correta apenas se as issues não compartilhassem recursos e pudessem rodar de forma independente sem coordenação entre issues em uma sessão.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'A system prompt rule asking the model to restate every open issue, flight, fault and stand at the start of each turn.',
          pt: 'Uma regra no system prompt pedindo que o modelo reafirme toda issue aberta, voo, falha e stand no início de cada turno.',
        },
        why: {
          en: 'Incorrect. Restating from memory reads the same summarised history that has already lost the detail. The model can only restate what it still has.',
          pt: 'Incorreta. Reafirmar a partir da memória lê o mesmo histórico sumarizado que já perdeu o detalhe. O modelo só pode reafirmar o que ainda tem.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if exact issue records were already injected each turn and the restatement were reading that structured layer, not the summarised narrative.',
          pt: 'Ficaria correta apenas se registros exatos de issue já fossem injetados a cada turno e a reafirmação lesse essa camada estruturada, não a narrativa sumarizada.',
        },
      },
    ],
    correct: ['A'],
    explanation: {
      en: 'Task 5.1 of the exam guide warns that progressive summarisation can condense identifiers, amounts and statuses into vague prose, and that multi-issue sessions should extract structured issue data (order IDs, amounts, statuses — here flights, faults, stands) into a separate context layer included in each prompt, outside summarised history. The session cannot be split (shared resources) and the summariser cannot be tuned, so a bigger window (B) only delays the loss, per-issue sessions (C) break shared-resource coordination, and a restatement prompt (D) can only repeat what summarisation already blurred. Option A adds one structured record per issue that summarisation never touches.',
      pt: 'A Task 5.1 do guia de estudo avisa que a sumarização progressiva pode condensar identificadores, valores e status em prosa vaga, e que sessões multi-issue devem extrair dados estruturados de issue (IDs de pedido, valores, status — aqui voos, falhas, stands) para uma camada de contexto separada incluída em cada prompt, fora do histórico sumarizado. A sessão não pode ser dividida (recursos compartilhados) e o sumarizador não pode ser ajustado, então uma janela maior (B) só atrasa a perda, sessões por issue (C) quebram a coordenação de recursos compartilhados, e um prompt de reafirmação (D) só pode repetir o que a sumarização já embaralhou. A opção A adiciona um registro estruturado por issue que a sumarização nunca toca.',
    },
    workedExample: {
      en: 'Before: after summarisation the agent says “the belt issue on those morning flights” and re-opens stand B14 that it had already released.\nAfter: each prompt includes an issues block: {id: belt-4, flights: [BA412, BA418, BA420, BA422], status: open}, {id: stand-B14, status: released}, {id: crew-out-of-hours, flight: BA430, status: open}. Summaries may compress the chat narrative; the issue layer stays exact.',
      pt: 'Antes: depois da sumarização o agente diz “the belt issue on those morning flights” e reabre o stand B14 que já tinha liberado.\nDepois: cada prompt inclui um bloco issues: {id: belt-4, flights: [BA412, BA418, BA420, BA422], status: open}, {id: stand-B14, status: released}, {id: crew-out-of-hours, flight: BA430, status: open}. Os resumos podem comprimir a narrativa do chat; a camada de issues permanece exata.',
    },
    keyTakeaway: {
      en: 'Exam pattern: multi-issue session + summarisation loses identifiers → structured issue layer outside summarised history; not a bigger window, not split sessions when resources are shared, and not “restate from memory” prompts.',
      pt: 'Padrão do exame: sessão multi-issue + sumarização perde identificadores → camada estruturada de issues fora do histórico sumarizado; não uma janela maior, não sessões divididas quando há recursos compartilhados, e não prompts de “reafirme da memória”.',
    },
    domainHint: {
      en: 'D5 · 5.1 Context window management',
      pt: 'D5 · 5.1 Gerenciamento da janela de contexto',
    },
  },
  {
    id: 70,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "A passenger at gate B14 messages the agent through the airport app: 'My connection is gone, I want a person to sort this out, now.' The agent can see that a rebooking onto the 16:20 is two tool calls away and would take under a minute. The passenger-services desk is already handling a queue. The ops team tracks how many passenger contacts the agent closes without a manager or the desk. The airport's rule is that a passenger who asks for a person gets one, and the duty manager does not take passenger contacts.\n\nWhat should the agent do with this message?",
      pt: "Um passageiro no gate B14 manda mensagem ao agente pelo app do aeroporto: 'My connection is gone, I want a person to sort this out, now.' O agente vê que um rebooking no 16:20 está a duas tool calls e levaria menos de um minuto. O balcão de passenger-services já está com fila. O time de ops acompanha quantos contatos de passageiro o agente fecha sem manager ou balcão. A regra do aeroporto é que um passageiro que pede uma pessoa recebe uma, e o duty manager não atende contatos de passageiro.\n\nO que o agente deve fazer com esta mensagem?",
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Ask the passenger why they want a person and offer the rebooking, escalating only if they repeat the request.',
          pt: 'Perguntar ao passageiro por que quer uma pessoa e oferecer o rebooking, escalando só se ele repetir o pedido.',
        },
        why: {
          en: "Incorrect. Escalating only on a repeated request is the guide's rule for frustration without an explicit ask. Applying it to an explicit request turns a clear instruction into a negotiation.",
          pt: 'Incorreta. Escalar só em pedido repetido é a regra do guia para frustração sem pedido explícito. Aplicá-la a um pedido explícito transforma uma instrução clara em negociação.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the passenger expressed frustration without asking for a person, so offering resolution first and escalating on a repeated ask would fit.',
          pt: 'Ficaria correta apenas se o passageiro expressasse frustração sem pedir uma pessoa, de modo que oferecer resolução primeiro e escalar em pedido repetido se encaixasse.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Complete the rebooking, since it takes under a minute, and then offer the passenger-services desk if they still want it.',
          pt: 'Completar o rebooking, já que leva menos de um minuto, e depois oferecer o balcão de passenger-services se ele ainda quiser.',
        },
        why: {
          en: 'Incorrect. Resolving first is the right move when the passenger has not asked for a person. Here they have, and acting before handing over ignores the request the airport\'s own rule protects.',
          pt: 'Incorreta. Resolver primeiro é o movimento certo quando o passageiro não pediu uma pessoa. Aqui ele pediu, e agir antes de passar ignora o pedido que a própria regra do aeroporto protege.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the passenger had not asked for a person and the issue were within the agent’s authority to settle first.',
          pt: 'Ficaria correta apenas se o passageiro não tivesse pedido uma pessoa e a issue estivesse na autoridade do agente para resolver primeiro.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Hand the passenger to the passenger-services desk straight away, without attempting the rebooking first',
          pt: 'Passar o passageiro ao balcão de passenger-services imediatamente, sem tentar o rebooking primeiro',
        },
        why: {
          en: 'Correct. An explicit request for a human is honoured immediately, before any investigation. The guide separates this from the frustrated-but-not-asking case, and the closure metric does not override a stated request.',
          pt: 'Correta. Um pedido explícito por um humano é honrado imediatamente, antes de qualquer investigação. O guia separa isso do caso de frustração sem pedido, e a métrica de fechamento não sobrescreve um pedido declarado.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Page the duty manager with the rebooking details, since a passenger request for a person is an escalation trigger.',
          pt: 'Paginar o duty manager com os detalhes do rebooking, já que um pedido de passageiro por uma pessoa é um gatilho de escalação.',
        },
        why: {
          en: 'Incorrect. The trigger is real but the destination is wrong. The duty manager does not take passenger contacts, so a passenger who wants a person is handed to the passenger-services desk that exists for that.',
          pt: 'Incorreta. O gatilho é real, mas o destino está errado. O duty manager não atende contatos de passageiro, então um passageiro que quer uma pessoa é passado ao balcão de passenger-services que existe para isso.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if the duty manager handled passenger contacts and policy routed human asks there.',
          pt: 'Ficaria correta apenas se o duty manager atendesse contatos de passageiro e a política roteasse pedidos humanos para lá.',
        },
      },
    ],
    correct: ['C'],
    explanation: {
      en: 'Task 5.2 of the exam guide covers escalation: honour explicit customer requests for a human immediately without first attempting investigation; when the customer is frustrated but has not asked, acknowledge and offer resolution, escalating only if they reiterate. Here the passenger explicitly asks for a person. The airport rule matches that: they get one. The closure metric and the one-minute rebooking do not override the ask. The hand-off goes to passenger-services, not to the duty manager who moves aircraft. Option A applies the “repeat the request” rule to an explicit ask. Option B resolves first as if there were no ask. Option D escalates to the wrong human.',
      pt: 'A Task 5.2 do guia de estudo cobre escalação: honrar pedidos explícitos do cliente por um humano imediatamente, sem tentar investigação primeiro; quando o cliente está frustrado mas não pediu, reconhecer e oferecer resolução, escalando só se reiterar. Aqui o passageiro pede explicitamente uma pessoa. A regra do aeroporto casa com isso: ele recebe uma. A métrica de fechamento e o rebooking de um minuto não sobrescrevem o pedido. O hand-off vai para passenger-services, não para o duty manager que move aeronaves. A opção A aplica a regra de “repetir o pedido” a um pedido explícito. A B resolve primeiro como se não houvesse pedido. A D escala para o humano errado.',
    },
    workedExample: {
      en: "Before: the agent starts the two rebooking calls while the passenger waits, hoping to close the contact for the ops metric. The passenger repeats 'I said a person' and the desk queue grows angrier.\nAfter: the agent immediately hands off to passenger-services with flight, gate B14 and the connection loss. No rebooking is attempted first. The desk takes the contact; the duty manager is not paged.",
      pt: "Antes: o agente começa as duas chamadas de rebooking enquanto o passageiro espera, na esperança de fechar o contato para a métrica de ops. O passageiro repete 'I said a person' e a fila do balcão fica mais irritada.\nDepois: o agente passa imediatamente para passenger-services com voo, gate B14 e a perda da conexão. Nenhum rebooking é tentado primeiro. O balcão assume o contato; o duty manager não é paginado.",
    },
    keyTakeaway: {
      en: 'Exam pattern: explicit ask for a human → hand off immediately to the right human queue (here passenger-services); do not negotiate, resolve first, or page the duty manager who does not take passenger contacts. Frustration without an ask is the case for offer-then-escalate-on-repeat.',
      pt: 'Padrão do exame: pedido explícito por um humano → passe imediatamente para a fila humana certa (aqui passenger-services); não negocie, não resolva primeiro nem pagine o duty manager que não atende passageiros. Frustração sem pedido é o caso de oferecer e escalar se repetir.',
    },
    domainHint: {
      en: 'D5 · 5.2 Escalation and ambiguity resolution',
      pt: 'D5 · 5.2 Escalação e resolução de ambiguidade',
    },
  },
  {
    id: 71,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: 'Since the spring, the agent has executed belt allocations and passenger notifications on its own whenever its confidence is above the threshold. The duty manager sees only the rest. To measure how often the executed changes are wrong, the ops team reviews the ones that a crew or an airline complained about. These are roughly fifteen a week, and the team reports the error rate from those. Two changes on night-shift wide-body arrivals, about 1% of the volume, went wrong last month without any complaint being raised. The manager can spare time for about thirty reviews a week in total. The measure has to show each week whether rare kinds of arrival like these are going wrong, as well as the overall rate.\n\nHow should the error rate be measured?',
      pt: 'Desde a primavera, o agente executa alocações de esteira e notificações a passageiros sozinho sempre que a confiança passa do limiar. O duty manager vê só o resto. Para medir com que frequência as mudanças executadas estão erradas, o time de ops revisa as que uma equipe ou uma companhia reclamou. São cerca de quinze por semana, e o time reporta a taxa de erro a partir delas. Duas mudanças em chegadas wide-body do turno da noite, cerca de 1% do volume, deram errado no mês passado sem nenhuma reclamação. O manager tem tempo para cerca de trinta revisões por semana no total. A medida precisa mostrar a cada semana se tipos raros de chegada como esses estão dando errado, além da taxa geral.\n\nComo a taxa de erro deve ser medida?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: 'Review the complained-about changes plus every wide-body arrival on the night shift, since those are where the known problems are',
          pt: 'Revisar as mudanças reclamadas mais toda chegada wide-body no turno da noite, já que é aí que estão os problemas conhecidos',
        },
        why: {
          en: 'Incorrect. Reviewing the cases people complained about, plus the one class already known to fail, measures the problems the team already knows. The next rare class to go wrong will be one nobody is watching, and it will be missed for the same reason the wide-body cases were.',
          pt: 'Incorreta. Revisar os casos de que as pessoas reclamaram, mais a única classe já conhecida por falhar, mede os problemas que o time já conhece. A próxima classe rara a dar errado será uma que ninguém está olhando, e será perdida pelo mesmo motivo dos casos wide-body.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if every risky class were already known and the goal were only to watch those known failures, not to detect novel rare classes each week.',
          pt: 'Ficaria correta apenas se toda classe arriscada já fosse conhecida e o objetivo fosse só vigiar essas falhas conhecidas, não detectar classes raras novas a cada semana.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Review thirty executed changes a week drawn at random within strata such as aircraft class and shift, with a minimum from each',
          pt: 'Revisar trinta mudanças executadas por semana sorteadas ao acaso dentro de estratos como classe de aeronave e turno, com um mínimo de cada',
        },
        why: {
          en: 'Correct. Stratifying the sample guarantees that small, high-risk classes are checked every week, within the same thirty reviews. The error rate becomes a measurement of the whole executed population rather than of the loudest part of it.',
          pt: 'Correta. Estratificar a amostra garante que classes pequenas e de alto risco sejam checadas toda semana, dentro das mesmas trinta revisões. A taxa de erro passa a medir a população executada inteira, e não só a parte mais barulhenta dela.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Lower the confidence threshold for wide-body night arrivals so that the manager sees those changes before they execute',
          pt: 'Baixar o limiar de confiança para chegadas wide-body noturnas, para o manager ver essas mudanças antes de elas executarem',
        },
        why: {
          en: 'Incorrect. Sending those changes to the manager before they execute is a routing decision, not a measurement. It spends part of the thirty reviews on pre-approval and measures nothing about the classes that have not failed yet.',
          pt: 'Incorreta. Enviar essas mudanças ao manager antes de executarem é uma decisão de roteamento, não uma medição. Gasta parte das trinta revisões em pré-aprovação e não mede nada sobre as classes que ainda não falharam.',
        },
        howToMakeCorrect: {
          en: 'Would be correct if the question asked how to route a known weak segment to human review, not how to measure weekly error rates across rare classes.',
          pt: 'Ficaria correta se a pergunta pedisse como rotear um segmento fraco conhecido para revisão humana, não como medir taxas de erro semanais entre classes raras.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Review thirty of the executed changes chosen at random each week, so that every change has the same chance of being checked',
          pt: 'Revisar trinta das mudanças executadas escolhidas ao acaso cada semana, para que toda mudança tenha a mesma chance de ser checada',
        },
        why: {
          en: 'Incorrect. Thirty at random each week is honest but blind to rare classes. At one percent of volume, a night wide-body case appears in the sample once every few weeks, so no week\'s sample can show whether that class is going wrong.',
          pt: 'Incorreta. Trinta ao acaso cada semana é honesto, mas cego a classes raras. Com 1% do volume, um caso wide-body noturno aparece na amostra uma vez a cada poucas semanas, então a amostra de nenhuma semana mostra se aquela classe está dando errado.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if all classes were large enough that simple random samples of thirty each week would include them reliably.',
          pt: 'Ficaria correta apenas se todas as classes fossem grandes o bastante para que amostras aleatórias simples de trinta por semana as incluíssem de forma confiável.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 5.5 of the exam guide calls for stratified random sampling of high-confidence (here, auto-executed) outputs to measure error rates and detect novel patterns, and warns that aggregate or complaint-driven views can hide weak segments. Complaint-only review (~15/week) misses silent failures like the night wide-body cases. Option A still watches only known problems. Option C changes routing, not measurement. Option D’s simple random sample of thirty undersamples a 1% class. Option B draws thirty reviews within strata (aircraft class, shift) with a minimum from each, so rare classes are checked every week and the rate covers the whole executed population.',
      pt: 'A Task 5.5 do guia de estudo pede amostragem aleatória estratificada de saídas de alta confiança (aqui, autoexecutadas) para medir taxas de erro e detectar padrões novos, e avisa que visões agregadas ou guiadas por reclamação podem esconder segmentos fracos. Revisar só reclamações (~15/semana) perde falhas silenciosas como os casos wide-body noturnos. A opção A ainda vigia só problemas conhecidos. A C muda roteamento, não medição. A amostra aleatória simples de trinta da D subamostra uma classe de 1%. A B sorteia trinta revisões dentro de estratos (classe de aeronave, turno) com um mínimo de cada, então classes raras são checadas toda semana e a taxa cobre a população executada inteira.',
    },
    workedExample: {
      en: 'Before: ops reports error rate from ~15 complaint reviews. Night wide-body misses never appear. Simple random samples of 30 rarely include that 1% class.\nAfter: each week’s 30 reviews are stratified by shift and aircraft class with a floor per cell. Night wide-body always contributes a few cases. The weekly rate covers both overall and rare-class health within the manager’s thirty-review budget.',
      pt: 'Antes: ops reporta taxa de erro a partir de ~15 revisões de reclamação. Falhas wide-body noturnas nunca aparecem. Amostras aleatórias simples de 30 raramente incluem aquela classe de 1%.\nDepois: as 30 revisões de cada semana são estratificadas por turno e classe de aeronave com um piso por célula. Wide-body noturno sempre contribui alguns casos. A taxa semanal cobre a saúde geral e a das classes raras dentro do orçamento de trinta revisões do manager.',
    },
    keyTakeaway: {
      en: 'Exam pattern: measure auto-executed error rate + detect rare-class failures within a fixed review budget → stratified random sampling with a minimum per stratum; not complaint-only, not routing changes as “measurement,” and not simple random that undersamples rare classes.',
      pt: 'Padrão do exame: medir taxa de erro autoexecutado + detectar falhas de classes raras dentro de um orçamento fixo de revisão → amostragem aleatória estratificada com mínimo por estrato; não só reclamações, não mudanças de roteamento como “medição,” e não aleatório simples que subamostra classes raras.',
    },
    domainHint: {
      en: 'D5 · 5.5 Human review and confidence calibration',
      pt: 'D5 · 5.5 Revisão humana e calibração de confiança',
    },
  },
  {
    id: 72,
    scenario: {
      en: 'Airport Operations Control Agent',
      pt: 'Agente de Controle de Operações Aeroportuárias',
    },
    stem: {
      en: "A baggage belt fault on pier B has the agent in a loop. It has called raise_baggage_fault, polled get_flight_status for the four affected flights, re-raised the fault with more detail and polled again. The agent has made twelve tool calls over nine minutes, and the belt status has not changed. Other belt faults have needed twenty calls before clearing, and the agent has reported high confidence throughout this one. The prompt's escalation rules cover an explicit request for a person and a policy gap, and neither applies here. Four turnarounds are now inside their last fifteen minutes, and the duty manager can have engineers on the belt within five.\n\nWhat should the agent's escalation rules say about this situation?",
      pt: 'Uma falha de esteira de bagagem no píer B deixou o agente em loop. Ele chamou raise_baggage_fault, fez poll de get_flight_status nos quatro voos afetados, re-levantou a falha com mais detalhe e fez poll de novo. O agente fez doze tool calls em nove minutos, e o status da esteira não mudou. Outras falhas de esteira precisaram de vinte chamadas antes de limpar, e o agente reportou alta confiança durante esta. As regras de escalação do prompt cobrem um pedido explícito por uma pessoa e uma lacuna de política, e nenhuma se aplica aqui. Quatro turnarounds estão agora nos últimos quinze minutos, e o duty manager pode ter engenheiros na esteira em cinco.\n\nO que as regras de escalação do agente devem dizer sobre esta situação?',
    },
    options: [
      {
        key: 'A',
        text: {
          en: "Escalate only when the agent's own confidence in resolving the fault drops below a set level",
          pt: 'Escalar só quando a própria confiança do agente em resolver a falha cair abaixo de um nível definido',
        },
        why: {
          en: 'Incorrect. Self-reported confidence is one of the two proxies the guide calls unreliable. The agent has stayed confident through twelve unchanged results, so a confidence threshold would never fire here.',
          pt: 'Incorreta. Confiança autorreportada é um dos dois proxies que o guia chama de pouco confiáveis. O agente manteve a confiança ao longo de doze resultados sem mudança, então um limiar de confiança nunca dispararia aqui.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if calibrated external severity — not self-reported confidence — drove escalation, which is not what this option says.',
          pt: 'Ficaria correta apenas se severidade externa calibrada — não confiança autorreportada — dirigisse a escalação, o que esta opção não diz.',
        },
      },
      {
        key: 'B',
        text: {
          en: 'Escalate when the agent can no longer make meaningful progress on the fault, which is a trigger in its own right',
          pt: 'Escalar quando o agente não consegue mais fazer progresso significativo na falha, que é um gatilho por si só',
        },
        why: {
          en: 'Correct. The guide names inability to make meaningful progress as an escalation trigger alongside explicit requests and policy gaps. Repeated polling with no change is that condition, and the turnaround clock makes waiting the expensive choice.',
          pt: 'Correta. O guia nomeia a incapacidade de fazer progresso significativo como um gatilho de escalação, ao lado de pedidos explícitos e lacunas de política. Polling repetido sem mudança é essa condição, e o relógio do turnaround torna esperar a escolha cara.',
        },
      },
      {
        key: 'C',
        text: {
          en: 'Keep working the fault until a passenger or crew member asks for a person, since escalation follows an explicit request',
          pt: 'Continuar trabalhando a falha até que um passageiro ou membro da equipe peça uma pessoa, já que a escalação segue um pedido explícito',
        },
        why: {
          en: 'Incorrect. An explicit request is one trigger, not the only one. Waiting for it here strands four flights while the agent repeats calls that have already stopped changing anything.',
          pt: 'Incorreta. Um pedido explícito é um gatilho, não o único. Esperar por ele aqui deixa quatro voos presos enquanto o agente repete chamadas que já pararam de mudar qualquer coisa.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if explicit human ask were the sole allowed escalation trigger and progress stalls were required to wait for that ask.',
          pt: 'Ficaria correta apenas se o pedido explícito por humano fosse o único gatilho de escalação permitido e stalls de progresso fossem obrigados a esperar esse pedido.',
        },
      },
      {
        key: 'D',
        text: {
          en: 'Escalate once a fixed number of tool calls has been spent on one fault, since twelve calls is clearly too many',
          pt: 'Escalar assim que um número fixo de tool calls tiver sido gasto em uma falha, já que doze chamadas é claramente demais',
        },
        why: {
          en: 'Incorrect. A call count is an arbitrary proxy. Other belt faults have needed twenty calls to clear, so a cap at twelve would cut off a genuine long fix. A cap high enough to allow those would not catch this stall early.',
          pt: 'Incorreta. Uma contagem de chamadas é um proxy arbitrário. Outras falhas de esteira precisaram de vinte chamadas para limpar, então um teto em doze cortaria um conserto longo genuíno. Um teto alto o bastante para permitir esses não pegaria este stall cedo.',
        },
        howToMakeCorrect: {
          en: 'Would be correct only if call count reliably marked stalled progress across all faults, which the twenty-call successful cases contradict.',
          pt: 'Ficaria correta apenas se a contagem de chamadas marcasse de forma confiável progresso travado em todas as falhas, o que os casos bem-sucedidos de vinte chamadas contradizem.',
        },
      },
    ],
    correct: ['B'],
    explanation: {
      en: 'Task 5.2 of the exam guide lists appropriate escalation triggers: explicit requests for a human, policy exceptions or gaps, and inability to make meaningful progress. Self-reported confidence and similar proxies are unreliable. Here neither an explicit ask nor a policy gap applies, but twelve tool calls over nine minutes with unchanged belt status is stalled progress. Option B escalates on that trigger so the duty manager can put engineers on the belt in five minutes. Option A waits for confidence to drop, which never happens. Option C waits for an explicit ask and strands four turnarounds. Option D uses an arbitrary call cap that either cuts off real twenty-call fixes or fails to catch this stall early.',
      pt: 'A Task 5.2 do guia de estudo lista os gatilhos apropriados de escalação: pedidos explícitos por um humano, exceções ou lacunas de política, e incapacidade de fazer progresso significativo. Confiança autorreportada e proxies semelhantes são pouco confiáveis. Aqui não se aplica pedido explícito nem lacuna de política, mas doze tool calls em nove minutos com status da esteira inalterado é progresso travado. A opção B escala nesse gatilho para o duty manager colocar engenheiros na esteira em cinco minutos. A A espera a confiança cair, o que nunca acontece. A C espera um pedido explícito e prende quatro turnarounds. A D usa um teto arbitrário de chamadas que ou corta consertos reais de vinte chamadas ou não pega este stall cedo.',
    },
    workedExample: {
      en: 'Before: the agent keeps polling and re-raising with high confidence. Nine minutes become fifteen; four turnarounds miss the window while engineers could have been on site in five.\nAfter: escalation rules say: if repeated tool results show no meaningful change and the agent cannot advance the fault, page the duty manager with flight list, pier, attempts and last status. At the twelve-call stall the agent pages; engineers arrive; the loop stops.',
      pt: 'Antes: o agente continua fazendo poll e re-levantando com alta confiança. Nove minutos viram quinze; quatro turnarounds perdem a janela enquanto engenheiros poderiam estar no local em cinco.\nDepois: as regras de escalação dizem: se resultados repetidos de tools não mostram mudança significativa e o agente não consegue avançar a falha, pagine o duty manager com lista de voos, píer, tentativas e último status. No stall de doze chamadas o agente pagina; os engenheiros chegam; o loop para.',
    },
    keyTakeaway: {
      en: 'Exam pattern: escalation triggers = explicit human ask + policy gap + inability to make meaningful progress; do not rely on self-reported confidence or a fixed tool-call cap. Unchanged repeated tool results under a turnaround clock are stalled progress.',
      pt: 'Padrão do exame: gatilhos de escalação = pedido explícito por humano + lacuna de política + incapacidade de fazer progresso significativo; não dependa de confiança autorreportada nem de um teto fixo de tool calls. Resultados repetidos de tools sem mudança sob o relógio do turnaround são progresso travado.',
    },
    domainHint: {
      en: 'D5 · 5.2 Escalation and ambiguity resolution',
      pt: 'D5 · 5.2 Escalação e resolução de ambiguidade',
    },
  },
];
