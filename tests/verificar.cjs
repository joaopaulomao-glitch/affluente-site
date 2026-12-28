const ts = require("typescript"),
  fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const { test, after } = require("node:test");
require.extensions[".ts"] = (m, f) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(f, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    f,
  );
const { calendario, aulaNaData, proxima, inicio, agenda } = require("../conteudo/aulas.ts");
const { POST } = require("../app/api/registro/route.ts");
const { GET } = require("../app/api/aula/route.ts");
const { campos } = require("../conteudo/campos.ts");
const primeira = aulaNaData("2027-01-26"), t = inicio(primeira);
const real = Date.now;
after(() => { Date.now = real; });
Date.now = () => t - 10000;
test("a-g | horário de Manaus, início, fim e semanas canceladas", () => {
  assert.equal(t, Date.parse("2027-01-26T22:00:00Z"));
  for (const [instante, data, aoVivo] of [
    [t - 86400000, "2027-01-26", false],
    [t - 60000, "2027-01-26", false],
    [t, "2027-02-02", true],
    [t + 1799999, "2027-02-02", true],
    [t + 1800000, "2027-02-02", false],
    [Date.parse("2027-02-02T22:31Z"), "2027-02-16", false],
    [Date.parse("2027-08-31T22:31Z"), "2027-09-14", false],
    [Date.parse("2027-12-14T22:31Z"), "2028-01-04", false],
  ]) {
    const s = calendario(instante);
    assert.equal(s.proxima.data, data);
    assert.equal(s.aoVivo, aoVivo);
    assert.ok(s.troca > instante);
  }
  for (const cancelada of ["02-09", "09-07", "10-12", "11-02", "12-21", "12-28"]) {
    const agora = Date.parse("2027-" + cancelada + "T22:01Z");
    assert.equal(calendario(agora).aberta, false);
    assert.equal(calendario(agora).aoVivo, false);
    assert.ok(inicio(proxima(agora)) > agora);
  }
});
test("Convite individual com início, término e entrada pública", () => {
  const ics = agenda(primeira);
  assert.match(ics, /DTSTART;TZID=America\/Manaus:20270126T180000\r\nDTEND;TZID=America\/Manaus:20270126T183000/);
  assert.match(ics, /LOCATION:https:\/\/affluente.com.br\/entrar/);
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, 1);
  assert.ok(!ics.includes("RRULE"));
});
test("k-m | janela da sala, atualização sem cache e pausa", async () => {
  for (const [min, aberta] of [[-16,false],[-15,true],[-14,true],[0,true],[30,false],[31,false]]) {
    assert.equal(calendario(t + min * 60000).aberta, aberta);
  }
  const resposta = GET();
  assert.match(resposta.headers.get("cache-control"), /no-store/);
  assert.equal((await resposta.json()).agora, Date.now());
  assert.deepEqual(calendario(t, true), { proxima: null, aberta: false, aoVivo: false, troca: null });
});
const chave = crypto.randomUUID();
const abas = {},
  avisos = [];
