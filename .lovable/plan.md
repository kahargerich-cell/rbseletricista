# Plano: unir dobra 3 (catálogo de serviços) e dobra 4 (atendimento móvel)

## Objetivo
Transformar as duas seções separadas — catálogo de serviços e modelo de atendimento móvel — em uma única seção contínua, sem espaçamento excessivo entre os conteúdos e dentro de um mesmo fundo/container.

## Alterações no `src/routes/index.tsx`

1. **Criar uma seção combinada** (`ServicesAndMobile`) que substitui as chamadas individuais de `<Services />` e `<Mobile />` no componente `Landing`.
2. **Manter o ID de âncora** `id="servicos"` na seção combinada para preservar a navegação do header.
3. **Fundo unificado**: usar `bg-background` como base da seção combinada, mantendo a consistência com o catálogo. O bloco de atendimento móvel será destacado dentro dessa mesma seção com um card ou painel próprio (sem fundo `bg-primary` quebrando a continuidade).
4. **Container único**: envolver catálogo e atendimento móvel dentro de um único `max-w-6xl px-4 mx-auto`, removendo o espaçamento vertical duplicado (`py-20 lg:py-28` em ambos).
5. **Reduzir o espaçamento entre os conteúdos**: substituir os grandes paddings internos por um único padding na seção combinada e um gap menor entre o grid de serviços e o bloco de atendimento móvel.
6. **Preservar componentes internos**: manter `SectionTitle`, grid de cards de serviços com hover/escala, ícones Lucide, e o conteúdo textual do atendimento móvel (título, parágrafo, itens e CTA).
7. **Preservar animações**: manter os envoltórios `<Reveal>` nos títulos, cards e itens do atendimento móvel.
8. **Ajustar responsividade**: garantir que o grid de serviços continue `sm:grid-cols-2 lg:grid-cols-3` e que o bloco de atendimento móvel continue `lg:grid-cols-2` dentro da seção combinada.
9. **Remover componentes separados**: após a fusão, remover as funções `Services()` e `Mobile()` independentes, deixando apenas a seção combinada.

## Verificação
- Rodar `typecheck` para garantir que a refatoração não quebrou tipos.
- Verificar visualmente no preview que não há linha divisória ou espaçamento grande entre o catálogo e o atendimento móvel.
- Confirmar que a âncora "Serviços" no header ainda rola corretamente para a seção combinada.
