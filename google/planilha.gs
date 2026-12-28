// Apps Script ligado à planilha da Affluente.
const EXTRAS_AULA = ['aceitaWhatsapp','emailEnviadoEm','lembreteEnviadoEm','erroEnvio','abrirWhatsapp','presenca'];
const ABAS = {
  espera:['Espera','nome','email','empresa','cargo','pessoas','aceitaAviso','controle'],
  aula:['Aula','aula','nome','email','whatsapp','empresa','cargo','pessoas','ia',...EXTRAS_AULA],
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
    if(data.tipo==='radarLer') return lerRadar_(data, props, lock);
    if(data.tipo==='radarSair') return sairRadar_(data, props, lock);
    if(data.tipo==='espera'){
      if(data.complementar || data.aceitaAviso!=='sim' ||
         !['/','/formacao'].includes(data.pagina) ||
         !['1 a 5','6 a 15','16 a 40','mais de 40'].includes(data.pessoas) ||
         !['nome','empresa','cargo','email'].every(k=>typeof data[k]==='string' && data[k].trim() && data[k].length<=250) ||
         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return resposta(false);
      const teste = data.ambiente!=='production' ||
        Object.values(data).some(v=>typeof v==='string' && /TESTE\s+INTERNO/i.test(v));
      data.controle = teste ? 'TESTE INTERNO' : 'Cadastro';
    }
    if(data.tipo==='contagem'){
      if(!['visita','agenda','inicio','envio'].includes(data.evento)||!['/','/formacao','/formacao/rh','/aplicacao','/aula','/radar','/onde-usar','/proposta','/privacidade'].includes(data.pagina)||!lock.tryLock(2000))return resposta(false);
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
    // A versão da Aula pode ser usada antes de preparar a aba Radar.
    if (data.tipo === 'radar' && props.getProperty('RADAR_PREPARADO') === 'SIM') {
      colunas.push(...EXTRAS_RADAR);
      data.situacao = data.ambiente === 'production' && !testeInterno_(data) ? 'Ativo' : 'Teste';
      data.codigoSaida = Utilities.getUuid();
      data.saiuEm = '';
    }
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
    const inscricao = data.tipo === 'aula';
    const interno = testeInterno_(data);
    if (inscricao) {
      // Apenas o script pode definir o histórico dos envios.
      const aceitou = data.aceitaWhatsapp === 'sim';
      EXTRAS_AULA.forEach(k => data[k] = '');
      data.aceitaWhatsapp = aceitou ? 'sim' : 'não';
      data.abrirWhatsapp = aceitou && !interno ? linkWhatsapp_(data) : '';
      if (data.ambiente === 'preview' && !interno) data.erroEnvio = 'PRÉVIA';
      if (interno) data.erroEnvio = 'TESTE INTERNO';
    }
    const linha=colunas.map(k=>textoSeguro(data[k]));
    if(ultima>=aba.getMaxRows())aba.insertRowAfter(ultima);
    aba.getRange(ultima+1,1,1,linha.length).setNumberFormat('@').setValues([linha]);
    SpreadsheetApp.flush();
    // O registro já está salvo. Falhas posteriores não podem invalidá-lo.
    if (inscricao && data.ambiente === 'preview') {
      try { guardarAulaTeste_(data, props); } catch (_) {}
    }
    if (interno || (data.tipo==='espera' && data.controle==='TESTE INTERNO')) return resposta(true);
    let statusConfirmacao = '';
    try {
      if (inscricao) {
        if (data.ambiente === 'production' && ativo_(props)) {
          const resultado = confirmarAula_(aba, ultima+1, data, aviso, 0);
          if (!resultado) statusConfirmacao = 'Confirmação pendente. Confira erroEnvio na aba Aula.';
        }
      } else if (data.tipo !== 'espera') {
        statusConfirmacao = confirmarRegistro(data,aviso,props,aba,ultima+1,colunas.indexOf('email')+1) || '';
      }
    } catch (_) {
      statusConfirmacao = 'Confira a confirmação do registro na planilha.';
    }
    try {
      MailApp.sendEmail(aviso,'Affluente | Novo registro em '+nome,
        'Confira a aba '+nome+', linha '+(ultima+1)+'.\n'+livro.getUrl()+'\n'+statusConfirmacao);
    }catch(erro){
      try { aba.getRange(ultima+1,1).setNote('Aviso por e-mail pendente. Confira o limite diário do Google.'); } catch (_) {}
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
  if (d.tipo === 'proposta') {
    assunto = 'Recebemos seu pedido de proposta | Formação Affluente';
    texto = 'Seu pedido para a Formação Affluente foi registrado. Você receberá a proposta neste e-mail em até 48 horas.\n\nSe quiser acrescentar uma informação sobre a equipe ou a tarefa que precisa melhorar, responda a esta mensagem.';
  } else if (d.tipo === 'radar') {
    assunto = 'Sua assinatura do Radar Affluente está confirmada';
    texto = 'Você está na lista do Radar Affluente. A cada mês, enviaremos uma análise gratuita sobre o abastecimento em Manaus.\n\n' +
      (d.codigoSaida
        ? 'Se quiser sair da lista ou não reconhece este cadastro, use este link: ' +
          linkSaidaRadar_(d.situacao === 'Ativo' ? d.codigoSaida : 'teste') +
          '. Você também pode responder a este e-mail.'
        : 'Para cancelar a assinatura ou se não reconhece este cadastro, responda a este e-mail pedindo a retirada.');
  } else throw new Error('Tipo inválido');
  return {subject:assunto,body:entrada+texto+'\n\n'+assinatura};
}
function confirmarRegistro(d, aviso, props, aba, linha, coluna) {
  if (d.tipo === 'aula' || testeInterno_(d)) return;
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
    MailApp.sendEmail(msg);
    resultado = 'Confirmação enviada em '+new Date().toISOString();
  } catch (_) {
    resultado = 'Confirmação pendente. Confira o endereço e a cota do Google antes de reenviar.';
  }
  aba.getRange(linha,coluna).setNote(resultado);
  return resultado;
}

// Prompt B. Estas funções só trabalham no arquivo já vinculado.
const CABECALHO = ['idEnvio','enviadoEm','pagina','origem',...ABAS.aula.slice(1)];
const FUSO_AULA = 'America/Manaus';
const ENTRADA = 'https://affluente.com.br/entrar';
const UMA_HORA = 3600000;

function verificarConta_(props) {
  const email = Session.getEffectiveUser().getEmail().trim().toLowerCase();
  if (!email.endsWith('@affluente.com.br') || email !== props.getProperty('EMAIL_AVISO') ||
      !props.getProperty('PLANILHA_ID') || !props.getProperty('PLANILHA_CHAVE') ||
      Session.getScriptTimeZone() !== FUSO_AULA)
    throw new Error('Confira a conta corporativa, o vínculo existente e o fuso de Manaus.');
  return email;
}
function ativo_(props) {
  if (props.getProperty('AULA_ATIVA') !== 'SIM') return false;
  verificarConta_(props);
  return true;
}

// Executar uma vez no editor. Repetir não duplica colunas nem altera os registros.
function prepararAula() {
  const props = PropertiesService.getScriptProperties();
  verificarConta_(props);
  const livro = SpreadsheetApp.getActiveSpreadsheet();
  if (!livro || livro.getId() !== props.getProperty('PLANILHA_ID') ||
      livro.getSpreadsheetTimeZone() !== FUSO_AULA)
    throw new Error('Confirme a planilha original e o fuso de Manaus.');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const aba = livro.getSheetByName('Aula');
    if (!aba || !aba.getLastRow()) throw new Error('A aba Aula original não foi encontrada.');
    const filtro = aba.getFilter();
    if (filtro && filtro.getRange().getNumColumns() < CABECALHO.length)
      throw new Error('Remova o filtro antigo da aba Aula e execute de novo. Depois filtre de A até R.');
    const n = aba.getLastColumn();
    const originais = CABECALHO.length - EXTRAS_AULA.length;
    if (![originais,CABECALHO.length].includes(n) ||
        aba.getRange(1,1,1,n).getValues()[0].some((v,i) => v !== CABECALHO[i]))
      throw new Error('Colunas diferentes das esperadas. Não altere os registros.');
    if (n === originais) {
      if (aba.getMaxColumns() < CABECALHO.length)
        aba.insertColumnsAfter(aba.getMaxColumns(), CABECALHO.length - aba.getMaxColumns());
      aba.getRange(1,n+1,1,EXTRAS_AULA.length).setNumberFormat('@').setValues([EXTRAS_AULA])
        .setFontColor('#ffffff').setBackground('#16354D').setFontWeight('bold');
      SpreadsheetApp.flush();
    }
  } finally { lock.releaseLock(); }
}

function testeInterno_(d) {
  return Object.values(d).some(v => typeof v === 'string' && /TESTE\s+INTERNO/i.test(v));
}
function gravar_(aba, linha, campo, valor) {
  aba.getRange(linha,CABECALHO.indexOf(campo)+1).setNumberFormat('@').setValue(String(valor));
}
function hora_(h) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(h)) throw new Error('Hora inválida.');
  return h.replace(':00','h').replace(':','h');
}
function linkWhatsapp_(d) {
  const numero = String(d.whatsapp || '').replace(/\D/g,'');
  if (!/^(55)?[1-9]\d{9,10}$/.test(numero) || d.aula === 'A confirmar' || !d.horaAula)
    return '';
  const destino = numero.length <= 11 ? '55'+numero : numero;
  const mensagem = 'Olá, '+d.nome+'. A aula da Affluente é hoje, às '+hora_(d.horaAula)+
    ' (horário de Manaus). Para entrar: '+ENTRADA+' A sala abre 15 minutos antes.';
  return 'https://wa.me/'+destino+'?text='+encodeURIComponent(mensagem);
}
function validarAula_(d) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.aula) || new Date(d.aula+'T12:00:00Z').getUTCDay() !== 2)
    throw new Error('Data de aula inválida.');
  hora_(d.horaAula);
  const texto = String(d.convite || '');
  const inicio = 'DTSTART;TZID='+FUSO_AULA+':'+d.aula.replace(/-/g,'')+'T'+d.horaAula.replace(':','')+'00';
  if (!texto.startsWith('BEGIN:VCALENDAR') || !texto.includes(inicio) ||
      !texto.includes('LOCATION:'+ENTRADA) || !texto.includes('END:VCALENDAR') ||
      (texto.match(/BEGIN:VEVENT/g)||[]).length !== 1 || texto.includes('RRULE'))
    throw new Error('Convite inválido.');
}
function mensagemAula_(d, remetente, lembrar) {
  const to = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s,;<>@]+@[^\s,;<>@]+\.[^\s,;<>@]+$/.test(to)) throw new Error('Confira o destinatário.');
  const msg = {to, replyTo:remetente, name:'João Paulo, da Affluente'};
  const saudacao = 'Olá, '+d.nome+'.\n';
  const assinatura = '\nJoão Paulo Costa\nAffluente';
  if (d.aula === 'A confirmar') {
    msg.subject = 'Aula gratuita | Próxima data em breve';
    msg.body = saudacao+'Recebemos seu cadastro. Vamos avisar quando a nova data for confirmada.'+assinatura;
    return msg;
  }
  validarAula_(d);
  const data = d.aula.slice(8)+'/'+d.aula.slice(5,7);
  const hora = hora_(d.horaAula);
  if (lembrar) {
    msg.subject = 'É hoje, às '+hora+': aula da Affluente';
    msg.body = saudacao+'A aula é hoje, às '+hora+' (horário de Manaus). Para entrar: '+ENTRADA+
      '\nA sala abre 15 minutos antes.'+assinatura;
  } else {
    msg.subject = 'Sua inscrição na aula de terça, '+data+', às '+hora;
    msg.body = saudacao+'Sua inscrição está feita. A aula é terça, '+data+', às '+hora+
      ' (horário de Manaus), e dura 30 minutos.\nPara entrar: '+ENTRADA+
      '\nA sala abre 15 minutos antes. Dá para assistir pelo celular, mas no computador fica melhor para ver as telas.\n'+
      'Vou resolver duas rotinas de abastecimento ao vivo: a cobrança de um fornecedor e a data da falta de um insumo. No fim, apresento a Formação e o preço.\n'+
      'Se tiver dúvida ou não puder mais ir, responda este e-mail.'+assinatura;
    msg.attachments = [Utilities.newBlob(d.convite,'text/calendar','affluente-'+d.aula+'.ics')];
  }
  return msg;
}

