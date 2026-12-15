# Boas-vindas ao Nosso Cantinho

A cena aparece somente após a autenticação autorizada, mantém o fluxo de entrada e o onboarding de Água existentes. Usa o atlas WebP já presente e uma sequência de cinco poses. Não exige vídeo, áudio, nem biblioteca adicional. O botão "Ir para o início" fica visível do primeiro quadro em diante. Escape também avança; o temporizador de 2,85 segundos é cancelado ao interagir ou em modo de movimento reduzido.

Verificação: lint, TypeScript, build de produção e 46 testes Node sem emulador. Fluxo de login testado em Chromium a 320 × 568, 390 × 844 e 1440 × 900 usando autenticação simulada: senha incorreta sem cena, foco após sucesso, poses, avanço automático e manual, Escape e movimento reduzido. Sem alteração de credenciais, autorização ou dados no Firebase. Safari no iPhone e login com conta real não foram testados nesta rodada.
