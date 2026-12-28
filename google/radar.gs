// No mesmo projeto de planilha.gs. Não há endereços de assinantes nas propriedades.
const EXTRAS_RADAR = ['situacao','codigoSaida','saiuEm'];
const COL_RADAR = ['idEnvio','enviadoEm','pagina','origem','nome','email','empresa',...EXTRAS_RADAR];
const COL_EDICOES = ['edicao','assunto','texto','link','enviarEm','situacao','testadoEm','concluidoEm'];
const COL_ENVIOS = ['edicao','codigoSaida','estado','quando'];
const SITE_RADAR = 'https://affluente.com.br/radar/';
const COD_RADAR = /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

function linkSaidaRadar_(codigo) {
  return SITE_RADAR + 'sair?c=' + encodeURIComponent(codigo);
}
function comTravaRadar_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    const valor = fn();
    SpreadsheetApp.flush();
    return valor;
  } finally { lock.releaseLock(); }
}
function conferirRadar_(aba, colunas) {
  if (!aba || aba.getLastColumn() !== colunas.length ||
      aba.getRange(1,1,1,colunas.length).getValues()[0].some((v,i) => v !== colunas[i]))
    throw new Error('Confira os títulos e a ordem das colunas do Radar.');
  return aba;
}
function linhasRadar_(aba, colunas) {
  conferirRadar_(aba, colunas);
  const n = aba.getLastRow() - 1;
  return n > 0 ? aba.getRange(2,1,n,colunas.length).getValues() : [];
}
function criarAbaRadar_(livro, nome, colunas) {
  const aba = livro.getSheetByName(nome) || livro.insertSheet(nome);
  if (!aba.getLastRow()) {
    aba.getRange(1,1,1,colunas.length).setValues([colunas]).setFontWeight('bold');
    aba.setFrozenRows(1);
    aba.getRange(2,1,aba.getMaxRows()-1,1).setNumberFormat('@');
    if (nome === 'Edições') {
      aba.getRange(2,5,aba.getMaxRows()-1,1).setNumberFormat('dd/MM/yyyy HH:mm');
      aba.getRange(2,2,aba.getMaxRows()-1,3).setNumberFormat('@');
    }
  }
  conferirRadar_(aba, colunas);
}
function prepararRadar() {
  const props = PropertiesService.getScriptProperties();
  verificarConta_(props);
  const livro = SpreadsheetApp.getActiveSpreadsheet();
  if (!livro || livro.getId() !== props.getProperty('PLANILHA_ID') ||
      livro.getSpreadsheetTimeZone() !== FUSO_AULA || props.getProperty('RADAR_ATIVO') === 'SIM')
    throw new Error('Confira a planilha original, o fuso de Manaus e desligue o Radar.');
  const pendentes = comTravaRadar_(() => {
    const aba = livro.getSheetByName('Radar');
    if (!aba) throw new Error('Aba Radar original ausente.');
    const n = aba.getLastColumn();
    conferirRadar_(aba, n === 7 ? COL_RADAR.slice(0,7) : COL_RADAR);
    const filtro = aba.getFilter();
    if (filtro && (filtro.getRange().getColumn() !== 1 || filtro.getRange().getNumColumns() < 10))
      throw new Error('Anote os critérios e remova o filtro da aba Radar. Depois refaça de A até J.');
    if (n === 7) {
      if (aba.getMaxColumns() < 10) aba.insertColumnsAfter(aba.getMaxColumns(),10-aba.getMaxColumns());
      aba.getRange(1,8,1,3).setValues([EXTRAS_RADAR]).setFontWeight('bold')
        .setBackground('#16354D').setFontColor('#ffffff');
      SpreadsheetApp.flush();
    }
    const duvidas = [];
    const linhas = linhasRadar_(aba,COL_RADAR);
    const extras = linhas.map((r,i) => {
      if (!r[0]) return r.slice(7);
      // O formato antigo não registrava o ambiente. Nunca presumir consentimento.
      let situacao = r[7];
      if (testeInterno_(r)) situacao = 'Teste';
      if (!situacao) duvidas.push(i+2);
      if (situacao && !['Ativo','Saiu','Teste','Inválido'].includes(situacao))
        throw new Error('Confira a situação na linha ' + (i+2));
      return [situacao, r[8] || Utilities.getUuid(), r[9]];
    });
    if (extras.length) aba.getRange(2,8,extras.length,3).setValues(extras);
    criarAbaRadar_(livro,'Edições',COL_EDICOES);
    criarAbaRadar_(livro,'Envios Radar',COL_ENVIOS);
    SpreadsheetApp.flush();
    props.setProperty('RADAR_PREPARADO','SIM');
    return duvidas;
  });
  console.log(pendentes.length ? 'Conferir a origem das linhas da aba Radar: ' + pendentes.join(', ')
    : 'Radar preparado. Nenhuma origem pendente.');
  return pendentes;
}
function emailRadar_(v) { return String(v || '').trim().toLowerCase(); }
function recentesRadar_(linhas) {
  const ultimas = new Map();
  linhas.forEach(r => {
    const email = emailRadar_(r[5]);
    if (!email || r[7] === 'Teste' || testeInterno_(r)) return;
    const anterior = ultimas.get(email);
    if (!anterior || (Date.parse(r[1]) || 0) >= (Date.parse(anterior[1]) || 0)) ultimas.set(email,r);
  });
  return ultimas;
}
function sairRadar_(data, props, lock) {
  if (typeof data.codigo !== 'string' || !COD_RADAR.test(data.codigo)) return resposta(true);
  if (props.getProperty('RADAR_PREPARADO') !== 'SIM' || !lock.tryLock(8000)) return resposta(false);
  const aba = SpreadsheetApp.openById(props.getProperty('PLANILHA_ID')).getSheetByName('Radar');
  const linhas = linhasRadar_(aba,COL_RADAR);
  const alvo = linhas.find(r => r[8] === data.codigo);
  if (!alvo || alvo[7] === 'Saiu' || alvo[7] === 'Teste') return resposta(true);
  if (data.ambiente !== 'production') return resposta(false);
  const email = emailRadar_(alvo[5]);
  if (!email) return resposta(true);
  const agora = new Date().toISOString();
  // Primeiro as linhas antigas. Uma interrupção ainda permite repetir a confirmação.
  const indices = linhas.map((r,i) => i).filter(i => emailRadar_(linhas[i][5]) === email &&
    linhas[i][7] !== 'Teste' && linhas[i][7] !== 'Saiu' && linhas[i] !== alvo);
  indices.push(linhas.indexOf(alvo));
  indices.forEach(i => {
    aba.getRange(i+2,6).setNote('');
    aba.getRange(i+2,3,1,8).setNumberFormat('@').setValues([
      ['','','',textoSeguro(linhas[i][5]),'','Saiu',linhas[i][8],agora]
    ]);
  });
  SpreadsheetApp.flush();
  return resposta(true);
}