// A marca intermediária evita reenvio automático se o Google aceitar o e-mail
// mas a gravação do horário falhar. Nesse caso, conferir a caixa antes de reenviar.
function confirmarAula_(aba, linha, d, remetente, tentativa) {
  gravar_(aba,linha,'erroEnvio','Conferir confirmação em andamento');
  SpreadsheetApp.flush();
  try {
    MailApp.sendEmail(mensagemAula_(d,remetente,false));
  } catch (_) {
    const falha = tentativa < 3 ? 'PENDENTE|'+(tentativa+1)+'|'+(Date.now()+UMA_HORA) :
      'Falha após 3 novas tentativas. Conferir manualmente.';
    gravar_(aba,linha,'erroEnvio',falha);
    SpreadsheetApp.flush();
    return false;
  }
  gravar_(aba,linha,'emailEnviadoEm',new Date(Date.now()).toISOString());
  gravar_(aba,linha,'erroEnvio','');
  SpreadsheetApp.flush();
  return true;
}

// A prévia fornece só a data, a hora e o convite público. Nunca guardar o cadastro aqui.
function guardarAulaTeste_(d,props) {
  validarAula_(d);
  props.setProperty('AULA_MODELO',JSON.stringify({aula:d.aula,horaAula:d.horaAula,convite:d.convite}));
}
function testarEnvio() {
  const props = PropertiesService.getScriptProperties();
  const email = verificarConta_(props);
  const modelo = JSON.parse(props.getProperty('AULA_MODELO') || 'null');
  if (!modelo || Date.parse(modelo.aula+'T'+modelo.horaAula+':00-04:00') <= Date.now())
    throw new Error('Faça primeiro uma inscrição de teste na prévia com a nova versão.');
  const d = {...modelo,nome:'João Paulo',email};
  for (const lembrar of [false,true]) {
    const msg = mensagemAula_(d,email,lembrar);
    msg.subject = '[TESTE] '+msg.subject;
    MailApp.sendEmail(msg);
  }
}

