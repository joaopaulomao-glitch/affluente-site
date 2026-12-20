function configurarPlanilha() {
  const livro = SpreadsheetApp.getActiveSpreadsheet();
  if (!livro || (PropertiesService.getScriptProperties().getProperty('PLANILHA_ID') && livro.getId() !== PropertiesService.getScriptProperties().getProperty('PLANILHA_ID'))) throw new Error("Confira o vínculo da planilha.");
  const props = PropertiesService.getScriptProperties();
  const email = Session.getEffectiveUser().getEmail();
  if (!email || (props.getProperty('EMAIL_AVISO') && props.getProperty('EMAIL_AVISO') !== email)) throw new Error("Use a conta corporativa da Affluente.");
  if (!props.getProperty("PLANILHA_CHAVE")) props.setProperty("PLANILHA_CHAVE", Utilities.getUuid()+Utilities.getUuid());
  props.setProperties({ PLANILHA_ID: livro.getId(), EMAIL_AVISO: email });
  livro.setSpreadsheetTimeZone("America/Manaus");
  const nomes = {idEnvio:"Identificador do envio. Evita registros duplicados.", enviadoEm:"Data e hora do registro no padrão UTC.", pagina:"Página do formulário.", origem:"Origem, mídia e campanha informadas no link.", aula:"Data da aula em Manaus.", nome:"Nome do contato.",email:"E-mail para resposta.",whatsapp:"Telefone com DDD.",empresa:"Empresa do contato.",cargo:"Função na empresa.",pessoas:"Tamanho da equipe.",ia:"Ferramenta de IA autorizada.",rh:"Contato informado para contratação.",turma:"Tamanho da turma.",rotina:"Dificuldade ou tarefa relatada.",horas:"Horas por mês.",custo:"Custo por hora.",indicador:"Critério de medição.",erp:"Sistema usado pela empresa.",implantador:"Responsável pela implantação."};
  const cores = ["#16354D","#11665D","#86521B"];
  Object.values(ABAS).forEach(([titulo,...campos],i)=>{
    let aba = livro.getSheetByName(titulo);
    if(!aba && !i && livro.getSheets().length===1 && livro.getSheets()[0].getLastRow()===0) aba=livro.getSheets()[0].setName(titulo);
    if(!aba) aba=livro.insertSheet(titulo);
    const cabecalho=["idEnvio","enviadoEm","pagina","origem",...campos];
    const faixa=aba.getRange(1,1,1,cabecalho.length);
    if(aba.getLastRow() && faixa.getValues()[0].join("|")!==cabecalho.join("|")) throw new Error("Confira a estrutura de "+titulo);
    faixa.setValues([cabecalho]).setNotes([cabecalho.map(c=>nomes[c])]).setFontColor("#ffffff").setBackground(cores[i]).setFontWeight("bold").setVerticalAlignment("middle");
    aba.setTabColor(cores[i]);
    aba.setFrozenRows(1);
    aba.setRowHeight(1,34);
    cabecalho.forEach((c,n)=>aba.setColumnWidth(n+1,({idEnvio:285,enviadoEm:200,nome:220,email:240,whatsapp:152,origem:200,empresa:200,cargo:160,rotina:300,ia:180})[c] || 125));
    aba.hideColumns(1);
    if(!aba.getFilter()) aba.getRange(1,1,aba.getMaxRows(),cabecalho.length).createFilter();
  });
  SpreadsheetApp.flush();
  MailApp.getRemainingDailyQuota();
}
// Apps Script ligado à planilha da Affluente.
const ABAS = {
  aula:['Aula','aula','nome','email','whatsapp','empresa','cargo','pessoas','ia'],
  proposta:['Proposta','nome','cargo','empresa','email','whatsapp','rh','turma','rotina','horas','custo','indicador','ia','erp','implantador'],
  radar:['Radar','nome','email','empresa']
};
function textoSeguro(valor) {
  const s=String(valor==null?'':valor);
  return /^[\s\u0000-\u001f]*[=+@-]/.test(s)?"'"+s:s;
}
function resposta(ok) {
  return ContentService.createTextOutput(JSON.stringify({ok:ok})).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  if(!e || !e.postData || !e.postData.contents || e.postData.contents.length>32000)return resposta(false);
  const lock=LockService.getScriptLock();
  try {
    const props=PropertiesService.getScriptProperties();
    const data=JSON.parse(e.postData.contents);
    const chave=props.getProperty('PLANILHA_CHAVE');
    const aviso=props.getProperty('EMAIL_AVISO');
    if(!chave||data.chave!==chave||!aviso||!props.getProperty('PLANILHA_ID'))return resposta(false);
    if(data.tipo==='contagem'){
      if(!['visita','agenda','inicio','envio'].includes(data.evento)||!['/','/formacao','/formacao/rh','/aplicacao','/aula','/radar','/proposta','/privacidade'].includes(data.pagina)||!lock.tryLock(2000))return resposta(false);
      const ss=SpreadsheetApp.openById(props.getProperty('PLANILHA_ID'));
      const t=ss.getSheetByName('Indicadores')||ss.insertSheet('Indicadores');
      if(!t.getLastRow())t.appendRow(['Dia em Manaus','Página','Ação','Total']);
      const dia=Utilities.formatDate(new Date(),'America/Manaus','yyyy-MM-dd');
      const n=t.getLastRow(),ini=Math.max(2,n-60);
      const linhas=n>1?t.getRange(ini,1,n-ini+1,4).getDisplayValues():[];
      const i=linhas.findIndex(row=>row[0]===dia&&row[1]===data.pagina&&row[2]===data.evento);
      if(i<0)t.getRange(n+1,1,1,4).setNumberFormat('@').setValues([[dia,data.pagina,data.evento,'1']]);
      else t.getRange(i+ini,4).setValue(String(Number(linhas[i][3])+1));
      SpreadsheetApp.flush();return resposta(true);
    }
    if(!Object.prototype.hasOwnProperty.call(ABAS,data.tipo) ||
       !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(data.idEnvio))return resposta(false);
    if(!lock.tryLock(8000))return resposta(false);
    const [nome,...campos]=ABAS[data.tipo];
    const colunas=['idEnvio','enviadoEm','pagina','origem'].concat(campos);
    const livro=SpreadsheetApp.openById(props.getProperty('PLANILHA_ID'));
    const aba=livro.getSheetByName(nome)||livro.insertSheet(nome);
    if(!aba.getLastRow()) {
      aba.getRange(1,1,1,colunas.length).setValues([colunas]);
      aba.setFrozenRows(1);
    }
    const cabecalho=aba.getRange(1,1,1,colunas.length).getValues()[0];
    if(colunas.some((k,i)=>cabecalho[i]!==k))return resposta(false);
    const ultima=aba.getLastRow();
    const registro=ultima>1&&aba.getRange(2,1,ultima-1,1).createTextFinder(data.idEnvio).matchEntireCell(true).findNext();
    if(data.complementar===true){
      if(!registro||data.tipo==='radar')return resposta(false);
      const permitidos=data.tipo==='aula'?['pessoas','ia']:['rh','horas','custo','indicador','ia','erp','implantador'];
      const linha=registro.getRow();
      const anterior=aba.getRange(linha,1,1,colunas.length).getValues()[0];
      const idade=Date.now()-new Date(anterior[1]).getTime();
      if(!Number.isFinite(idade)||idade<0||idade>3600000)return resposta(false);
      const preencher=permitidos.filter(k=>data[k]);
      if(!preencher.length)return resposta(false);
      if(permitidos.some(k=>anterior[colunas.indexOf(k)]!==''))
        return resposta(permitidos.every(k=>[textoSeguro(data[k]),String(data[k]||'')].includes(String(anterior[colunas.indexOf(k)]))));
      const range=aba.getRange(linha,1,1,colunas.length);
      const atualizada=anterior.map((v,i)=>textoSeguro(permitidos.includes(colunas[i])?data[colunas[i]]:v));
      range.setNumberFormat('@').setValues([atualizada]);SpreadsheetApp.flush();
      return resposta(true);
    }
    if(registro)return resposta(true);
    const linha=colunas.map(k=>textoSeguro(data[k]));
    if(ultima>=aba.getMaxRows())aba.insertRowAfter(ultima);
    aba.getRange(ultima+1,1,1,linha.length).setNumberFormat('@').setValues([linha]);
    SpreadsheetApp.flush();
    let statusConfirmacao = '';
    try {
      statusConfirmacao = confirmarRegistro(data,aviso,props,aba,ultima+1,colunas.indexOf('email')+1) || '';
    } catch (_) {
      statusConfirmacao = 'Confira a confirmação do registro na planilha.';
    }
    try {
      MailApp.sendEmail(aviso,'Affluente | Novo registro em '+nome,
        'Confira a aba '+nome+', linha '+(ultima+1)+'.\n'+livro.getUrl()+'\n'+statusConfirmacao);
    }catch(erro){
      aba.getRange(ultima+1,1).setNote('Aviso por e-mail pendente. Confira o limite diário do Google.');
    }
    return resposta(true);
  }catch(erro){return resposta(false)}
  finally{if(lock.hasLock())lock.releaseLock()}
}


