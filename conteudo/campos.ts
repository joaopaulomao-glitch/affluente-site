export const tipos = ["aula", "proposta", "radar", "espera"] as const;
export type Tipo = (typeof tipos)[number];
export type Dados = Record<string, string>;
export type Campo = {
  nome: string;
  titulo: string;
  opcoes?: string[];
  opcional?: boolean;
  exemplo?: string;
  auto?: string;
  largo?: boolean;
};
const nome = { nome: "nome", titulo: "Seu nome", auto: "name" };
const email = { nome: "email", titulo: "E-mail de trabalho", auto: "email" };
const whatsapp = {
  nome: "whatsapp",
  titulo: "WhatsApp com DDD",
  auto: "tel",
  exemplo: "(92) 90000-0000",
};
const empresa = { nome: "empresa", titulo: "Empresa", auto: "organization" };
const cargo = { nome: "cargo", titulo: "Cargo", auto: "organization-title" };
const ia = {
  nome: "ia",
  titulo: "Que ferramenta de inteligência artificial a empresa permite usar?",
  opcoes: [
    "Claude",
    "Copilot",
    "ChatGPT",
    "Gemini",
    "Mais de uma",
    "Nenhuma",
    "Não sei",
  ],
};
const todos: Record<Tipo, Campo[]> = {
  espera: [
    { ...nome, titulo: "Nome" },
    { ...email, titulo: "E-mail da empresa" },
    empresa,
    cargo,
    {
      nome: "pessoas",
      titulo: "Pessoas na equipe de abastecimento",
      largo: true,
      opcoes: ["1 a 5", "6 a 15", "16 a 40", "mais de 40"],
    },
    { nome: "aceitaAviso", titulo: "Aceito receber por e-mail o aviso sobre a Formação on-line.", largo: true },
  ],
  aula: [
    { ...nome, largo: true },
    { ...email, largo: true },
    empresa,
    cargo,
    { ...whatsapp, largo: true, opcional: true },
    {
      nome: "pessoas",
      titulo: "Quantas pessoas trabalham na sua equipe de abastecimento?",
      largo: true,
      opcoes: ["1 a 3", "4 a 6", "7 a 12", "Mais de 12"],
    },
    { ...ia, largo: true },
  ],
  radar: [nome, { ...email, titulo: "E-mail" }, { ...empresa, opcional: true }],
  proposta: [
    nome,
    cargo,
    empresa,
    email,
    whatsapp,
    {
      nome: "rh",
      titulo: "Quem cuida da contratação no RH?",
      opcional: true,
      exemplo: "Nome e e-mail de trabalho",
    },
    {
      nome: "turma",
      titulo: "Quantas pessoas vão participar?",
      opcoes: ["1 a 3", "4 a 6", "7 a 9", "10 a 12", "Mais de 12"],
    },
    {
      nome: "rotina",
      titulo: "Qual a principal dificuldade da equipe?",
      opcional: true,
      largo: true,
      exemplo: "Exemplo: conferir pedidos em atraso",
    },
    {
      nome: "horas",
      titulo: "Quantas horas por mês a equipe dedica a essa tarefa?",
    },
    {
      nome: "custo",
      titulo: "Quanto custa, em média, uma hora da equipe (R$)?",
    },
    {
      nome: "indicador",
      titulo: "O que você quer comparar no dia 30?",
      opcoes: [
        "Horas da rotina",
        "Pedidos em atraso",
        "Itens em falta",
        "Frete aéreo",
        "Outro",
      ],
    },
    ia,
    { nome: "erp", titulo: "Qual sistema de gestão (ERP) a empresa usa?" },
    {
      nome: "implantador",
      titulo: "Quem implantou esse sistema?",
      opcional: true,
    },
  ],
};
const extras = [
  "pessoas",
  "ia",
  "horas",
  "custo",
  "rh",
  "indicador",
  "erp",
  "implantador",
];
export const campos: Record<Tipo, Campo[]> = {
  espera: todos.espera,
  aula: todos.aula.filter((c) => !extras.includes(c.nome)),
  proposta: todos.proposta.filter((c) => !extras.includes(c.nome)),
  radar: todos.radar,
};
const adicionais = (t: Tipo) =>
  todos[t]
    .filter((c) => extras.includes(c.nome))
    .map((c) => ({ ...c, opcional: true }));
export const complemento: Record<Tipo, Campo[]> = {
  espera: [],
  aula: adicionais("aula"),
  proposta: adicionais("proposta"),
  radar: [],
};
export function validar(tipo: Tipo, dados: Dados, adicional = false) {
  const erros: Dados = {};
  for (const { nome, opcoes, opcional } of (adicional ? complemento : campos)[
    tipo
  ]) {
    const valor = typeof dados[nome] === "string" ? dados[nome].trim() : "";
    if (nome === "aceitaAviso" && valor !== "sim") {
      erros[nome] = "Marque a opção para receber o aviso.";
      continue;
    }
    if (tipo === "aula" && nome === "whatsapp") {
      if (dados.aceitaWhatsapp !== "sim") continue;
      if (!valor) {
        erros[nome] = "Informe seu WhatsApp ou desmarque o recebimento por esse canal.";
        continue;
      }
    }
    if (!valor) {
      if (!opcional)
        erros[nome] = opcoes
          ? "Selecione uma das opções."
          : "Preencha este campo para continuar.";
      continue;
    }
    if (valor.length > 250) erros[nome] = "Use até 250 caracteres.";
    if (opcoes && !opcoes.includes(valor))
      erros[nome] = "Escolha uma das opções.";
    if (nome === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor))
      erros[nome] = "Confira se o e-mail tem @ e o endereço completo.";
    if (
      nome === "whatsapp" &&
      (!/^[+()\d\s.-]+$/.test(valor) ||
        !/^(55)?[1-9]\d{9,10}$/.test(valor.replace(/\D/g, "")))
    )
      erros[nome] =
        "Digite o DDD e o número do WhatsApp, com 10 ou 11 dígitos ao todo.";
    if (
      ["horas", "custo"].includes(nome) &&
      (!/^\d{1,9}([.,]\d{1,2})?$/.test(valor) ||
        Number(valor.replace(",", ".")) <= 0)
    )
      erros[nome] =
        "Informe um valor acima de zero, com até duas casas decimais.";
  }
  return erros;
}
