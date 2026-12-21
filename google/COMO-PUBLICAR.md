# Affluente | Como configurar os e-mails da aula de terça

**Prompt B · 20/12/2026 · Prévia em site-completo**

O código foi preparado para a planilha e o projeto que já recebem as inscrições. As etapas abaixo são manuais. O site público continua separado. Atualizar o Google não publica a versão completa do site.

**Pare no fim da seção 5 até a aprovação para publicar.** A prévia serve para conferir o cadastro. A função `testarEnvio` envia duas mensagens apenas à própria conta corporativa. Nenhum cadastro de teste precisa receber um e-mail.

## 1. Confira a conta antes de salvar qualquer mudança

1. Entre no Google com a conta corporativa de João Paulo, da Affluente. Confira o endereço completo na foto do perfil. Se aparecer o Gmail pessoal, troque de conta.
2. Pelo documento de controle, abra o link da planilha **Affluente | Contatos**. Em **Compartilhar**, confira se a conta corporativa é proprietária. Mantenha o acesso restrito. Nunca crie nem copie a planilha para executar estas instruções.
3. Na planilha, abra **Extensões > Apps Script**. Esse é o editor da automação vinculada. Confirme o projeto **Affluente | Formulários do site**. Se abrir um projeto vazio ou diferente, feche sem salvar.
4. Entre em **Implantar > Gerenciar implantações**. Selecione o aplicativo da Web usado pela prévia. Uma implantação é a versão do código que recebe os pedidos do site em um endereço fixo. Confira se **Executar como** indica a conta corporativa de João. Anote apenas o número da versão anterior para recuperação. Se a conta for outra, pare.
5. Em **Configurações do projeto**, confira as propriedades existentes `PLANILHA_ID`, `PLANILHA_CHAVE` e `EMAIL_AVISO`. O ID deve corresponder à planilha aberta. O e-mail deve ser o mesmo da conta corporativa. Não copie valores para chat, documentos ou capturas. Não troque a chave.
6. Confira o fuso **America/Manaus** no projeto e em **Arquivo > Configurações** da planilha. No menu de fusos, procure Manaus, UTC menos quatro horas.
7. Deixe a propriedade `AULA_ATIVA` ausente ou com o valor `NAO`. Ela controla os envios reais da aula. Preserve as demais propriedades, inclusive as de Proposta e Radar.

## 2. Atualize o projeto existente e prepare a aba Aula

1. No editor, compare o código atual com a versão anterior do arquivo `google/planilha.gs`. Se existirem alterações ou funções extras no Google, pare para conciliá-las. Não apague personalizações.
2. Na **aba Aula**, confira a primeira linha. Se a coluna A estiver oculta, use as setas ao lado de B. A estrutura inicial vai de A a L. A coluna A guarda o identificador e L corresponde a `ia`. Se já estiver atualizada, a última coluna é R.
3. Se existir um filtro limitado a A:L, anote os critérios e use **Dados > Remover filtro** antes de continuar. Ordenar só as primeiras colunas pode separar cada inscrito do respectivo controle de envio. Não exclua linhas.
4. No mesmo projeto, substitua o conteúdo do arquivo de código correspondente pelo conteúdo completo do novo `google/planilha.gs`. Salve. Não cole uma segunda cópia ao final e não crie um projeto.
5. Na lista de funções no topo, selecione **prepararAula** e clique em **Executar**. Caso o Google solicite autorização, confira a conta e o projeto. Revise as permissões para acessar a planilha, enviar e-mails e consultar o calendário público do site. Se houver algo inesperado, interrompa.
6. Confira em **Execuções** se a função terminou sem erro. A função verifica o vínculo e acrescenta os seis títulos abaixo sem preencher linhas antigas. Rodá-la de novo não duplica as colunas. Se houver aviso de estrutura diferente, não renomeie nem exclua colunas para forçar a execução.
7. Se retirou o filtro, selecione A:R na aba Aula e use **Dados > Criar um filtro**. Reaplique os critérios anotados. Sempre ordene as linhas completas.

| Coluna | Título | Uso |
| --- | --- | --- |
| M | aceitaWhatsapp | Registra sim ou não conforme a escolha no formulário. |
| N | emailEnviadoEm | Guarda o momento em que o Google aceitou a confirmação. |
| O | lembreteEnviadoEm | Guarda o horário do lembrete ou CONFERIR se houver dúvida sobre a entrega. |
| P | erroEnvio | Indica falha, nova tentativa, bloqueio ou registro de teste. |
| Q | abrirWhatsapp | Traz o endereço da conversa e o texto pronto quando houver autorização e aula definida. |
| R | presenca | Preenchimento manual após a aula. |

