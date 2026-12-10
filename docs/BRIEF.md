# Nosso Cantinho — Brief oficial

## Visão
Aplicativo web/PWA 100% mobile-first para duas pessoas cuidarem da alimentação e hidratação em conjunto. A experiência deve ser acolhedora, romântica, confortável e simples. **Não é um jogo.**

## Princípios
- Dois logins independentes, com autenticação e senha próprias.
- Espaço do casal compartilhado somente após convite/pareamento consentido.
- Dados individuais: perfil, metas e registros de água, preferências, restrições e notificações.
- Dados compartilhados: planejamento de refeições, lista de compras e receitas salvas em conjunto.
- Fotografias reais de pratos e alimentos sempre que possível.
- Pixel art somente como linguagem complementar: avatares, sprites pequenos, estados vazios e detalhes decorativos. Sem cenário de jogo, moedas, fases ou HUD.
- Animações suaves e discretas; respeitar `prefers-reduced-motion`.
- Incentivar sem culpa, punição ou perda de progresso.

## Identidade visual
- Creme `#FFF7F2`, rosa `#FFB8BE`, coral `#E98F91`, vinho `#6A0D2F`, verde sálvia `#6B8F60`, azul `#A8CDDD`.
- Nunito como tipografia principal; Pixelify Sans apenas em microdetalhes.
- Superfícies claras, cantos arredondados, hierarquia legível, navegação inferior no celular e rail lateral em telas largas.
- Fotografia real para comida; sprites não substituem imagens de pratos.

## Módulos
1. Autenticação e onboarding individual.
2. Convite e pareamento de duas contas.
3. Home personalizada.
4. Exploração, busca, filtros e favoritos de receitas.
5. Detalhe da receita, ingredientes, preparo, porções e nutrição.
6. Planejamento semanal compartilhado.
7. Lista de compras compartilhada.
8. Catálogo e informação nutricional.
9. Hidratação individual, metas, registros, histórico e lembretes.
10. Central de notificações e dispositivos push.
11. Progresso compartilhado com controles de privacidade.
12. Preferências alimentares, restrições, privacidade e segurança.

## Hidratação
Metas configuráveis por pessoa. Cálculos por peso são estimativas informativas, nunca prescrição. Registrar volume em ml, permitir correção/exclusão e considerar fuso horário, sono e pausa de notificações.

## Fontes planejadas
- TACO / RapidAPI TACO BR: validar contrato, cobertura e limites.
- Open Food Facts: produtos industrializados e códigos de barras.
- USDA FoodData Central: complemento nutricional.
- TheMealDB: descoberta/prototipação de receitas; verificar termos para produção.
- Catálogo próprio curado no Supabase.

## Arquitetura e segurança
Next.js + TypeScript, Supabase Auth/Postgres/Storage/Realtime/Edge Functions, Vercel, PWA e Web Push VAPID. Nunca expor service-role ou segredo VAPID no cliente. Push exige consentimento explícito e controles de frequência/horário. RLS em todas as tabelas. Convite de uso único e com expiração. Preferências e hidratação privadas por padrão.

## Estado
Scaffold e protótipo em construção. Integrações, autenticação real, pareamento, persistência, push e deploy dependem de configuração e validação.