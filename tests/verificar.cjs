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
        tipo === "aula" ? 5 : 6,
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
test("Contagem agregada sem gravação dos dados do formulário", async () => {
  const req = () =>
    POST(
      new Request("https://example.invalid/api/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          evento: { nome: "visita", pagina: "/aula", usuario: "privado" },
        }),
      }),
    );
  delete process.env.NEXT_PUBLIC_MEDIR;
  assert.equal((await req()).status, 400);
  process.env.NEXT_PUBLIC_MEDIR = "1";
  for (let i = 0; i < 2; i++) assert.equal((await req()).status, 200);
  assert.equal(abas.Indicadores.rows.length, 2);
  assert.equal(abas.Indicadores.rows[1].join("|"), "2026-12-19|/aula|visita|2");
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
  for (const tipo of ["aula", "proposta", "radar"]) {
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
    if (tipo === "aula") {
      assert.equal(msg.attachments[0].conteudo, agenda(primeira));
      assert.equal(msg.attachments[0].mime, "text/calendar");
    }
    if (tipo === "proposta") assert.match(msg.body, /48 horas/);
    if (tipo === "radar") assert.match(msg.body, /cancelar/);
  }
  assert.equal(notas.length, 3);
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