Os horários gravados terminados em Z usam UTC, quatro horas à frente de Manaus. Os cadastros e horários permanecem como texto. Uma célula em branco nas colunas novas de uma linha antiga não comprova consentimento.

## 3. Use uma nova versão da mesma implantação

1. Volte a **Implantar > Gerenciar implantações**. Selecione a implantação ativa conferida na seção 1. Clique no lápis de edição.
2. Em **Versão**, escolha **Nova versão**. Use uma descrição como “Aula de terça | Confirmação e lembrete”.
3. Confira **Executar como > Eu**, com a conta corporativa, e **Quem pode acessar > Qualquer pessoa**. A opção que exige entrar em uma conta Google impede o envio pelo site.
4. Clique em **Implantar**. Autorize apenas depois de conferir a conta. Confirme que o endereço original foi mantido. **Não use Nova implantação**. Um novo endereço deixaria a prévia apontando para a versão antiga.
5. Se a opção de acesso estiver ausente, confira se selecionou um **app da Web**, se ele executa como o proprietário e se a conta é a corporativa. No [Admin do Google](https://admin.google.com/), confira **Apps > Google Workspace > Drive e Documentos > Configurações de compartilhamento > Opções de compartilhamento**. Verifique, na unidade da conta, se a política permite compartilhamento externo e acesso por link sem login. Confira também se o Apps Script está habilitado para essa conta. Os nomes podem variar por edição e idioma. Uma política restritiva pode impedir a opção. Não libere toda a organização nem torne a planilha pública. Se a opção continuar ausente, preserve a implantação anterior e confirme a política com o suporte do Workspace.

## 4. Teste a prévia e os dois e-mails

1. Abra a [prévia da aula](https://affluente-site-git-site-completo-affluente.vercel.app/aula). Entre na Vercel se necessário. Confirme que aparece o aviso de prévia e que a caixa abaixo de WhatsApp começa desmarcada.
2. Faça um cadastro fictício. No nome, digite **TESTE INTERNO**. Use um e-mail fictício válido para o formulário. Confira o recebimento na aba Aula. M deve conter `não`, N e O devem ficar vazias, P deve indicar `TESTE INTERNO` e Q deve ficar vazia. Repita com a caixa marcada. M deve passar a `sim` na nova linha. Os registros internos não geram conversas nem e-mails.
3. Confira o botão **Receber o link no WhatsApp** na confirmação. Ele abre a conversa com a data da aula. Feche sem enviar se estiver apenas testando. A iniciativa do visitante de pedir o link não cria autorização permanente.
4. Na prévia, a inscrição com data definida fornece ao script um modelo com data, hora e convite público, sem informações da pessoa. Se aparecer “Próxima data em breve”, aguarde uma data válida para testar o convite.
5. Volte ao editor, selecione **testarEnvio** e clique uma vez em **Executar**. A função usa o modelo da prévia e a conta corporativa verificada. Ela não usa o endereço do inscrito. Procure duas mensagens com o prefixo [TESTE] na própria caixa, inclusive no spam. Se o modelo estiver vencido, faça uma nova inscrição na prévia.
6. No **Gmail**, confira o remetente João Paulo, da Affluente, a saudação, a data e o botão ou arquivo de agenda na confirmação. Abra o convite. Deve haver uma única terça, das 18h às 18h30 de Manaus, com [entrada pela página da Affluente](https://affluente.com.br/entrar). O lembrete não deve ter anexo.
7. No **Outlook**, abra o mesmo arquivo de agenda baixado da confirmação. Confira a data, o horário no fuso escolhido, a duração de 30 minutos e a ausência de repetição. Feche sem salvar se não quiser duplicar o evento. Não encaminhe a mensagem para terceiros.
8. O endereço público de entrada só atenderá a aula quando a versão completa for publicada. Para conferir a página agora, use [a entrada da prévia](https://affluente-site-git-site-completo-affluente.vercel.app/entrar).

## 5. Programe os horários e prepare o WhatsApp

Um gatilho é um horário em que o Google executa uma função automaticamente. Abra o ícone de relógio **Acionadores** ou **Gatilhos** com a conta corporativa. Antes de adicionar, confira se já há um para a mesma função. Deixe apenas um de cada. Use a versão principal do código salvo no editor, identificada como Head. Isso não altera o site no GitHub.

| Função | Origem | Frequência |
| --- | --- | --- |
| lembrarAula | Baseado no tempo | Diariamente, das 9h às 10h de Manaus. |
| tentarNovamente | Baseado no tempo | A cada hora. |

Clique em **Adicionar acionador**, escolha a função e as opções acima, salve e autorize. Repita para a segunda função. Os dois ficam sem enviar enquanto `AULA_ATIVA` não for `SIM`.

O lembrete só vale para a terça com aula confirmada e para inscrições feitas há pelo menos duas horas no momento da execução. O Google escolhe o minuto dentro da janela. A automação consulta o calendário público do site, sem enviar os dados dos inscritos. Uma pausa ou um cancelamento impede o lembrete da aula. A primeira tentativa de recuperação pode ocorrer depois de uma hora, conforme o horário do gatilho.

No WhatsApp Business, abra **Ferramentas comerciais > Mensagem de saudação**. Ative, escolha somente pessoas fora dos seus contatos e cole a mensagem abaixo.

> Olá! Aqui é o João Paulo, da Affluente. O link da aula grátis é https://affluente.com.br/entrar. Ela acontece toda terça, às 18h (horário de Manaus), e a sala abre 15 minutos antes. Se a sua dúvida é outra, escreva aqui que eu respondo.

Confira a data em E, o consentimento em M e o estado em P antes de usar Q. O lembrete de WhatsApp é manual. Abra a conversa, revise a mensagem e envie somente no dia da aula. Se o endereço não ficar clicável, cole-o no navegador. Não use linhas de prévia ou de teste. A saudação pode alcançar outros contatos novos desse número. Prefira o número comercial exclusivo da Affluente.

## 6. Somente na liberação do site público

**Não ativar nesta etapa.** Na Vercel, abra o projeto da Affluente em **Settings > Environment Variables**. Essas variáveis guardam informações privadas que o servidor usa. Mantenha a configuração da prévia. Confira separadamente o ambiente **Production**, que atende o domínio oficial.

| Nome | O que conferir no painel privado |
| --- | --- |
| PLANILHA_URL | Endereço da implantação original do app da Web. |
| PLANILHA_CHAVE | Mesmo valor da propriedade correspondente do projeto do Google. |
| MEET_URL | Endereço da sala, apenas no servidor da Vercel. |

Nunca use o prefixo `NEXT_PUBLIC_` nesses nomes. Nunca coloque os valores no repositório, em arquivos do Drive ou na conversa. Alterações na Vercel só entram em vigor em uma implantação posterior. Não publique sem autorização específica.

Após aprovação e implantação do site completo, confira o acesso a [calendário público](https://affluente.com.br/api/aula?convite=1) e [entrada](https://affluente.com.br/entrar). O calendário deve retornar a próxima aula e o convite ou indicar pausa. Antes de divulgar, confirme o teste das duas mensagens e só então defina `AULA_ATIVA` como `SIM` nas propriedades do projeto no Apps Script. Confira uma inscrição controlada com a própria conta, sem o marcador interno, antes de receber o público. Registros criados com o envio desligado não entram automaticamente na fila.

## 7. Falhas, cancelamentos e retorno

- **PENDENTE** em P indica o número da próxima tentativa e o instante mínimo de execução. O sistema tenta novamente até três vezes, sem repetir a inscrição. O alerta interno indica a linha. Se a cota de envio acabar, o próprio alerta também pode falhar. Confira P e o histórico em **Execuções**.
- **CONFERIR** em O ou uma mensagem de envio em andamento em P indica que a entrega é incerta. Confira a pasta Enviados antes de qualquer ação manual. Evite apagar a marca e disparar uma duplicata.
- **Pedido para parar**. Localize as linhas do mesmo endereço na aba Aula. Digite `PARAR` em P, altere M para `não` e limpe Q nessas linhas. O lembrete e as novas tentativas consultam a marca. As respostas ao e-mail e ao WhatsApp precisam de leitura humana.
- **Pausa geral**. O cadastro permanece aberto e a confirmação não anexa convite sem data. Quando a programação voltar, confira manualmente quem ficou com “A confirmar”.
- **Interromper os envios**. Retire `SIM` de `AULA_ATIVA`. Se precisar restaurar a automação anterior, selecione a versão anotada na mesma implantação e desative os dois novos gatilhos. Preserve a planilha e todas as colunas.

## Referências

[Aplicativos da Web](https://developers.google.com/apps-script/guides/web) · [Versões e implantações](https://developers.google.com/apps-script/concepts/deployments) · [Gatilhos de horário](https://developers.google.com/apps-script/guides/triggers/installable) · [Opções de acesso](https://developers.google.com/apps-script/manifest/web-app-api-executable)
