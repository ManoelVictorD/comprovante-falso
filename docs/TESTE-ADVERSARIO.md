# Teste adversário: Comprovante Falso

Tentativas feitas contra o próprio jogo no nascimento:

- Storage adulterado com JSON quebrado, texto gigante, tipos errados e
  storage que lança erro: sanitização devolve lista segura, sem quebrar.
- Seeds extremas e sequências absurdas no motor: partida sempre jogável,
  pontuação sempre finita.
- Procurar campo para digitar dado de banco: não existe nenhum input na interface,
  coberto por teste.
- Ação segura que libera pela imagem em conversa de golpe: proibida por
  teste em todas as conversas; em pagamento verdadeiro, o extrato
  confirma antes de liberar.
- XSS por texto de conversa: JSX escapa e `innerHTML` é proibido por lint.
- Framing da página: frame-buster clássico no head.
- Comprovante perfeito com extrato vazio: a ação segura continua sendo
  segurar, coberto por teste de domínio.
