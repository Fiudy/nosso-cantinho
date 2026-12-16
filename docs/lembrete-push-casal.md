# Notificações entre o casal

Em Nosso Cantinho (/casal), **Tô com saudade** e **Lembrar de beber água** enviam notificações diferentes. O envio é manual. Não há cron, disparo ao ativar nem compartilhamento de meta, histórico, peso ou altura.

## Publicar

- Configure na Vercel, só no ambiente autorizado: `COUPLE_PUSH_FIREBASE_ADMIN_JSON` (credencial dedicada do projeto Firebase, capaz de consultar usuários para validar revogação e de acessar os documentos necessários do Firestore), `COUPLE_PUSH_VAPID_PUBLIC_KEY`, `COUPLE_PUSH_VAPID_PRIVATE_KEY` (par Web Push), `COUPLE_PUSH_VAPID_SUBJECT` (URL HTTPS do aplicativo ou contato `mailto:`). As credenciais privadas são segredos de servidor; nunca use prefixo `NEXT_PUBLIC_` ou copie valores para Git ou chat.
- O projeto do JSON precisa coincidir com `NEXT_PUBLIC_FIREBASE_PROJECT_ID`. Não funciona em configuração de emulador. Não precisa mudar regras do Firestore; as inscrições ficam em caminhos sem acesso direto pelo cliente.
- Após o deploy, `GET /api/push/couple` deve devolver `200 ready` sem expor nada além da chave pública. Em ambiente não configurado deve responder `503 unconfigured` e o painel não deve apresentar controles inativos.
- Num iPhone, adicione o app à tela inicial e abra pelo ícone. Cada pessoa escolhe **Ativar notificações neste aparelho** no próprio dispositivo. Em seguida, envie um recado de saudade e um lembrete de água. Confira a entrega com o app do destinatário fora de foco e se tocar em cada notificação leva à tela correspondente. Teste no sentido inverso e verifique **Silenciar neste aparelho**.

## Restrições

O destinatário vem do vínculo confirmado entre as duas contas, não da requisição. Os textos são fixos e não mostram informações de conta, progresso de água ou dados privados na tela bloqueada. O lembrete abre Água; o recado abre Nosso Cantinho. Ambos expiram após dez minutos no provedor.

Não há intervalo obrigatório nem envio automático. O botão só evita um segundo toque enquanto a solicitação está sendo processada; ao terminar, fica disponível de novo. Cada envio manual tem uma identificação própria para não substituir o anterior. A aceitação pelo provedor não prova que o aparelho exibiu a mensagem. Endpoints vencidos são removidos quando o provedor confirma que não existem.