// Parte 2. A única fonte de destinatários é a aba Radar.
const MES_RADAR = /^20\d{2}-(0[1-9]|1[0-2])$/;
function destinoRadar_(link) {
  return typeof link === 'string' && link.length <= 1800 &&
    /^https:\/\/(?:affluente\.com\.br|drive\.google\.com)\/[^\s<>"'\\]+$/.test(link) &&
    !/^https:\/\/affluente\.com\.br\/radar\/ler(?:[/?#]|$)/i.test(link);
}
function escaparRadar_(v) {
  return String(v).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);
}
function mensagemRadar_(ed, dono, pessoa) {
  const teste = !pessoa;
  const ler = teste ? ed[3] : SITE_RADAR + 'ler?e=' + ed[0];
  const sair = linkSaidaRadar_(teste ? 'teste' : pessoa[8]);
  const saudacao = teste ? 'Olá!' : 'Olá, ' + String(pessoa[4]).trim() + '!';
  const rodape = 'Você recebe este e-mail porque se cadastrou no Radar Affluente. Não quero mais receber: ';
  const html = escaparRadar_;
  return {
    name:'João Paulo, da Affluente', replyTo:dono, to:teste ? dono : emailRadar_(pessoa[5]),
    subject:(teste ? '[TESTE] ' : '') + ed[1],
    body:saudacao+'\n\n'+ed[2]+'\n\nLer o Radar: '+ler+'\n\n'+rodape+sair,
    htmlBody:'<p>'+html(saudacao)+'</p><p>'+html(ed[2]).replace(/\r?\n/g,'<br>')+
      '</p><p><a href="'+html(ler)+'">Ler o Radar em PDF</a></p><p>'+rodape+
      '<a href="'+html(sair)+'">Sair da lista</a></p>'
  };
}
function abrirRadar_(props) {
  const livro = SpreadsheetApp.openById(props.getProperty('PLANILHA_ID'));
  if (props.getProperty('RADAR_PREPARADO') !== 'SIM' || livro.getSpreadsheetTimeZone() !== FUSO_AULA)
    throw new Error('Prepare o Radar e confira o fuso de Manaus.');
  return { radar:livro.getSheetByName('Radar'), ed:livro.getSheetByName('Edições'),
    envios:livro.getSheetByName('Envios Radar') };
}
function edicoesRadar_(aba) {
  const linhas = linhasRadar_(aba,COL_EDICOES);
  const ids = new Set();
  return linhas.map((e,i) => {
    if (!e[0] && !e[5]) return null;
    if (!MES_RADAR.test(e[0]) || ids.has(e[0])) throw new Error('Confira o mês da edição na linha '+(i+2));
    ids.add(e[0]);
    return {e, n:i+2};
  }).filter(Boolean);
}
function assinaturaRadar_(e) {
  const texto = JSON.stringify(e.slice(0,5));
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8));
}
function validaRadar_(e) {
  return MES_RADAR.test(e[0]) && typeof e[1] === 'string' && e[1].trim() &&
    e[1].length <= 180 && !/[\r\n]/.test(e[1]) && typeof e[2] === 'string' &&
    e[2].trim() && e[2].length <= 15000 && destinoRadar_(e[3]) &&
    e[4] instanceof Date && Number.isFinite(+e[4]) && !e[7];
}
function testarRadar() {
  const props = PropertiesService.getScriptProperties();
  const dono = verificarConta_(props);
  const {ed} = abrirRadar_(props);
  const rascunhos = edicoesRadar_(ed).filter(x=>x.e[5]==='Rascunho');
  if (rascunhos.length !== 1 || !validaRadar_(rascunhos[0].e))
    throw new Error('Deixe um único Rascunho completo. Confira mês, assunto, texto, link e data com hora.');
  const {e} = rascunhos[0];
  const id = e[0];
  if (props.getProperty('inicioRadar:'+id)) throw new Error('Essa edição já começou.');
  const assinatura = assinaturaRadar_(e);
  props.deleteProperty('testeRadar:'+id);
  MailApp.sendEmail(mensagemRadar_(e,dono,null));
  comTravaRadar_(() => {
    const atual = edicoesRadar_(ed).find(x=>x.e[0]===id);
    if (!atual || atual.e[5] !== 'Rascunho' || assinaturaRadar_(atual.e) !== assinatura)
      throw new Error('A edição mudou. Teste novamente.');
    const instante = new Date().toISOString();
    ed.getRange(atual.n,7).setNumberFormat('@').setValue(instante);
    props.setProperty('testeRadar:'+id,assinatura+'|'+instante);
  });
}
function horarioRadar_(props) {
  const h = Number(Utilities.formatDate(new Date(),FUSO_AULA,'HH'));
  return h >= 8 && h < 18 && props.getProperty('RADAR_ATIVO') === 'SIM';
}
function prontaRadar_(e,props) {
  return ['Aprovado','Enviando'].includes(e[5]) && validaRadar_(e) &&
    +e[4] <= Date.now() && !!e[6] &&
    props.getProperty('testeRadar:'+e[0]) === assinaturaRadar_(e)+'|'+e[6] &&
    (e[5] === 'Aprovado' || !!props.getProperty('inicioRadar:'+e[0]));
}
// A correspondência entre códigos e e-mails só existe em memória.
// Um novo cadastro pode mudar o código sem liberar outro envio da mesma edição.
function filaRadar_(abas,id) {
  const registros = linhasRadar_(abas.radar,COL_RADAR);
  const porCodigo = new Map(registros.filter(r=>r[8]).map(r=>[r[8],emailRadar_(r[5])]));
  const historico = new Map();
  linhasRadar_(abas.envios,COL_ENVIOS).forEach((v,i) => {
    if (v[0] !== id) return;
    const email = porCodigo.get(v[1]);
    if (email) historico.set(email,{n:i+2,estado:v[2],codigo:v[1]});
  });
  const fila = new Map();
  const posicoes = new Map(registros.map((r,i)=>[r,i+2]));
  recentesRadar_(registros).forEach((r,email) => {
    if (r[7] !== 'Ativo' || !COD_RADAR.test(r[8]) ||
        !/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) return;
    const anterior = historico.get(email);
    if (anterior && (anterior.estado !== 'FALHA' ||
        abas.envios.getRange(anterior.n,3).getNote() !== 'Tentativa 1')) return;
    fila.set(email,{codigo:r[8],linha:posicoes.get(r),anterior});
  });
  return fila;
}
// O turno exclui outros lotes. A trava só cobre a releitura e a reserva de uma linha.
// Se a aba cresceu ou foi reordenada, aguarde a próxima leitura completa.
function reservarRadar_(abas,props,id,email,candidato,total,turno) {
  return comTravaRadar_(() => {
    const atual = edicoesRadar_(abas.ed).find(x=>x.e[0]===id);
    if (!atual || !prontaRadar_(atual.e,props) || !horarioRadar_(props) ||
        props.getProperty('turnoRadar') !== turno) return null;
    if (!candidato) {
      if (!filaRadar_(abas,id).size) {
        abas.ed.getRange(atual.n,8).setNumberFormat('@').setValue(new Date().toISOString());
        abas.ed.getRange(atual.n,6).setValue('Enviada');
      }
      return null;
    }
    if (abas.radar.getLastRow() !== total) return null;
    const r = abas.radar.getRange(candidato.linha,1,1,COL_RADAR.length).getValues()[0];
    if (emailRadar_(r[5]) !== email || r[8] !== candidato.codigo || r[7] !== 'Ativo' ||
        testeInterno_(r)) return {pular:true};
    const n = candidato.anterior && candidato.anterior.n;
    if (n) {
      const v = abas.envios.getRange(n,1,1,4).getValues()[0];
      if (v[0] !== id || v[1] !== candidato.anterior.codigo || v[2] !== 'FALHA' ||
          abas.envios.getRange(n,3).getNote() !== 'Tentativa 1') return {pular:true};
    }
    const linha = n || abas.envios.getLastRow()+1;
    if (linha > abas.envios.getMaxRows()) abas.envios.insertRowAfter(linha-1);
    const instante = new Date().toISOString();
    if (!props.getProperty('inicioRadar:'+id)) {
      props.setProperty('pdfRadar:'+id,atual.e[3]);
      props.setProperty('inicioRadar:'+id,instante);
    }
    if (atual.e[5] === 'Aprovado') abas.ed.getRange(atual.n,6).setValue('Enviando');
    abas.envios.getRange(linha,1,1,4).setNumberFormat('@').setValues([[id,r[8],'CONFERIR',instante]]);
    abas.envios.getRange(linha,3).setNote(n ? 'Tentativa 2' : 'Tentativa 1');
    return {linha,r,e:atual.e};
  });
}
function finalizarRadar_(aba,item,estado) {
  comTravaRadar_(() => {
    const v = aba.getRange(item.linha,1,1,4).getValues()[0];
    if (v[0] !== item.e[0] || v[1] !== item.r[8] || v[2] !== 'CONFERIR')
      throw new Error('Confira a ordem das linhas em Envios Radar.');
    aba.getRange(item.linha,3,1,2).setValues([[estado,new Date().toISOString()]]);
  });
}
function enviarRadar() {
  const props = PropertiesService.getScriptProperties();
  if (!horarioRadar_(props)) return;
  const dono = verificarConta_(props);
  const abas = abrirRadar_(props);
  const inicio = Date.now();
  // Uma execução por vez, sem ocupar a trava dos formulários durante o envio.
  const turno = comTravaRadar_(() => {
    const anterior = props.getProperty('turnoRadar');
    if (anterior && inicio-Number(anterior.split('|')[0]) < 420000) return '';
    const valor = inicio+'|'+Utilities.getUuid();
    props.setProperty('turnoRadar',valor);
    return valor;
  });
  if (!turno) return;
  try {
    const limite = Math.min(100,MailApp.getRemainingDailyQuota()-200);
    let tentativas = 0;
    for (const {e} of edicoesRadar_(abas.ed)) {
      if (!prontaRadar_(e,props)) continue;
      const id = e[0];
      const total = abas.radar.getLastRow();
      const candidatos = filaRadar_(abas,id);
      for (const [email,candidato] of candidatos) {
        if (tentativas >= limite || Date.now()-inicio > 240000 || !horarioRadar_(props) ||
            MailApp.getRemainingDailyQuota() <= 200) return;
        const item = reservarRadar_(abas,props,id,email,candidato,total,turno);
        if (!item) break;
        if (item.pular) continue;
        tentativas++;
        const msg = mensagemRadar_(item.e,dono,item.r);
        let estado = 'ENVIADO';
        try { MailApp.sendEmail(msg); }
        catch (erro) {
          // Uma resposta incerta nunca pode liberar uma repetição automática.
          estado = /invalid (email|recipient|address|argument)|quota|cota|limit exceeded|too many times|endereço inválido/i.test(String(erro))
            ? 'FALHA' : 'CONFERIR';
        }
        finalizarRadar_(abas.envios,item,estado);
      }
      // Cadastros novos e a primeira falha ficam para a próxima execução.
      reservarRadar_(abas,props,id,null,null,total,turno);
    }
  } finally {
    comTravaRadar_(() => {
      if (props.getProperty('turnoRadar') === turno) props.deleteProperty('turnoRadar');
    });
  }
}

