# Nosso Cantinho — refatoração visual

## Referência e decisões

A prancha aprovada é a fonte do vinho, creme, pêssego e sálvia, das ilustrações do casal e dos ícones. As imagens são recortadas da arte fornecida e são arquivos independentes; títulos, links, botões e formulários são HTML real. Pixel art fica restrito aos detalhes do produto. Não reproduzimos o relógio, a bateria ou a moldura do celular.

- **Tipo:** Nunito do projeto, títulos responsivos, corpo de 15–16 px e texto auxiliar de 13–14 px nos componentes revisados. Campos mantêm 16 px em mobile.
- **Layout:** navegação inferior no mobile e lateral a partir de 800 px; largura útil maior no desktop e leitura contida nos detalhes. A barra inferior respeita a área segura.
- **Estados:** vazios explicam por que não há dados; avisos curtos indicam o que fazer; botões têm rótulos e foco visível. Os dados do par continuam privados.
- **Motion:** boas-vindas em HTML/CSS, com arte, entrada e revelação do nome. Só dispara se o Supabase confirmar a sessão. Dá para pular; encerra sozinha em até 2,4 s; a mídia de movimento reduzido elimina a animação. Não há player, vídeo, áudio ou projeto paralelo no Framer.
- **Rotas:** /, /receitas, /receitas/[slug], /favoritos, /agua, /compras, /perfil, /preferencias, /notificacoes, /login e /cadastro. URLs inválidas têm página 404; links de push que usam ?tab=water ainda chegam em /agua. Login e cadastro não são indexáveis.
- **PWA:** o ícone original do briefing aparece no manifesto e nas notificações. O worker continua usando a inscrição existente; nenhuma chave ou regra de acesso foi alterada.

## Critérios da revisão

| # | Critério | Verificação |
|---|---|---|
| 1 | Rotas e metadados | Abrir os 11 caminhos, verificar 404 e destino legado. |
| 2 | Responsividade | Conferir 320, 390, 430 e 1440 px sem rolagem horizontal. |
| 3 | Identidade e performance | Confirmar sprites, ícones de marca, ilustrações leves e ausência de arquivos quebrados. |
| 4 | Navegação | Entrar no detalhe, atualizar e voltar pelo navegador. |
| 5 | Receitas | Salvar, abrir Favoritos, trocar porções e acessar ingredientes/preparo. |
| 6 | Estados e texto | Água sem sessão não registra; atalho abre notificações corretamente. |
| 7 | Formulários | Login/cadastro em URLs distintas, campos rotulados e controle de senha acessível. |
| 8 | Erro de autenticação | Senha recusada mantém a pessoa no formulário com explicação. |
| 9 | Sucesso e animação | Sessão confirmada exibe a cena do casal, sem vídeo, com continuação imediata. |
| 10 | Inclusão e estabilidade | Movimento reduzido elimina animação; fluxo termina sem erros de JavaScript. |

**Limite da homologação:** o login bem-sucedido e o erro de credenciais são exercitados com respostas controladas do Supabase. A entrega visual não comprova e-mail de cadastro, notificações em iPhone físico, sincronização de compras ou pareamento entre as duas contas em produção.

## Referências de revisão

- Impeccable e Design Taste: hierarquia, contraste, movimento e remoção de elementos genéricos, respeitando o briefing.
- Bencium Impact e Innovative/Controlled UX: entrada memorável sem atrasar a rotina; identidade e ações principais previsíveis.
- Bencium Code Conventions, UX Copy e Bencium Typography: módulos separados, mensagens de erro acionáveis, hierarquia e tamanhos consistentes.
- Bencium AEO: títulos coerentes por rota e exclusão de autenticação da indexação, sem inserir marcação promocional indevida.
- Design Critique, Design Handoff e UI UX Pro Max: auditoria móvel e desktop, estados, rotas, espaçamento, tokens e entrega documentada.
- Find Skills orientou a busca de equivalentes públicos; as cópias particulares do Windows não foram usadas. Framer Academy serviu de referência para transições responsivas e movimento reduzido; o app permanece em Next.js/Vercel.
