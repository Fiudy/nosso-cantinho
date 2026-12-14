# Acesso e primeira configuração de hidratação

- O login é público. As demais telas mostram apenas a espera até a sessão ser validada. No Firebase, somente contas com o próprio documento de acesso provisionado podem entrar. O cadastro público continua fechado no modo Firebase.
- Os endpoints de receitas, produtos e nutrição também verificam a sessão no servidor. No Firebase, a verificação consulta o próprio documento de acesso no Firestore autenticado com o token do usuário; não usa credencial administrativa.
- Antes de entrar na área principal, cada pessoa define peso, altura e meta. Uma meta anterior aparece como escolha inicial e só muda ao salvar. Para registrar água, a estimativa opcional usa 35 mL/kg como ponto de partida para adultos; não extrapola acima de 100 kg. A altura não entra no cálculo. A meta pode ser definida manualmente e alterada em Água → Meta de hidratação.
- Perfil e meta permanecem no Firestore, legíveis e editáveis somente pelo titular autorizado. Não enviamos peso, altura ou consumo a provedores de alimentos. Registros antigos de água não são alterados.
- Publicação: comparar e salvar a versão das regras em vigor; aplicar primeiro a mudança compatível em `users/{uid}/settings/hydration` no Firebase de produção, então definir `NEXT_PUBLIC_HYDRATION_SETUP_ENABLED=true` na Vercel e republicar. Até lá, o onboarding fica desativado sem bloquear o acesso privado, a alteração de senha ou as consultas. Em caso de reversão, reverter primeiro o frontend. Não importar dados de teste.
- Testes locais (Node 22.18+): `node --test tests/hydration-setup.test.mjs tests/food-access.test.mjs`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:firebase` no projeto demo.

## Escolher a própria senha

Em Perfil → Segurança da conta, confirme a senha atual e digite a nova senha duas vezes. Para trocar as duas, faça o processo uma vez em cada conta. A troca é feita diretamente no Firebase Auth: não depende do e-mail fictício, não recria contas ou muda o UID, e não afeta a outra conta, a dupla ou os registros.