let travado = false;
const script = {
  Date, // A planilha simulada e o servidor usam o mesmo instante.
  Utilities: { formatDate: () => "2026-12-19" },
  PropertiesService: {
    getScriptProperties: () => ({
      getProperty: (k) => (k === "PLANILHA_CHAVE" ? chave : "teste"),
    }),
  },
  LockService: {
    getScriptLock: () => ({
      tryLock: () => (travado = true),
      hasLock: () => travado,
      releaseLock: () => {
        travado = false;
      },
    }),
  },
  ContentService: {
    MimeType: { JSON: "json" },
    createTextOutput: (s) => ({ setMimeType: () => JSON.parse(s) }),
  },
  MailApp: { sendEmail: (...a) => avisos.push(a) },
  SpreadsheetApp: {
    flush: () => {},
    openById: () => ({
      getUrl: () => "teste",
      getSheetByName: (n) => abas[n],
      insertSheet: (n) => {
        const rows = [];
        return (abas[n] = {
          rows,
          getMaxRows: () => 1000,
          getLastRow: () => rows.length,
          setFrozenRows: () => {},
          appendRow: (r) => rows.push(r),
          getRange: (i, j, len) => ({
            getDisplayValues: () => rows.slice(i - 1, i - 1 + len),
            setValue: (v) => (rows[i - 1][j - 1] = v),
            setNumberFormat() {
              return this;
            },
            setValues: ([row]) => (rows[i - 1] = row),
            getValues: () => [rows[i - 1]],
            createTextFinder: (s) => ({
              matchEntireCell: () => ({
                findNext: () =>
                  rows.some((r) => r[0] === s)
                    ? { getRow: () => 1 + rows.findIndex((r) => r[0] === s) }
                    : null,
              }),
            }),
          }),
        });
      },
    }),
  },
};
vm.createContext(script);
vm.runInContext(fs.readFileSync("google/planilha.gs", "utf8"), script);
for (const tipo of ["aula", "proposta", "radar"])
  test(
    tipo +
      " | gravação, duplicata, campos, rede, configuração, chave e resposta negativa",
    async () => {
      const payload = {
        tipo,
        idEnvio: crypto.randomUUID(),
        aula: primeira.data,
        origem: '{"utm_source":"linkedin"}',
        dados: Object.fromEntries(
          campos[tipo].map((c) => [c.nome, c.opcoes?.[0] || "Teste"]),
        ),
      };
      Object.assign(payload.dados, {
        nome: "=2+2",
        email: "teste@example.invalid",
        whatsapp: "92900000000",
        custo: "7,50",
        horas: "40",
      });
      const post = () =>
        POST(
          new Request("https://example.invalid/api/registro", {
            method: "POST",
            body: JSON.stringify(payload),
            headers: { "Content-Type": "application/json" },
          }),
        );
      delete process.env.PLANILHA_CHAVE;
      assert.equal((await post()).status, 503);
      process.env.PLANILHA_CHAVE = chave;
      process.env.PLANILHA_URL = "https://example.invalid";
      global.fetch = async () => {
        throw Error();
      };
      assert.equal((await post()).status, 503);
      global.fetch = async () => Response.json({ ok: false });
      assert.equal((await post()).status, 502);
      global.fetch = async (url, opt) =>
        Response.json(script.doPost({ postData: { contents: opt.body } }));
      process.env.PLANILHA_CHAVE = "invalida";
      assert.equal((await post()).status, 502);
      process.env.PLANILHA_CHAVE = chave;
      payload.dados.email = "sem arroba";
      assert.equal((await post()).status, 422);
      payload.dados.email = "teste@example.invalid";
      payload.dados.site = "robô";
      assert.equal((await post()).status, 400);
      payload.dados.site = "";
      const count = avisos.length;
      const respostas = await Promise.all([post(), post()]);
      for (const r of respostas) assert.equal((await r.json()).ok, true);
      const { rows } = abas[tipo[0].toUpperCase() + tipo.slice(1)];
      assert.equal(rows.length, 2);
      assert.equal(avisos.length, count + 1);
      assert.ok(rows[1].includes("'=2+2"));
      assert.ok(rows[1][3].includes("linkedin"));
      if (tipo === "aula") assert.ok(rows[1].includes(primeira.data));
      assert.equal(travado, false);
    },
  );