// A consulta pública não envia dados da planilha e reflete pausas e cancelamentos.
function aulaDoSite_() {
  const resposta = UrlFetchApp.fetch('https://affluente.com.br/api/aula?convite=1');
  const atual = JSON.parse(resposta.getContentText());
  if (atual.proxima === null) return null;
  const d = {aula:atual.proxima.data,horaAula:atual.proxima.hora,convite:atual.convite};
  validarAula_(d);
  return d;
}
function lembrarAula() { processarAula_(true); }
function tentarNovamente() { processarAula_(false); }
function processarAula_(lembrar) {
  const props = PropertiesService.getScriptProperties();
  if (!ativo_(props)) return;
  const agora = new Date(Date.now());
  const hoje = Utilities.formatDate(agora,FUSO_AULA,'yyyy-MM-dd');
  if (lembrar && (new Date(hoje+'T12:00:00Z').getUTCDay() !== 2 ||
      Utilities.formatDate(agora,FUSO_AULA,'HH') !== '09')) return;
  const aba = SpreadsheetApp.openById(props.getProperty('PLANILHA_ID')).getSheetByName('Aula');
  const total = aba.getLastRow();
  if (total < 2) return;
  const linhas = aba.getRange(1,1,total,CABECALHO.length).getValues();
  if (CABECALHO.some((k,i) => k !== linhas[0][i])) throw new Error('Confira o cabeçalho da aba Aula.');
  const objeto = valores => Object.fromEntries(CABECALHO.map((k,i)=>[k,valores[i]]));
  const dados = linhas.slice(1).map(objeto);
  const email = d => String(d.email).trim().toLowerCase();
  const bloqueados = new Set(dados.filter(d=>String(d.erroEnvio).trim().toUpperCase()==='PARAR').map(email));
  const enviados = new Set(dados.filter(d=>d.aula===hoje && d.lembreteEnviadoEm).map(email));
  // Só a primeira inscrição elegível por destinatário pode receber o lembrete.
  const selecionados = new Set();
  const candidato = d => {
    if (testeInterno_(d) || bloqueados.has(email(d)) || d.erroEnvio === 'PRÉVIA' ||
        String(d.erroEnvio).trim().toUpperCase() === 'PARAR') return false;
    if (lembrar) {
      const idade = Date.now()-Date.parse(d.enviadoEm);
      return d.aula===hoje && !enviados.has(email(d)) && !d.lembreteEnviadoEm &&
        idade>=2*UMA_HORA && (d.emailEnviadoEm || /^PENDENTE\||^Falha após/.test(d.erroEnvio));
    }
    const falha = /^PENDENTE\|([123])\|(\d+)$/.exec(d.erroEnvio);
    return !d.emailEnviadoEm && falha && Number(falha[2])<=Date.now();
  };
  if (!dados.some(candidato)) return;
  const aula = aulaDoSite_();
  const remetente = props.getProperty('EMAIL_AVISO');
  if (lembrar && (!aula || aula.aula!==hoje)) return;
  for (let i=0;i<dados.length;i++) {
    if (!candidato(dados[i])) continue;
    if (lembrar && selecionados.has(email(dados[i]))) continue;
    selecionados.add(email(dados[i]));
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const linha = i+2;
      const d = objeto(aba.getRange(linha,1,1,CABECALHO.length).getValues()[0]);
      if (d.idEnvio!==dados[i].idEnvio || !candidato(d)) continue;
      const pausa = d.aula === 'A confirmar';
      if (!pausa && (!aula || d.aula !== aula.aula)) {
        // Nunca enviar um convite de outra turma.
        if (!lembrar && aula) gravar_(aba,linha,'erroEnvio','Conferir data da inscrição antes de reenviar.');
        continue;
      }
      const registro = pausa ? d : {...d,...aula};
      if (lembrar) {
        if (Utilities.formatDate(new Date(Date.now()),FUSO_AULA,'HH') !== '09') break;
        // Reservar antes do envio impede que outra execução use a mesma linha.
        gravar_(aba,linha,'lembreteEnviadoEm','CONFERIR');
        SpreadsheetApp.flush();
        enviados.add(email(d));
        try {
          MailApp.sendEmail(mensagemAula_(registro,remetente,true));
          gravar_(aba,linha,'lembreteEnviadoEm',new Date(Date.now()).toISOString());
        } catch (_) {
          if (!d.erroEnvio) gravar_(aba,linha,'erroEnvio','Conferir envio do lembrete.');
          avisarFalha_(remetente,linha,'lembrete');
        }
      } else {
        const tentativa = Number(d.erroEnvio.split('|')[1]);
        if (!confirmarAula_(aba,linha,registro,remetente,tentativa))
          avisarFalha_(remetente,linha,'confirmação, tentativa '+tentativa+' de 3');
      }
      SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
  }
}
function avisarFalha_(email,linha,etapa) {
  try {
    MailApp.sendEmail(email,'Affluente | Falha no envio da aula',
      'Confira a linha '+linha+' da aba Aula. Etapa de '+etapa+'.');
  } catch (_) { /* A indicação na própria linha permanece mesmo sem cota. */ }
}
