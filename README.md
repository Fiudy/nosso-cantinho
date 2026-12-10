# Nosso Cantinho ♡

Saúde a dois, com leveza. Aplicação web/PWA 100% mobile-first para receitas saudáveis, hidratação individual e organização compartilhada do casal.

## Direção do produto
- Dois logins independentes: Guilherme e Ana Bia, cada um com e-mail/senha e dados privados.
- Um espaço compartilhado do casal, ativado somente por convite consentido.
- Receitas com fotografias reais; pixel art apenas em avatares e detalhes pontuais. Não é um jogo.
- Animações suaves, úteis e discretas, respeitando `prefers-reduced-motion`.

## Stack
Next.js 15 · React 19 · TypeScript · Supabase Auth/Postgres/Realtime · Vercel · PWA · Web Push VAPID.

## Desenvolvimento
```bash
cp .env.example .env.local
npm install
npm run dev
```

Configure as variáveis do Supabase em `.env.local`. Nunca exponha `service_role` ou a chave privada VAPID no navegador.

## Documentação
- `docs/BRIEF.md`: briefing oficial e princípios do produto.
- `docs/SCREENS.md`: mapa de telas e estado de implementação.
- `supabase/migrations`: esquema inicial do banco e políticas RLS.

## Estado
A primeira entrega é um protótipo navegável. Autenticação, pareamento, persistência, push e integrações externas precisam ser testados e configurados antes de produção.