test("i | o servidor registra a nova data mesmo que o formulário envie a anterior", async () => {
  const antes = Date.now;
  Date.now = () => t + 60000;
  try {
    const resp = await POST(new Request("https://example.invalid/api/registro", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo: "aula", aula: primeira.data, idEnvio: crypto.randomUUID(),
        dados: { nome: "TESTE INTERNO", empresa: "Teste", cargo: "Teste",
          whatsapp: "92900000000", email: "teste@example.invalid" },
      }),
    }));
    assert.equal(resp.status, 200);
    const resultado = await resp.json();
    assert.equal(resultado.mudou, true);
    assert.equal(resultado.aula, "2027-02-02");
    assert.ok(abas.Aula.rows.at(-1).includes(resultado.aula));
  } finally {
    Date.now = antes;
    abas.Aula.rows.pop();
  }
});
test("Caracteres de fórmula no início da célula", () => {
  for (const c of ["=", "+", "-", "@", "  ="])
    assert.equal(script.textoSeguro(c + "1"), "'" + c + "1");
});
test("Chegada no começo do dia, quantidade a antecipar e custo da parada", () => {
  const { cenario } = require("../conteudo/cenario.ts");
  for (const [atraso, dia, unidades, custo] of [
    [0, 10, 0, 0],
    [3, 13, 1200, 150000],
    [5, 15, 2000, 250000],
  ]) {
    const c = cenario(atraso);
    assert.deepEqual(
      [c.dias, c.limite, c.chegada, c.antecipar, c.risco],
      [9, 10, dia, unidades, custo],
    );
    assert.equal(c.saldo + c.antecipar, (c.chegada - 1) * c.consumo);
  }
});
for (const tipo of ["aula", "proposta"])
  test(
    tipo +
      " | primeira etapa independente, complemento opcional, chave única, prazo e proteção do cadastro",
    async () => {
      const { complemento } = require("../conteudo/campos.ts");
      assert.equal(
        campos[tipo].filter((c) => !c.opcional).length,
        tipo === "aula" ? 4 : 6,
      );
      assert(complemento[tipo].every((c) => c.opcional));
      const rows = abas[tipo === "aula" ? "Aula" : "Proposta"].rows;
      const id = rows[1][0],
        n = avisos.length;
      const enviar = (dados, idEnvio = id) =>
        POST(
          new Request("https://example.invalid/api/registro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ tipo, idEnvio, dados, complementar: true }),
          }),
        );
      assert.equal((await enviar({})).status, 422);
      assert.equal(
        (await enviar({ ia: "Claude" }, crypto.randomUUID())).status,
        502,
      );
      assert.equal((await enviar({ ia: "abc" })).status, 422);
      if (tipo === "proposta") {
        assert.equal((await enviar({ custo: "-2" })).status, 422);
        assert.equal(rows[1][rows[0].indexOf("custo")], "");
      }
      const dados = {
        ia: "Copilot",
        nome: "Outro",
        ...(tipo === "proposta"
          ? { custo: "45", horas: "40", erp: "=1+1" }
          : { pessoas: "4 a 6" }),
      };
      for (let j = 0; j < 2; j++)
        assert.equal((await enviar(dados)).status, 200);
      assert.equal(rows.length, 2);
      assert.equal(avisos.length, n);
      assert(rows[1].includes("'=2+2"));
      assert(rows[1].includes("Copilot"));
      assert(!rows[1].includes("Outro"));
      if (tipo === "proposta") assert(rows[1].includes("'=1+1"));
      assert.equal((await enviar({ ia: "Claude" })).status, 502);
      rows[1][1] = "2000-01-01T00:00:00Z";
      assert.equal((await enviar(dados)).status, 502);
    },
  );
test("Contagem agregada sem gravação dos dados do formulário", async (t) => {
  const medir = process.env.NEXT_PUBLIC_MEDIR;
  t.after(() => {
    if (medir === undefined) delete process.env.NEXT_PUBLIC_MEDIR;
    else process.env.NEXT_PUBLIC_MEDIR = medir;
  });
  const req = (pagina = "/aula") =>
    POST(
      new Request("https://example.invalid/api/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          evento: { nome: "visita", pagina, usuario: "privado" },
        }),
      }),
    );
  delete process.env.NEXT_PUBLIC_MEDIR;
  if (process.env.VERCEL_ENV === "preview") {
    const receptor = t.mock.method(global, "fetch");
    const antes = JSON.stringify(abas.Indicadores);
    assert.equal((await req()).status, 200);
    process.env.NEXT_PUBLIC_MEDIR = "1";
    assert.equal((await req()).status, 200);
    assert.equal((await req("/onde-usar")).status, 200);
    assert.equal(receptor.mock.calls.length, 0);
    assert.equal(JSON.stringify(abas.Indicadores), antes);
    return;
  }
  assert.equal((await req()).status, 400);
  process.env.NEXT_PUBLIC_MEDIR = "1";
  for (let i = 0; i < 2; i++) assert.equal((await req()).status, 200);
  assert.equal(abas.Indicadores.rows.length, 2);
  assert.equal(abas.Indicadores.rows[1].join("|"), "2026-12-19|/aula|visita|2");
  assert.equal((await req("/onde-usar")).status, 200);
  assert.equal(abas.Indicadores.rows[2].join("|"), "2026-12-19|/onde-usar|visita|1");
  assert.equal((await req("/fora-da-lista")).status, 400);
  assert.equal(abas.Indicadores.rows.length, 3);
});

