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
function configurarPlanilha() {
  const props=PropertiesService.getScriptProperties();
  const documento=SpreadsheetApp.getActiveSpreadsheet();
  if(!documento)throw new Error('Abra o editor a partir da planilha.');
  props.setProperty('PLANILHA_ID',documento.getId());
  if(!props.getProperty('PLANILHA_CHAVE'))props.setProperty('PLANILHA_CHAVE',Utilities.getUuid()+Utilities.getUuid());
  if(!props.getProperty('EMAIL_AVISO'))props.setProperty('EMAIL_AVISO',Session.getEffectiveUser().getEmail());
  MailApp.getRemainingDailyQuota();
}
function doPost(e) {
  const lock=LockService.getScriptLock();
  try {
    const props=PropertiesService.getScriptProperties();
    const data=JSON.parse(e.postData.contents);
    const chave=props.getProperty('PLANILHA_CHAVE');
    const aviso=props.getProperty('EMAIL_AVISO');
    if(!chave||data.chave!==chave||!aviso)return resposta(false);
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
    try {
      MailApp.sendEmail(aviso,'Affluente | Novo registro em '+nome,
        'Confira a aba '+nome+', linha '+(ultima+1)+'.\n'+livro.getUrl());
    }catch(erro){
      aba.getRange(ultima+1,1).setNote('Aviso por e-mail pendente. Confira o limite diário do Google.');
    }
    return resposta(true);
  }catch(erro){return resposta(false)}
  finally{if(lock.hasLock())lock.releaseLock()}
}
