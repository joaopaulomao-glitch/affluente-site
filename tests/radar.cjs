// Google simulado em memória. Nenhum serviço de e-mail ou planilha real.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const crypto = require("node:crypto");

function simular() {
  const s = { agora: Date.parse("2027-01-05T14:00Z"), mensagens: [], cota: 1500, travado: false };
  const abas = s.abas = {};
  function inserir(nome) {
    const rows = abas[nome] = [];
    return {
      getLastRow: () => rows.length, getMaxRows: () => 1000, getMaxColumns: () => 26,
      getLastColumn: () => rows[0]?.length || 0, getFilter: () => null, setFrozenRows() {},
      getRange(i,j,h=1,w=1) {
        return {
          getValues: () => Array.from({length:h},(_,a) =>
            Array.from({length:w},(_,b) => rows[i+a-1]?.[j+b-1] ?? "")),
          setValues(v) {
            assert.equal(v.length,h);
            v.forEach((r,a) => {
              assert.equal(r.length,w);
              rows[i+a-1] ??= [];
              r.forEach((x,b) => rows[i+a-1][j+b-1]=x);
            });
            return this;
          },
          setValue(v) { return this.setValues([[v]]) },
          setNumberFormat(){return this}, setFontWeight(){return this}, setFontColor(){return this},
          setBackground(){return this}, setNote(){return this},
          createTextFinder(v) { return { matchEntireCell(){return this}, findNext(){
            const n=rows.findIndex(r=>r[j-1]===v);
            return n<0?null:{getRow:()=>n+1};
          } } },
        };
      },
    };
  }
  const tabs = { Radar: inserir("Radar") };
  abas.Radar.push(["idEnvio","enviadoEm","pagina","origem","nome","email","empresa"]);
  const livro = { getSheetByName:n=>tabs[n], insertSheet:n=>tabs[n]=inserir(n),
    getSpreadsheetTimeZone:()=>"America/Manaus", getId:()=>"teste",getUrl:()=>"teste" };
  const p=s.p={ PLANILHA_ID:"teste",PLANILHA_CHAVE:crypto.randomUUID(),EMAIL_AVISO:"teste@affluente.com.br" };
  const props={ getProperty:k=>p[k]??null, setProperty(k,v){p[k]=v;return this},
    deleteProperty(k){delete p[k];return this} };
  class Agora extends Date {
    constructor(...a){super(...(a.length?a:[s.agora]))}
    static now(){return s.agora}
  }
  const g=s.g=vm.createContext({
    Date:Agora, console:{log:m=>s.log=m},
    PropertiesService:{getScriptProperties:()=>props},
    SpreadsheetApp:{openById:()=>livro,getActiveSpreadsheet:()=>livro,flush(){}},
    Session:{getEffectiveUser:()=>({getEmail:()=>p.EMAIL_AVISO}),getScriptTimeZone:livro.getSpreadsheetTimeZone},
    ContentService:{MimeType:{JSON:1},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})},
    LockService:{getScriptLock:()=>{
      let pegou=false;
      return {tryLock(){if(s.travado)return false;return s.travado=pegou=true},
        waitLock(){assert.ok(this.tryLock())},hasLock:()=>pegou,releaseLock(){s.travado=pegou=false}};
    }},
    Utilities:{getUuid:()=>crypto.randomUUID(),DigestAlgorithm:{SHA_256:"sha256"},Charset:{UTF_8:"utf8"},
      computeDigest:(alg,t)=>[...crypto.createHash(alg).update(t).digest()],
      base64EncodeWebSafe:b=>Buffer.from(b).toString("base64url"),
      formatDate:(d,z,f)=>{
        assert.equal(z,"America/Manaus");
        const iso=new Date(+d-14400000).toISOString();
        return f==="HH"?iso.slice(11,13):iso.slice(0,10);
      }},
    MailApp:{getRemainingDailyQuota:()=>s.cota,sendEmail(m){
      if(typeof m!=="object")return;
      s.aoEnviar?.(m);
      s.mensagens.push(m); s.cota--;
    }},
  });
  for (const arquivo of ["planilha","radar"])
    vm.runInContext(fs.readFileSync("google/"+arquivo+".gs","utf8"),g);
  s.post=d=>g.doPost({postData:{contents:JSON.stringify({chave:p.PLANILHA_CHAVE,ambiente:"production",...d})}});
  s.inscrever=(email="nome@example.invalid",extras={})=>{
    assert.ok(s.post({tipo:"radar",idEnvio:crypto.randomUUID(),enviadoEm:new Date(s.agora).toISOString(),
      pagina:"/radar",nome:"Pessoa",email,...extras}).ok);
    return abas.Radar.at(-1);
  };
  s.sair=codigo=>s.post({tipo:"radarSair",codigo});
  return s;
}

test("Radar 1 | sete colunas, transição, origem incerta e preparação repetida",()=>{
  const s=simular(),r=s.abas.Radar;
  s.inscrever();s.inscrever(undefined,{nome:"TESTE INTERNO"});
  assert.equal(r[0].length,7);
  assert.deepEqual([...s.g.prepararRadar()],[2]);
  assert.equal(r[0].length,10);assert.equal(r[1][7],"");assert.equal(r[2][7],"Teste");
  const original=JSON.stringify(s.abas);
  s.g.prepararRadar();assert.equal(JSON.stringify(s.abas),original);
  delete s.p.RADAR_PREPARADO;
  s.inscrever(); // ainda na versão antiga
  assert.deepEqual([...s.g.prepararRadar()],[2,4]);
  s.p.CONFIRMACOES="PRODUCAO";
  const a=s.inscrever(undefined,{situacao:"Teste",codigoSaida:"forjado"});
  assert.equal(a[7],"Ativo");assert.notEqual(a[8],a[0]);assert.notEqual(a[8],"forjado");
  assert.ok(s.mensagens.at(-1).body.includes("radar/sair?c="+a[8]));
  assert.equal(s.inscrever(undefined,{ambiente:"preview"})[7],"Teste");
  assert.equal(s.inscrever(undefined,{nome:"TESTE INTERNO"})[7],"Teste");
});
test("Radar 2 | confirmação, repetição, prévia e retorno sem reusar saída",()=>{
  const s=simular();s.g.prepararRadar();
  const a=s.inscrever(),b=s.inscrever("NOME@example.invalid");
  assert.equal(s.post({tipo:"radarSair",codigo:a[8],ambiente:"preview"}).ok,false);
  assert.equal(a[7],"Ativo");assert.ok(s.sair(a[8]).ok);
  assert.equal(a[7],"Saiu");assert.equal(b[7],"Saiu");assert.ok(a[9]);assert.equal(a[4],"");
  const c=s.inscrever();
  assert.deepEqual(s.sair(crypto.randomUUID()),s.sair(a[8]));assert.equal(c[7],"Ativo");
  assert.equal(s.post({tipo:"radarSair",codigo:c[8],chave:"incorreta"}).ok,false);
});