test("Comprovantes da prévia restritos ao destinatário interno e sem dados livres", () => {
  const email = "interno@example.invalid";
  const notas = [],
    caixa = [];
  const sheet = { getRange: () => ({ setNote: (nota) => notas.push(nota) }) };
  const props = { getProperty: () => "" };
  script.MailApp.sendEmail = (m) => caixa.push(m);
  script.Utilities.newBlob = (conteudo, mime, nome) => ({
    conteudo,
    mime,
    nome,
  });
  for (const tipo of ["proposta", "radar"]) {
    const d = {
      tipo,
      email,
      ambiente: "preview",
      aula: primeira.data,
      horaAula: primeira.hora,
      convite: agenda(primeira),
      nome: "Dados que não devem ser replicados",
    };
    const enviar = (data) =>
      script.confirmarRegistro(data, email, props, sheet, 2, 6);
    const antes = caixa.length;
    enviar({ ...d, email: "visitante@example.invalid" });
    enviar({ ...d, ambiente: "production" });
    enviar({ ...d, email: email + ",outra@example.invalid" });
    assert.equal(caixa.length, antes);
    enviar(d);
    const msg = caixa.at(-1);
    assert.equal(caixa.length, antes + 1);
    assert.equal(msg.to, email);
    assert.match(msg.subject, /^\[TESTE\]/);
    assert(!msg.body.includes(d.nome));
    if (tipo === "proposta") assert.match(msg.body, /48 horas/);
    if (tipo === "radar") assert.match(msg.body, /cancelar/);
  }
  assert.equal(notas.length, 2);
});
test("Falha no comprovante mantém o cadastro, registra pendência e não repete a entrega", () => {
  let envios = 0,
    nota = "";
  script.MailApp.sendEmail = (m) => {
    if (typeof m === "object") {
      envios++;
      throw Error("cota");
    }
  };
  const tab = abas.Radar,
    obter = tab.getRange;
  tab.getRange = (...args) => ({
    ...obter(...args),
    setNote: (v) => (nota = v),
  });
  const dados = {
    chave,
    tipo: "radar",
    nome: "Teste",
    email: "teste",
    idEnvio: crypto.randomUUID(),
    ambiente: "preview",
  };
  const original = script.PropertiesService.getScriptProperties;
  script.PropertiesService.getScriptProperties = () => ({
    getProperty: (k) =>
      k === "EMAIL_AVISO" ? "caixa@example.invalid" : original().getProperty(k),
  });
  dados.email = "caixa@example.invalid";
  const n = tab.rows.length;
  for (let i = 0; i < 2; i++)
    assert.equal(
      script.doPost({ postData: { contents: JSON.stringify(dados) } }).ok,
      true,
    );
  assert.equal(tab.rows.length, n + 1);
  assert.equal(envios, 1);
  assert.match(nota, /pendente/);
  script.PropertiesService.getScriptProperties = original;
});