// Parte 3. O destino é o link aprovado na aba Edições quando o envio começou.
// A leitura continua disponível com a lista pausada ou a contagem indisponível.
function lerRadar_(data,props,lock) {
  const id = data.edicao;
  if (typeof id !== 'string' || !MES_RADAR.test(id)) return resposta(false);
  const link = props.getProperty('pdfRadar:'+id);
  if (!destinoRadar_(link) || !props.getProperty('inicioRadar:'+id)) return resposta(false);
  try {
    if (data.ambiente === 'production' && lock.tryLock(1000)) {
      const k = 'cliquesRadar:'+id;
      props.setProperty(k, String(Number(props.getProperty(k) || 0)+1));
    }
  } catch (_) { /* A contagem é aproximada. */ }
  return ContentService.createTextOutput(JSON.stringify({ok:true,link})).setMimeType(ContentService.MimeType.JSON);
}
function resumirRadar() {
  const props = PropertiesService.getScriptProperties();
  if (!horarioRadar_(props)) return;
  const dono = verificarConta_(props);
  const abas = abrirRadar_(props);
  const dia = d=>Utilities.formatDate(d,FUSO_AULA,'yyyy-MM-dd');
  for (const {e} of edicoesRadar_(abas.ed)) {
    const id = e[0], chave = 'resumoRadar:'+id;
    const fim = new Date(e[7]);
    if (e[5] !== 'Enviada' || !e[7] || !Number.isFinite(+fim) || dia(fim) >= dia(new Date()) ||
        props.getProperty(chave) || !horarioRadar_(props) || MailApp.getRemainingDailyQuota() <= 200) continue;
    const envio = linhasRadar_(abas.envios,COL_ENVIOS);
    const contar = estado=>envio.filter(v=>v[0]===id && v[2]===estado).length;
    const inicio = Date.parse(props.getProperty('inicioRadar:'+id) || e[7]);
    const saidas = new Set(linhasRadar_(abas.radar,COL_RADAR)
      .filter(r=>r[7]==='Saiu' && Date.parse(r[9]) >= inicio).map(r=>emailRadar_(r[5])));
    const pendentes = [];
    envio.forEach((v,i)=>{ if (v[0]===id && v[2]==='CONFERIR') pendentes.push(i+2); });
    const texto = [
      'Enviados: '+contar('ENVIADO'), 'Falhas: '+contar('FALHA'),
      'A conferir: '+pendentes.length, 'Saídas desde o início do envio: '+saidas.size,
      'Cliques aproximados: '+(props.getProperty('cliquesRadar:'+id)||0),
      'Os cliques incluem verificações automáticas. Não medimos aberturas.',
      pendentes.length ? 'Confira as linhas de Envios Radar antes de agir: '+pendentes.join(', ') : '',
      'Confira as devoluções na caixa de entrada e marque os endereços inválidos na planilha.'
    ].join('\n');
    const reservado = comTravaRadar_(()=>{
      if (props.getProperty(chave) || !horarioRadar_(props)) return false;
      props.setProperty(chave,'CONFERIR');
      return true;
    });
    if (!reservado) continue;
    MailApp.sendEmail({to:dono,subject:'Radar Affluente | Resumo de '+id,body:texto});
    props.setProperty(chave,'ENVIADO');
  }
}
