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
    const rows = abas[nome] = [], notas = {};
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
          setBackground(){return this}, setNote(v){notas[i+","+j]=v;return this}, getNote(){return notas[i+","+j]},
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
function edicao() {
  const s=simular();s.g.prepararRadar();
  s.ed=["2027-01","Assunto","<texto>","https://drive.google.com/file/d/exemplo/view",new s.g.Date(s.agora),"Rascunho","",""];
  s.abas["Edições"].push(s.ed);
  s.g.testarRadar();
  s.teste=s.mensagens.pop();
  s.p.RADAR_ATIVO="SIM";
  s.ed[5]="Aprovado";
  s.enviar=()=>s.g.enviarRadar();
  s.envios=s.abas["Envios Radar"];
  return s;
}
test("Radar 3 e 8 | só ativos, sem duplicar, saída, retorno e prévia",()=>{
  const s=edicao();
  const a=s.inscrever();s.inscrever("NOME@example.invalid",{nome:"<nome>"});
  const b=s.inscrever("saiu@example.invalid");s.sair(b[8]);
  s.inscrever("fora@example.invalid",{ambiente:"preview"});
  s.inscrever("interno@example.invalid",{nome:"TESTE INTERNO"});
  s.inscrever("invalido@example.invalid")[7]="Inválido";
  s.inscrever("voltou@example.invalid").splice(7,1,"Saiu");s.inscrever("voltou@example.invalid");
  s.enviar();s.enviar();
  assert.equal(s.ed[5],"Enviada");
  assert.deepEqual(s.mensagens.map(m=>m.to),["nome@example.invalid","voltou@example.invalid"]);
  assert.equal(s.envios.length,3);
  assert.ok(!JSON.stringify(s.envios).includes("@"));
  assert.notEqual(s.envios[1][1],a[8]);
  const msg=s.mensagens[0];
  assert.match(msg.htmlBody,/&lt;nome&gt;/);assert.match(msg.htmlBody,/&lt;texto&gt;/);
  assert.match(msg.body,/radar\/ler\?e=2027-01/);assert.ok(msg.body.includes(s.envios[1][1]));
  assert.ok(!msg.bcc&&!msg.cc);
});
test("Radar 4 | teste corporativo não aprova, trava de conteúdo, data, horário e chave",()=>{
  const s=edicao();s.inscrever();
  assert.equal(s.teste.to,s.p.EMAIL_AVISO);assert.match(s.teste.subject,/^\[TESTE\]/);
  assert.match(s.teste.body,/sair\?c=teste/);
  for(const [i,v] of [[5,"Rascunho"],[5,"Enviando"],[6,""],[1,"Novo"],[2,"Novo"],
      [3,"https://affluente.com.br/outro"],[4,new s.g.Date(s.agora+3600000)]]){
    const antigo=s.ed[i];s.ed[i]=v;s.enviar();s.ed[i]=antigo;
  }
  s.p.RADAR_ATIVO="NAO";s.enviar();s.p.RADAR_ATIVO="SIM";
  s.agora+=8*3600000;s.enviar();
  assert.equal(s.mensagens.length,0);assert.equal(s.envios.length,1);
  s.ed[5]="Rascunho";s.ed[3]="https://drive.google.com.falso.invalid/x";
  assert.throws(()=>s.g.testarRadar());
});
test("Radar 5 e 7 | interrupção, nova inscrição durante o envio e duas execuções",()=>{
  const s=edicao();s.inscrever();s.inscrever("b@example.invalid");
  let livre,ok;
  s.aoEnviar=()=>{
    livre=!s.travado;
    s.g.enviarRadar();
    ok=s.inscrever("c@example.invalid")[7];
    s.aoEnviar=null;
  };
  const gravar=s.g.finalizarRadar_;
  s.g.finalizarRadar_=()=>{throw Error("interrupção")};
  assert.throws(s.enviar,/interrupção/);
  assert.equal(s.envios[1][2],"CONFERIR");assert.equal(livre,true);assert.equal(ok,"Ativo");
  s.g.finalizarRadar_=gravar;
  s.inscrever();s.enviar();s.enviar();
  assert.deepEqual(s.mensagens.map(m=>m.to),["nome@example.invalid","b@example.invalid","c@example.invalid"]);
  assert.equal(s.ed[5],"Enviada");
});
test("Radar 6 | Parar, cota reservada e saída antes do próximo e-mail",()=>{
  const s=edicao();s.inscrever();s.inscrever("b@example.invalid");s.inscrever("c@example.invalid");
  const d=s.inscrever("d@example.invalid");
  s.aoEnviar=()=>{s.ed[5]="Parar";s.aoEnviar=null};
  s.enviar();assert.equal(s.mensagens.length,1);s.ed[5]="Aprovado";s.cota=201;
  s.aoEnviar=()=>{s.sair(d[8]);s.aoEnviar=null};
  s.enviar();assert.equal(s.mensagens.length,2);s.enviar();assert.equal(s.cota,200);
  s.agora+=86400000;s.cota=1500;s.enviar();
  assert.equal(s.mensagens.length,3);assert.equal(s.ed[5],"Enviada");
});
test("Radar | no máximo 100, falha repetida só uma vez e incerteza preservada",()=>{
  const s=edicao();
  for(let i=0;i<101;i++)s.inscrever(i+"@example.invalid");
  let chamadas=0;
  s.aoEnviar=m=>{
    chamadas++;
    if(m.to==="0@example.invalid")throw Error("timeout");
    if(m.to==="1@example.invalid")throw Error("Invalid recipient");
  };
  s.enviar();assert.equal(chamadas,100);assert.equal(s.ed[5],"Enviando");
  s.enviar();s.enviar();
  assert.equal(chamadas,102);assert.equal(s.envios[1][2],"CONFERIR");assert.equal(s.envios[2][2],"FALHA");
  assert.equal(s.ed[5],"Enviada");
});
test("Radar | cliques agregados, falha da contagem e resumo único no dia seguinte",()=>{
  const s=edicao(),a=s.inscrever();s.inscrever("outra@example.invalid");
  const ler=(ambiente="production")=>s.post({tipo:"radarLer",edicao:"2027-01",ambiente});
  assert.equal(ler().ok,false);
  s.aoEnviar=m=>{if(m.to==="outra@example.invalid") throw Error("timeout")};
  s.enviar();s.sair(a[8]);
  s.travado=true;assert.equal(ler().link,s.ed[3]);s.travado=false;
  assert.equal(ler("preview").link,s.ed[3]);ler();ler();
  assert.equal(s.p["cliquesRadar:2027-01"],"2");
  assert.equal(s.post({tipo:"radarLer",edicao:"2027-13"}).ok,false);
  s.g.resumirRadar();assert.equal(s.mensagens.length,1);
  s.agora+=86400000;s.g.resumirRadar();s.g.resumirRadar();
  assert.equal(s.mensagens.length,2);
  const m=s.mensagens.at(-1);assert.equal(m.to,s.p.EMAIL_AVISO);
  for(const trecho of ["Enviados: 1","Falhas: 0","A conferir: 1","envio: 1","aproximados: 2"])
    assert.ok(m.body.includes(trecho));
  assert.ok(!m.body.includes("@"));
});
test("Radar | servidor filtra destinos, preserva PDF e não expõe o código",async t=>{
  const {GET}=require("../app/radar/ler/route.ts");
  const {POST}=require("../app/api/radar/route.ts");
  const antes={...process.env};
  t.after(()=>{for(const k of ["PLANILHA_URL","PLANILHA_CHAVE"]) {
    if(antes[k]===undefined)delete process.env[k];else process.env[k]=antes[k];
  }});
  process.env.PLANILHA_URL="https://example.invalid";
  process.env.PLANILHA_CHAVE=crypto.randomUUID();
  let link="https://affluente.com.br/arquivo.pdf",payload;
  const rede=t.mock.method(global,"fetch",async (u,o)=>{
    payload=JSON.parse(o.body);
    if(!link)throw Error("rede");
    return Response.json({ok:true,link});
  });
  const ler=id=>GET(new Request("https://example.invalid/radar/ler?e="+id+"&nome=ignorar"));
  const sair=codigo=>POST(new Request("https://example.invalid/api/radar",{method:"POST",
    headers:{"Content-Type":"application/json"},body:JSON.stringify({codigo,ambiente:"production"})}));
  assert.equal((await ler("foo")).status,404);
  assert.equal((await sair("teste")).status,200);assert.equal(rede.mock.calls.length,0);
  assert.equal((await ler("2027-01")).headers.get("location"),link);
  assert.deepEqual(Object.keys(payload).sort(),["ambiente","chave","edicao","tipo"]);
  link="";assert.match((await ler("2027-01")).headers.get("location"),/arquivo.pdf$/);
  assert.equal((await sair(crypto.randomUUID())).status,503);
  for(link of ["https://affluente.com.br.falso.invalid/x","https://outra@drive.google.com/x","javascript:alert(1)"])
    assert.equal((await ler("2027-02")).headers.get("location"),"https://affluente.com.br/radar");
  const codigo=crypto.randomUUID();
  assert.deepEqual(await (await sair(codigo)).json(),{ok:true});
  assert.equal(payload.codigo,codigo);assert.equal(payload.ambiente,process.env.VERCEL_ENV||"development");
});
test("Radar | nova inscrição no lote não recebe a edição duas vezes",()=>{
  const s=edicao();s.inscrever();s.inscrever("b@example.invalid");
  s.aoEnviar=()=>{s.aoEnviar=null;s.inscrever();s.inscrever("novo@example.invalid")};
  s.enviar();s.enviar();s.enviar();
  assert.deepEqual(s.mensagens.map(m=>m.to).sort(),["b@example.invalid","nome@example.invalid","novo@example.invalid"]);
  assert.equal(s.ed[5],"Enviada");
});
test("Radar | saída imediata e troca de conteúdo entre duas mensagens",()=>{
  const s=edicao();s.inscrever();const b=s.inscrever("b@example.invalid");
  s.inscrever("c@example.invalid");
  s.aoEnviar=()=>{s.sair(b[8]);s.ed[1]="Outro assunto";s.aoEnviar=null};
  s.enviar();s.enviar();assert.equal(s.mensagens.length,1);
  s.ed[1]="Assunto";s.enviar();
  assert.deepEqual(s.mensagens.map(m=>m.to),["nome@example.invalid","c@example.invalid"]);
});
test("Radar | não envia antes da data efetivamente testada nem com a chave desligada",()=>{
  const s=edicao();s.inscrever();
  s.agora-=60000;s.enviar();s.agora+=60000;
  delete s.p.RADAR_ATIVO;s.enviar();
  assert.equal(s.mensagens.length,0);assert.equal(s.envios.length,1);
});