// Ambiente isolado. Nenhum acesso à planilha, ao serviço de e-mail ou à internet.
function simularAula() {
  const antes = ["idEnvio","enviadoEm","pagina","origem","aula","nome","email","whatsapp","empresa","cargo","pessoas","ia"];
  const linhas = [antes.slice(), antes.map((k,i)=>i ? "" : "antigo")];
  const emailAdmin = "teste@affluente.com.br";
  const config = { PLANILHA_ID:"mock", PLANILHA_CHAVE:chave, EMAIL_AVISO:emailAdmin, AULA_ATIVA:"SIM" };
  const base = Date.parse("2027-01-26T10:00:00Z");
  const sim = {linhas, config, agora:base, enviados:[], alertas:[], falhas:0, conta:emailAdmin};
  const aba = {
    getLastRow:()=>linhas.length, getLastColumn:()=>linhas[0].length,
    getMaxColumns:()=>26, getMaxRows:()=>1000, getFilter:()=>sim.filtro||null,
    getRange:(n,c,h=1,w=1)=>({
      setNumberFormat(f){assert.equal(f,"@");return this},
      setFontColor(){return this},setBackground(){return this},setFontWeight(){return this},
      setValues(v){
        v.forEach((r,k)=>{linhas[n+k-1]??=[];r.forEach((x,j)=>{linhas[n+k-1][c+j-1]=x})});
        return this;
      },
      getValues(){return linhas.slice(n-1,n-1+h).map(r=>Array.from({length:w},(_,j)=>r[c-1+j]??""))},
      setValue(x){return this.setValues([[x]])},
      createTextFinder(id){return {matchEntireCell:()=>({findNext:()=>{
        const i=linhas.findIndex(r=>r[0]===id);
        return i<0?null:{getRow:()=>i+1};
      }})}},
    }),
  };
  const livro = {getId:()=>"mock",getSheetByName:n=>n==="Aula"?aba:null,
    getSpreadsheetTimeZone:()=>"America/Manaus",getUrl:()=>"mock"};
  let lock=false;
  class Relogio extends Date { static now(){return sim.agora} }
  const ctx={
    Date:Relogio,
    Session:{getEffectiveUser:()=>({getEmail:()=>sim.conta}),getScriptTimeZone:()=>"America/Manaus"},
    PropertiesService:{getScriptProperties:()=>({
      getProperty:k=>config[k],setProperty:(k,v)=>{config[k]=v},
    })},
    LockService:{getScriptLock:()=>({
      waitLock(){assert.ok(!lock);lock=true},tryLock(){return lock=true},
      releaseLock(){lock=false},hasLock:()=>lock,
    })},
    ContentService:script.ContentService,
    SpreadsheetApp:{getActiveSpreadsheet:()=>livro,openById:()=>livro,flush:()=>{}},
    Utilities:{
      newBlob:(conteudo,mime,nome)=>({conteudo,mime,nome}),
      formatDate:(d,z,f)=>{
        assert.equal(z,"America/Manaus");
        const local=new Date(+d-14400000).toISOString();
        return f==="HH"?local.slice(11,13):local.slice(0,10);
      },
    },
    UrlFetchApp:{fetch:()=>{
      const next=sim.pausa?null:proxima(sim.agora);
      return {getContentText:()=>JSON.stringify({proxima:next,convite:next&&agenda(next,sim.agora)})};
    }},
    MailApp:{sendEmail:(m,...args)=>{
      if(typeof m==="string")return sim.alertas.push(args);
      if(linhas.length<3)throw Error("Tentativa antes da gravação");
      if(sim.falhas>0){sim.falhas--;throw Error("Falha simulada")}
      sim.enviados.push(m);
    }},
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync("google/planilha.gs","utf8"),ctx);
  sim.ctx=ctx;
  sim.valor=(k,n=2)=>linhas[n][linhas[0].indexOf(k)];
  sim.enviar=(campos={})=>{
    const d={tipo:"aula",chave,ambiente:"production",idEnvio:crypto.randomUUID(),
      aula:primeira.data, horaAula:primeira.hora, convite:agenda(primeira,sim.agora),
      enviadoEm:new Date(sim.agora).toISOString(),nome:"João José",email:"caso@example.invalid",
      whatsapp:"(92) 90000-0000",aceitaWhatsapp:"sim",...campos};
    const resultado=ctx.doPost({postData:{contents:JSON.stringify(d)}});
    assert.equal(resultado.ok,true);
    return d;
  };
  ctx.prepararAula();
  return sim;
}
test("B | migração preserva 12 colunas, adiciona seis uma vez e bloqueia outra conta",()=>{
  const s=simularAula();
  const copia=JSON.stringify(s.linhas);
  s.ctx.prepararAula();
  assert.equal(JSON.stringify(s.linhas),copia);
  assert.equal(s.linhas[1][0],"antigo");
  assert.equal(s.linhas[0].length,18);
  assert.deepEqual(s.linhas[0].slice(12),["aceitaWhatsapp","emailEnviadoEm","lembreteEnviadoEm","erroEnvio","abrirWhatsapp","presenca"]);
  s.conta="outra@example.invalid";
  assert.throws(()=>s.ctx.prepararAula());
  assert.throws(()=>s.ctx.testarEnvio());
});
test("B | inscrição, acentos, convite único, consentimento e reenvio do formulário",()=>{
  const s=simularAula();
  const d=s.enviar();s.enviar(d);
  assert.equal(s.linhas.length,3);assert.equal(s.enviados.length,1);
  const msg=s.enviados[0];
  assert.equal(msg.name,"João Paulo, da Affluente");
  assert.equal(msg.to,d.email);
  assert.equal(msg.subject,"Sua inscrição na aula de terça, 26/01, às 18h");
  assert.ok(msg.body.startsWith("Olá, João José.\n"));
  assert.equal(msg.attachments[0].mime,"text/calendar");
  assert.equal(msg.attachments[0].conteudo,d.convite);
  assert.equal(s.valor("aceitaWhatsapp"),"sim");
  const url=new URL(s.valor("abrirWhatsapp"));
  assert.equal(url.pathname,"/5592900000000");
  assert.match(url.searchParams.get("text"),/João José.*18h.*affluente.com.br\/entrar/);
  assert.ok(s.valor("emailEnviadoEm"));assert.equal(s.valor("erroEnvio"),"");
});
test("B | falha, alerta, três novas tentativas e limite",()=>{
  const s=simularAula();s.falhas=10;s.enviar();
  assert.equal(s.linhas.length,3);assert.equal(s.alertas.length,1);
  assert.match(s.alertas[0][1],/pendente/);assert.match(s.valor("erroEnvio"),/^PENDENTE\|1/);
  s.agora+=3599999;s.ctx.tentarNovamente();assert.equal(s.falhas,9);
  s.agora++;
  for(let i=0;i<5;i++){s.ctx.tentarNovamente();s.agora+=3600000}
  assert.equal(s.falhas,6);assert.equal(s.enviados.length,0);
  assert.match(s.valor("erroEnvio"),/Falha após 3/);
});
test("B | recuperação após uma falha e fim das tentativas",()=>{
  const s=simularAula();s.falhas=1;s.enviar();
  s.agora+=3600000;s.ctx.tentarNovamente();s.agora+=3600000;s.ctx.tentarNovamente();
  assert.equal(s.enviados.length,1);assert.ok(s.valor("emailEnviadoEm"));assert.equal(s.valor("erroEnvio"),"");
});
test("B | lembrete único por e-mail, duas execuções, limite de duas horas e janela",()=>{
  const s=simularAula();
  s.enviar();s.enviar();s.enviar({email:"recente@example.invalid",enviadoEm:"2027-01-26T11:00:00.001Z"});
  s.enviar({email:"limite@example.invalid",enviadoEm:"2027-01-26T11:00:00.000Z"});
  s.agora=Date.parse("2027-01-26T12:59Z");s.ctx.lembrarAula();assert.equal(s.enviados.length,4);
  s.agora=Date.parse("2027-01-26T13:00Z");s.ctx.lembrarAula();s.ctx.lembrarAula();
  assert.equal(s.enviados.length,6);assert.ok(s.valor("lembreteEnviadoEm"));
  assert.equal(s.enviados.at(-1).subject,"É hoje, às 18h: aula da Affluente");
  assert.equal(s.valor("lembreteEnviadoEm",4),"");
  s.agora=Date.parse("2027-01-26T14:00Z");s.ctx.lembrarAula();assert.equal(s.enviados.length,6);
});
test("B | sem lembrete na terça cancelada ou na pausa",()=>{
  const s=simularAula();s.enviar();s.pausa=true;s.agora=Date.parse("2027-01-26T13:20Z");s.ctx.lembrarAula();
  s.pausa=false;s.agora=Date.parse("2027-02-09T13:20Z");s.linhas[2][4]="2027-02-09";s.ctx.lembrarAula();
  assert.equal(s.enviados.length,1);
});
test("B | TESTE INTERNO não dispara nenhum e-mail nem lembrete",()=>{
  const s=simularAula();s.enviar({empresa:"TESTE INTERNO"});s.agora+=3*3600000;
  s.ctx.lembrarAula();s.ctx.tentarNovamente();
  assert.equal(s.enviados.length+s.alertas.length,0);
});
test("B | sem consentimento, sem atalho. PARAR impede o lembrete",()=>{
  const s=simularAula();s.enviar({aceitaWhatsapp:"não",abrirWhatsapp:"=1+1"});
  assert.equal(s.valor("aceitaWhatsapp"),"não");assert.equal(s.valor("abrirWhatsapp"),"");
  s.linhas[2][s.linhas[0].indexOf("erroEnvio")]="PARAR";
  s.agora+=3*3600000;s.ctx.lembrarAula();assert.equal(s.enviados.length,1);
});
test("B | prévia isolada e teste manual com dois e-mails apenas para a conta corporativa",()=>{
  const s=simularAula();s.config.AULA_ATIVA="NÃO";
  s.enviar({ambiente:"preview",nome:"TESTE INTERNO"});
  assert.equal(s.enviados.length,0);
  assert.deepEqual(Object.keys(JSON.parse(s.config.AULA_MODELO)).sort(),["aula","convite","horaAula"]);
  s.ctx.testarEnvio();assert.equal(s.enviados.length,2);
  assert.ok(s.enviados.every(m=>m.to===s.conta&&m.subject.startsWith("[TESTE] ")));
  s.enviar();assert.equal(s.enviados.length,2);
});
test("B | consulta do convite usada pela automação",async()=>{
  const r=await GET(new Request("https://example.invalid/api/aula?convite=1"));
  const d=await r.json();
  assert.equal(d.convite,agenda(d.proxima,d.agora));
  assert.ok(!JSON.stringify(d).includes("MEET_URL"));
});
test("B | consentimento explícito, proteção da origem e isolamento entre formulários",async()=>{
  const realFetch=global.fetch, anterior=process.env.VERCEL_ENV;
  process.env.VERCEL_ENV="preview";
  try {
    for(const [escolha,esperada] of [[undefined,"não"],["sim","sim"],["false","não"],[true,"não"]]){
      let lido;
      global.fetch=async(_url,op)=>{lido=JSON.parse(op.body);return Response.json({ok:true})};
      const dados={nome:"TESTE INTERNO",email:"teste@example.invalid",empresa:"Teste",cargo:"Teste",
        whatsapp:"92900000000",aceitaWhatsapp:escolha,ambiente:"production",emailEnviadoEm:"falso"};
      const r=await POST(new Request("https://example.invalid/api/registro",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({tipo:"aula",dados,idEnvio:crypto.randomUUID(),ambiente:"production"}),
      }));
      assert.equal(r.status,200);assert.equal(lido.aceitaWhatsapp,esperada);
      assert.equal(lido.whatsapp, esperada === "sim" ? dados.whatsapp : "");
      assert.equal(lido.ambiente,"preview");assert.ok(!("emailEnviadoEm" in lido));
    }
  } finally {
    global.fetch=realFetch;
    if(anterior===undefined)delete process.env.VERCEL_ENV;else process.env.VERCEL_ENV=anterior;
  }
});
test("B | em pausa o comprovante não promete sala nem anexa convite",()=>{
  const s=simularAula();s.enviar({aula:"A confirmar",convite:"",horaAula:""});
  assert.equal(s.enviados.length,1);assert.ok(!s.enviados[0].attachments);
  assert.ok(!s.valor("abrirWhatsapp"));assert.ok(!s.enviados[0].body.includes("/entrar"));
});
test("B | filtro antigo não deixa separar os contatos dos controles de envio",()=>{
  const s=simularAula();
  s.linhas[0].splice(12);
  s.filtro={getRange:()=>({getNumColumns:()=>12})};
  assert.throws(()=>s.ctx.prepararAula(),/filtro antigo/);
  assert.equal(s.linhas[0].length,12);
  s.filtro=null;s.ctx.prepararAula();
  assert.equal(s.linhas[0].length,18);
});
test("B | falha no lembrete exige conferência sem segunda entrega automática",()=>{
  const s=simularAula();s.enviar();s.agora+=3*3600000;s.falhas=1;
  s.ctx.lembrarAula();s.ctx.lembrarAula();
  assert.equal(s.enviados.length,1);assert.equal(s.valor("lembreteEnviadoEm"),"CONFERIR");
  assert.match(s.valor("erroEnvio"),/lembrete/);
});