// A prévia aceita apenas o endereço interno de teste. A produção exige
// habilitação independente no servidor e nas propriedades do projeto.
function mensagemConfirmacao(d) {
  const assinatura = 'João Paulo Costa\nAffluente';
  const entrada = 'Olá!\n\n';
  let assunto, texto;
  if (d.tipo === 'aula') {
    if (d.aula === 'A confirmar') {
      assunto = 'Aula gratuita | Você está na lista de interessados';
      texto = 'Recebemos seu cadastro. Assim que a próxima data estiver confirmada, avisaremos por e-mail.';
    } else {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d.aula) || !/^\d{2}:\d{2}$/.test(d.horaAula)) throw new Error('Horário inválido');
      const [ano,mes,dia] = d.aula.split('-');
      const hora = d.horaAula.replace(':00','h').replace(':','h');
      const data = dia+'/'+mes+'/'+ano+' às '+hora;
      assunto = 'Inscrição confirmada | Aula de '+dia+'/'+mes+' às '+hora;
      texto = 'Sua inscrição está confirmada para '+data+' (horário de Manaus). A aula é on-line, ao vivo, dura 30 minutos e não terá gravação.\n\nVamos usar 500 pedidos fictícios para descobrir o que pode faltar e preparar uma cobrança ao fornecedor. Você não precisa enviar dados da empresa.\n\n'+
        (d.salaAtiva ? 'Entre em https://affluente.com.br/entrar a partir de 15 minutos antes da aula.' : 'O convite de calendário está em anexo. O acesso à sala será enviado separadamente. Se precisar de ajuda, responda a este e-mail.');
    }
  } else if (d.tipo === 'proposta') {
    assunto = 'Recebemos seu pedido de proposta | Formação Affluente';
    texto = 'Seu pedido para a Formação Affluente foi registrado. Você receberá a proposta neste e-mail em até 48 horas.\n\nSe quiser acrescentar uma informação sobre a equipe ou a tarefa que precisa melhorar, responda a esta mensagem.';
  } else if (d.tipo === 'radar') {
    assunto = 'Sua assinatura do Radar Affluente está confirmada';
    texto = 'Você está na lista do Radar Affluente. A cada mês, enviaremos uma análise gratuita sobre o abastecimento em Manaus.\n\nPara cancelar a assinatura ou se não reconhece este cadastro, responda a este e-mail pedindo a retirada.';
  } else throw new Error('Tipo inválido');
  return {subject:assunto,body:entrada+texto+'\n\n'+assinatura};
}
function confirmarRegistro(d, aviso, props, aba, linha, coluna) {
  const email = String(d.email || '').trim().toLowerCase();
  const teste = d.ambiente === 'preview' && email === aviso.toLowerCase();
  const ativo = d.ambiente === 'production' && props.getProperty('CONFIRMACOES') === 'PRODUCAO';
  if (!teste && !ativo) return;
  if (!/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) return;
  let resultado;
  try {
    const msg = mensagemConfirmacao(d);
    msg.name = 'João Paulo, da Affluente';
    msg.replyTo = aviso;
    msg.to = teste ? aviso : email;
    if(teste){
      msg.subject='[TESTE] '+msg.subject;
      msg.body='Prévia interna. Nenhuma ação é necessária.\n\n'+msg.body;
    }
    if (d.tipo==='aula' && d.aula!=='A confirmar') {
      if(!String(d.convite || '').startsWith('BEGIN:VCALENDAR') || !d.convite.includes('END:VCALENDAR')) throw new Error('Convite inválido');
      msg.attachments=[Utilities.newBlob(d.convite,'text/calendar','affluente-'+d.aula+'.ics')];
    }
    MailApp.sendEmail(msg);
    resultado = 'Confirmação enviada em '+new Date().toISOString();
  } catch (_) {
    resultado = 'Confirmação pendente. Confira o endereço e a cota do Google antes de reenviar.';
  }
  aba.getRange(linha,coluna).setNote(resultado);
  return resultado;
}
