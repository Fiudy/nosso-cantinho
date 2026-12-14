# Firebase no Nosso Cantinho

A implementação usa Firebase Auth (identificador em formato de e-mail e senha, sem confirmação) e Cloud Firestore. O provedor é escolhido na compilação: o padrão continua Supabase, e `NEXT_PUBLIC_DATA_BACKEND=firebase` ativa Firebase apenas no ambiente configurado. Não há chave administrativa nem dados pessoais no código.

## Testar sem acessar produção

Com Node 22+ e Java 21+:

```bash
npm ci
npm run lint
npm run typecheck
npm run test:firebase
```

Para testar o app no browser, inicie `npx firebase emulators:start --project demo-nosso-cantinho --only auth,firestore` e use `.env.local` com as variáveis do bloco Firebase de `.env.example`: backend `firebase`, projeto `demo-nosso-cantinho`, domínio `demo-nosso-cantinho.firebaseapp.com`, chave `demo-key`, um app ID de teste e emuladores `true`. Crie as contas no Auth Emulator e provisione um documento `access/{uid}` com o campo string `name` para cada conta no Firestore Emulator. Produção nunca usa o projeto demo.

## Modelo e acesso

- O Firebase Auth armazena as senhas; não publique credenciais no código. Provisione os dois usuários no console de Auth e crie manualmente um documento `access/{uid}` com campo string `name` para cada um. O cliente só pode consultar o próprio documento, nunca criá-lo ou alterá-lo. Revogar a conta ou retirar seu documento corta o acesso ao Firestore. Não envie confirmações ou redefinições para identificadores fictícios.

- `users/{uid}/settings/*` e `users/{uid}/water/*`: somente a conta autorizada no Firebase pode ler ou gravar seus próprios dados. Hidratação usa timestamp do servidor e volume validado.
- `memberships/{uid}`, `spaces/{id}` e `invites/{code}`: criação e aceite são transações. O código tem 128 bits aleatórios, não pode ser listado, expira após um dia e é consumido ao conectar o segundo perfil.
- `spaces/{id}/shopping` e `spaces/{id}/meals`: apenas os dois membros acessam. Compras e planejamento atualizam em tempo real. Rascunhos locais não são enviados automaticamente.
- Notificações VAPID no modo Firebase não estão ligadas; o modo Supabase mantém sua implementação. O envio precisa de configuração de servidor, agendamento e teste em iPhone. Favoritos permanecem neste navegador.

## Passos de publicação

1. Confirmar o projeto `nosso-cantinho-55cfb`, app Web e destino Preview da Vercel. Comparar e preservar as regras atuais; publicar as regras auditadas apenas no projeto confirmado. Ativar e-mail/senha e registrar os domínios autorizados.
2. Configurar o SDK Web com as variáveis `NEXT_PUBLIC_FIREBASE_*` no Preview (sem emulador). Não usar chave administrativa no cliente.
3. Aplicar as regras, testar os dois logins provisionados e verificar isolamento e integralidade dos dados. Checar se há contas/dados Supabase a importar. Não basta trocar a URL: sessões, identidades e push precisam de plano de migração.
4. Configurar Web Push e executar o teste físico, ou deliberadamente deixá-lo fora do primeiro lançamento. Somente depois ligar o Firebase em produção. Para reverter a seleção, restaurar as variáveis do provedor anterior e redeployar o commit validado; não apagar dados em nenhum provedor.

### Dados reais: Home, hidratação e favoritos

- Água e histórico fecham o dia no horário de Salvador. O titular pode corrigir apenas o volume (a data fica intacta) ou confirmar a exclusão no histórico.
- Favoritos pessoais usam `users/{uid}/favorites/{recipeId}`. Receitas do catálogo usam o slug interno; externas usam o ID do TheMealDB. Sem migração automática de favoritos locais antigos, pois não identificam o titular. O caminho legado continua inalterado.
- Publicação: aplicar primeiro as regras novas e compatíveis com o frontend atual, depois promover o frontend; validar em duas sessões. Reverter o frontend antes das regras, se necessário. A mudança não liga notificações e não altera compras ou refeições.
- Os testes de regras sempre usam `demo-nosso-cantinho`. Teste adicional de fuso: `TZ=Asia/Tokyo node --test tests/hydration-calendar.test.mjs`.