const dadosEspera = {
  nome: "Equipe de teste", email: "equipe@example.invalid", empresa: "Exemplo",
  cargo: "Compras", pessoas: "6 a 15", aceitaAviso: "sim",
};
function pedidoEspera(dados, extras = {}) {
  return POST(new Request("https://example.invalid/api/registro", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tipo: "espera", pagina: "/", dados, idEnvio: crypto.randomUUID(), ...extras,
    }),
  }));
}
test("Espera | seis campos, consentimento explícito, faixas e páginas permitidas", async () => {
  const { validar } = require("../conteudo/campos.ts");
  assert.equal(campos.espera.length, 6);
  for (const { nome } of campos.espera) {
    const r = await pedidoEspera({ ...dadosEspera, [nome]: "" });
    assert.equal(r.status, 422);
    assert.ok((await r.json()).erros[nome]);
  }
  for (const patch of [{ aceitaAviso: "não" }, { pessoas: "1 a 3" }, { email: "abc" }])
    assert.equal((await pedidoEspera({ ...dadosEspera, ...patch })).status, 422);
  for (const pessoas of ["1 a 5", "6 a 15", "16 a 40", "mais de 40"])
    assert.deepEqual(validar("espera", { ...dadosEspera, pessoas }), {});
  for (const extra of [{ pagina: "/espera" }, { complementar: true }])
    assert.equal((await pedidoEspera(dadosEspera, extra)).status, 400);
});
test("Espera | prévia isolada, campanha, proteção de células e repetição sem duplicata", async (t) => {
  const original = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = "preview";
  t.after(() => {
    if (original === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = original;
  });
  const antes = JSON.stringify(abas.Indicadores);
  const mensagens = t.mock.method(script.MailApp, "sendEmail", () => {});
  const receptor = t.mock.method(global, "fetch", async (_, op) =>
    Response.json(script.doPost({ postData: { contents: op.body } })));
  const dados = { ...dadosEspera, nome: "TESTE INTERNO", empresa: "=1+1" };
  const campanha = { utm_source: "linkedin", utm_medium: "social", utm_campaign: "lista" };
  const op = { pagina: "/formacao", ambiente: "production", idEnvio: crypto.randomUUID(),
    origem: JSON.stringify({ ...campanha, segredo: "ignorar" }) };
  for (let i = 0; i < 2; i++)
    assert.deepEqual(await (await pedidoEspera(dados, op)).json(), { ok: true, interno: true });
  assert.equal(abas.Espera.rows.length, 2);
  const [cols, row] = abas.Espera.rows;
  const registro = Object.fromEntries(cols.map((k, i) => [k, row[i]]));
  assert.equal(registro.controle, "TESTE INTERNO");
  assert.equal(registro.empresa, "'=1+1");
  assert.equal(registro.aceitaAviso, "sim");
  assert.equal(registro.pagina, "/formacao");
  assert.deepEqual(JSON.parse(registro.origem), campanha);
  await pedidoEspera(dados, { evento: { nome: "envio", pagina: "/" } });
  assert.equal(receptor.mock.calls.length, 2);
  assert.equal(JSON.stringify(abas.Indicadores), antes);
  assert.equal(mensagens.mock.calls.length, 0);
});
test("Espera | simulação de aviso interno único sem mensagem ao visitante", (t) => {
  const mensagens = t.mock.method(script.MailApp, "sendEmail", () => {});
  const dados = { ...dadosEspera, tipo: "espera", chave, ambiente: "production",
    pagina: "/", idEnvio: crypto.randomUUID(), controle: "ignorar" };
  const enviar = (patch = {}) =>
    script.doPost({ postData: { contents: JSON.stringify({ ...dados, ...patch }) } }).ok;
  assert.equal(enviar({ aceitaAviso: "não" }), false);
  assert.equal(enviar({ complementar: true }), false);
  assert.equal(enviar(), true);
  assert.equal(enviar(), true);
  assert.equal(abas.Espera.rows.at(-1).at(-1), "Cadastro");
  assert.equal(enviar({ nome: "TESTE INTERNO", idEnvio: crypto.randomUUID() }), true);
  assert.equal(abas.Espera.rows.at(-1).at(-1), "TESTE INTERNO");
  assert.equal(mensagens.mock.calls.length, 1);
  const [destino, assunto, corpo] = mensagens.mock.calls[0].arguments;
  assert.equal(destino, "teste");
  assert.match(assunto, /Espera/);
  assert.ok(!corpo.includes(dados.email));
});

test("Aula | inscrição sem telefone e validação só com consentimento", async () => {
  const realFetch = global.fetch;
  const { PLANILHA_CHAVE, PLANILHA_URL } = process.env;
  const { validar } = require("../conteudo/campos.ts");
  const base = { nome: "TESTE INTERNO", email: "teste@example.invalid", empresa: "Teste", cargo: "Teste" };
  const enviar = (dados) => POST(new Request("https://example.invalid/api/registro", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tipo: "aula", idEnvio: crypto.randomUUID(), dados }),
  }));
  const s = simularAula();
  let gravacoes = 0;
  try {
    process.env.PLANILHA_CHAVE = chave;
    process.env.PLANILHA_URL = "https://example.invalid";
    global.fetch = async (_, op) => {
      gravacoes++;
      const d = JSON.parse(op.body);
      assert.equal(d.whatsapp, "");
      assert.equal(d.aceitaWhatsapp, "não");
      s.enviar(d);
      return Response.json({ ok: true });
    };
    for (const whatsapp of [undefined, "", "123"]) {
      const r = await enviar({ ...base, aceitaWhatsapp: "sim", whatsapp });
      assert.equal(r.status, 422);
      assert.ok((await r.json()).erros.whatsapp);
    }
    assert.equal(gravacoes, 0);
    assert.equal((await enviar(base)).status, 200);
    assert.equal(gravacoes, 1);
    assert.equal(s.valor("whatsapp"), "");
    assert.equal(s.valor("aceitaWhatsapp"), "não");
    assert.equal(s.valor("abrirWhatsapp"), "");
    assert.ok(validar("proposta", base).whatsapp);
  } finally {
    global.fetch = realFetch;
    if (PLANILHA_CHAVE === undefined) delete process.env.PLANILHA_CHAVE;
    else process.env.PLANILHA_CHAVE = PLANILHA_CHAVE;
    if (PLANILHA_URL === undefined) delete process.env.PLANILHA_URL;
    else process.env.PLANILHA_URL = PLANILHA_URL;
  }
});

require("./radar.cjs");
