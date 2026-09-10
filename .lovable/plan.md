# Plano: unir dobra 4 (atendimento móvel) e dobra 5 (cobertura geográfica)

## Objetivo
Transformar as duas seções separadas — atendimento móvel e cobertura geográfica — em uma única seção contínua, sem espaçamento excessivo entre os conteúdos e dentro de um mesmo fundo/container.

## Alterações no `src/routes/index.tsx`

1. **Criar uma seção combinada** (`MobileAndCoverage`) que substitui as chamadas individuais de `<Mobile />` e `<Coverage />` no componente `Landing`.
2. **Manter o ID de âncora** `id="cobertura"` na seção combinada para preservar a navegação do header.
3. **Fundo unificado**: usar `bg-secondary` como base da seção combinada, já que a cobertura geográfica ocupa a maior parte do conteúdo e o atendimento móvel será um destaque introdutório dentro dessa mesma seção.
4. **Container único**: envolver atendimento móvel e cobertura dentro de um único `max-w-6xl px-4 mx-auto`, removendo o espaçamento vertical duplicado (`py-20 lg:py-28` em ambos).
5. **Reduzir o espaçamento entre os conteúdos**: substituir os grandes paddings internos por um único padding na seção combinada e um gap menor entre o bloco de atendimento móvel e o bloco de cobertura.
6. **Preservar componentes internos**: manter o texto do atendimento móvel (título, parágrafo, itens e CTA) e todo o conteúdo de cobertura (cidades, bairros, aviso de divisa e botão de checagem).
7. **Preservar animações**: manter os envoltórios `<Reveal>` nos títulos, cards e itens.
8. **Ajustar responsividade**: manter o layout `lg:grid-cols-2` do atendimento móvel e o grid `lg:grid-cols-2` da cobertura dentro da seção combinada.
9. **Remover componentes separados**: após a fusão, remover as funções `Mobile()` e `Coverage()` independentes, deixando apenas a seção combinada.

## Verificação
- Rodar `typecheck` para garantir que a refatoração não quebrou tipos.
- Verificar visualmente no preview que não há linha divisória ou espaçamento grande entre atendimento móvel e cobertura.
- Confirmar que a âncora "Cobertura" no header ainda rola corretamente para a seção combinada.
