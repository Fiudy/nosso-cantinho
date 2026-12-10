# Push notifications — setup

A implementação é opt-in: nenhum lembrete é enviado antes de a pessoa autorizar as notificações no navegador e ativar o dispositivo no perfil.

## 1. Aplicar migrações

Execute as migrações `0001` a `0004` no projeto Supabase, nesta ordem. A migração 0004 cria o registro de entregas e o fuso horário por perfil.

## 2. Gerar chaves VAPID

No terminal, execute:

```bash
npx web-push generate-vapid-keys
```

Configure no ambiente de produção da Vercel:
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` — chave pública; pode ser exposta ao navegador.
- `VAPID_PRIVATE_KEY` — segredo; somente servidor.
- `VAPID_SUBJECT` — contato válido, por exemplo `mailto:seu-email@example.com`.
- `SUPABASE_SERVICE_ROLE_KEY` — segredo de servidor; nunca usar no cliente.
- `CRON_SECRET` — segredo aleatório longo para proteger o endpoint agendado.

Configure também as variáveis públicas do Supabase.

## 3. Ativar o agendamento no Supabase

O disparo recorrente usa Supabase Cron, não Vercel Cron. Isso evita depender da frequência permitida pelo plano da Vercel. No SQL Editor do Supabase, habilite as extensões `pg_cron`, `pg_net` e `supabase_vault` se ainda não estiverem habilitadas.

Guarde a URL de produção e o mesmo `CRON_SECRET` usado na Vercel no Vault:

```sql
select vault.create_secret('https://SEU-DOMINIO.vercel.app', 'app_base_url');
select vault.create_secret('COLOQUE_AQUI_O_MESMO_CRON_SECRET', 'cron_secret');
```

Agende a verificação a cada 30 minutos:

```sql
select cron.schedule(
  'nosso-cantinho-hydration-reminders',
  '*/30 * * * *',
  $$
  select net.http_get(
    url := (
      select decrypted_secret
      from vault.decrypted_secrets
      where name = 'app_base_url'
    ) || '/api/cron/hydration-reminders',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (
        select decrypted_secret
        from vault.decrypted_secrets
        where name = 'cron_secret'
      )
    )
  );
  $$
);
```

O endpoint só envia em quatro janelas locais (10h, 13h, 16h e 19h), respeita o horário silencioso, não envia após a meta diária e usa uma chave única por janela para evitar duplicidade. O padrão de fuso horário é `America/Bahia`.

## 4. Testar

1. Publique em HTTPS.
2. Entre com uma conta autenticada.
3. Abra Perfil e ative as notificações neste dispositivo.
4. Confirme que uma linha foi criada em `push_subscriptions`.
5. Teste manualmente o endpoint GET com o header `Authorization: Bearer CRON_SECRET`.
6. Confira `push_delivery_log` e os logs da função.

## Privacidade e limites

- Cada assinatura pertence a uma conta autenticada.
- A pessoa precisa autorizar as notificações.
- O cron limita os lembretes a quatro janelas diárias e respeita horário silencioso.
- O histórico de água é consultado apenas no servidor para calcular o lembrete individual.
- Não são enviados dados de hidratação de uma pessoa para a outra.
- Se um provedor retornar 404/410, a assinatura daquele dispositivo é removida.
