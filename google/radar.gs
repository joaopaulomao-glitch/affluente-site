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
    aba.getRange(i+2,3,1,8).setNumberFormat('@').setValues([
      ['','','',textoSeguro(linhas[i][5]),'','Saiu',linhas[i][8],agora]
    ]);
  });
  SpreadsheetApp.flush();
  return resposta(true);
}
