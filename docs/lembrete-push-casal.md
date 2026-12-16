# Lembrete de água entre o casal

O botão fica no painel existente Nosso espaço, dentro de Água de hoje. O envio é manual. Não há cron, disparo ao ativar nem compartilhamento de meta, histórico, peso ou altura.

## Publicar

- Configure na Vercel, só no ambiente autorizado: `COUPLE_PUSH_FIREBASE_ADMIN_JSON` (credencial dedicada do projeto Firebase, capaz de consultar usuários para validar revogação e de acessar os documentos necessários do Firestore), `COUPLE_PUSH_VAPID_PUBLIC_KEY`, `COUPLE_PUSH_VAPID_PRIVATE_KEY` (par Web Push), `COUPLE_PUSH_VAPID_SUBJECT` (URL HTTPS do aplicativo ou contato `mailto:`). As credenciais privadas são segredos de servidor; nunca use prefixo `NEXT_PUBLIC_` ou copie valores para Git ou chat.
- O projeto do JSON precisa coincidir com `NEXT_PUBLIC_FIREBASE_PROJECT_ID`. Não funciona em configuração de emulador. Não precisa mudar regras do Firestore; inscrições e limites ficam em caminhos sem acesso direto pelo cliente.
- Após o deploy, `GET /api/push/couple` deve devolver `200 ready` sem expor nada além da chave pública. Em ambiente não configurado deve responder `503 unconfigured` e o painel não deve apresentar controles inativos.
- Num iPhone, adicione o app à tela inicial e abra pelo ícone. Cada pessoa escolhe **Receber lembretes neste aparelho** no próprio dispositivo. Em seguida, clique em **Lembrar meu par de beber água** e verifique recebimento com o app do destinatário fora de foco. Teste no sentido inverso e verifique **Silenciar neste aparelho**.

## Restrições

O destinatário vem do vínculo confirmado entre as duas contas, não da requisição. A mensagem tem texto fixo, link para Água e validade de dez minutos. Há uma reserva atômica de um envio por hora por remetente. Aceitação pelo provedor não prova exibição. Uma tentativa com falha no provedor ainda consome o intervalo para não duplicar mensagens já aceitas. Endpoints vencidos são removidos quando o provedor confirma que não existem.
