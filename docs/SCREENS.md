# Mapa de telas · Nosso Cantinho

A navegação mantém a interface aprovada: creme e vinho, arte do casal, ícones da marca, barra móvel e menu lateral no desktop.

| Rota | Tela | Fonte atual |
|---|---|---|
| `/` | Início e atalhos | Resumo de água da sessão e catálogo inicial |
| `/login` e `/cadastro` | Contas individuais | Supabase Auth existente; boas-vindas só após sessão confirmada |
| `/receitas` e `/receitas/[slug]` | Catálogo, detalhes e preparo | Catálogo interno e TheMealDB, quando disponível |
| `/favoritos` | Receitas salvas | Neste navegador |
| `/planejamento` | Almoço e jantar por dia, navegação semanal | Rascunho neste navegador; sem sincronização |
| `/alimentos` | Consulta por nome ou código de barras | USDA FoodData Central (quando configurado) e Open Food Facts |
| `/agua` | Consumo e registro de água | Registros individuais da sessão |
| `/agua/historico` | Histórico pessoal de sete dias | Logs individuais da sessão |
| `/agua/meta` | Ajuste da meta de hidratação | Conta individual; sem prescrição automática |
| `/compras` | Lista de compras | Espaço do casal no backend existente |
| `/casal` | Convite e conexão dos perfis | Fluxo Supabase já existente |
| `/casal/progresso` | Refeições e compras compartilhadas | Contagens do espaço após conectar as duas contas; nunca inclui consumo de água |
| `/notificacoes` e `/dispositivos` | Lembretes e dispositivos | Web Push/VAPID existente; lista usa apenas metadados da conta |
| `/preferencias` | Estilo, restrições e ingredientes preferidos | Conta individual |
| `/privacidade` | Visibilidade e atalhos | Explica o que é individual, compartilhado e local |

## Entrada nas telas novas

- Início e Receitas oferecem Planejamento e Alimentos.
- Água oferece Histórico e Meta em URLs próprias.
- Perfil abre o espaço do casal e Privacidade; o progresso também tem atalho no Início.
- Notificações leva à lista de dispositivos, sem expor chaves ou endereços de push.

Não foram criados projetos Firebase, migrações, segredos ou configurações no backend neste ciclo. Os adaptadores atuais foram preservados. Na próxima etapa, planejar a migração de autenticação, permissões por conta/casal, dados compartilhados e entrega de push antes de remover o provedor antigo. Decidir se os rascunhos locais serão importados ou continuarão locais.

## Verificação esperada

URLs diretas e 404; quatro larguras (320, 390, 430 e 1440 px); agenda que sobrevive ao recarregamento; busca por nome e código, inclusive fonte não configurada; fluxo sem sessão; histórico, meta, progresso e dispositivos com sessão de teste. Esses testes não representam validação de duas contas reais ou entrega de push num iPhone.
