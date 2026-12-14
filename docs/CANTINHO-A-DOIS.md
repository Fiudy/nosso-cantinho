# Hidratação a dois e catálogo

- O card Meu par mostra apenas o volume total de hoje, no horário de Salvador, depois que os dois perfis forem conectados por convite.
- Peso, altura, meta, horários e registros detalhados continuam em documentos pessoais. O resumo é publicado pela sessão do próprio titular quando ele usa o app. Até a primeira sincronização do dia, o outro perfil vê “Aguardando o primeiro acesso”, não 0 L.
- A leitura do resumo é por documento, nunca por listagem, limitada ao dia atual e aos membros do mesmo espaço já conectado. Os perfis não podem editar o total do par. Os resumos de dias anteriores ficam inacessíveis no app; os documentos não são apagados automaticamente.
- A Home expõe as quatro receitas autorais e separa a busca por alimentos da TACO. A busca TACO é real e atribuída à fonte; não inventa receitas, calorias, porções ou resultados no caso de falha da API.

## Ativação
1. Rode `npm run test:firebase` sem apontar para o projeto de produção.
2. Compare e publique as regras aditivas no banco `(default)` de `nosso-cantinho-55cfb`, preservando as regras existentes.
3. Defina `NEXT_PUBLIC_COUPLE_WATER_ENABLED=true` na produção Vercel e faça novo build. A flag é intencionalmente desligada por padrão.
4. Valide dois perfis já conectados: inclusão, edição e remoção de registro no dia; o par acompanha o total e não recebe meta ou medidas. Repita com navegador deslogado e sem vínculo.
5. Se precisar desativar a UI, desligue a flag e publique novamente. Para suspender também o acesso aos resumos, reverta somente o bloco novo das regras.
