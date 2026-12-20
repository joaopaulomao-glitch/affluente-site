// Configuração da aula. Altere apenas os valores abaixo.
export const zona = "America/Manaus"; // Todas as datas seguem a hora de Manaus.
const fuso = "-04:00"; // Manaus fica quatro horas atrás do horário universal, o ano inteiro.
const dia = 2; // Domingo vale 0, segunda vale 1, terça vale 2 e assim por diante.
const horario = "18:00"; // Hora de início em Manaus, no formato de 24 horas.
export const duracao = 30; // Duração da aula em minutos.
export const antecedencia = 15; // Quantos minutos antes a sala abre.
const primeira = "2027-01-26"; // Primeira data permitida, em ano-mês-dia.
const pausa = false; // Troque false por true para suspender as aulas sem fechar o cadastro.
const canceladas = new Set([
  "2027-02-09", // 9 de fevereiro.
  "2027-09-07", // 7 de setembro.
  "2027-10-12", // 12 de outubro.
  "2027-11-02", // 2 de novembro.
  "2027-12-21", // 21 de dezembro.
  "2027-12-28", // 28 de dezembro.
  // Para cancelar outra terça, copie uma linha acima e troque a data entre aspas.
]);

const minuto = 60_000;
const diaInteiro = 24 * 60 * minuto;
export type Aula = { data: string; hora: string };
export function inicio(a: Aula) {
  return Date.parse(a.data + "T" + a.hora + ":00" + fuso);
}

// Use o dia civil de Manaus mesmo quando no servidor já for o dia seguinte.
const formato = new Intl.DateTimeFormat("sv-SE", {
  timeZone: zona, year: "numeric", month: "2-digit", day: "2-digit",
});
export function aulaNaData(data: string): Aula | null {
  if (data < primeira || canceladas.has(data) || !/^\d{4}-\d{2}-\d{2}$/.test(data))
    return null;
  const d = new Date(data + "T00:00:00Z");
  if (d.getUTCDay() !== dia || d.toISOString().slice(0, 10) !== data) return null;
  return { data, hora: horario };
}

export function calendario(agora = Date.now(), pausada = pausa) {
  if (pausada) return { proxima: null, aberta: false, aoVivo: false, troca: null };
  const hoje = formato.format(agora);
  const atual = aulaNaData(hoje);
  const inicioHoje = atual ? inicio(atual) : Infinity;
  const fim = inicioHoje + duracao * minuto;
  const aberta = agora >= inicioHoje - antecedencia * minuto && agora < fim;
  const aoVivo = agora >= inicioHoje && agora < fim;

  // Começamos pelo primeiro dia possível e avançamos até uma semana válida.
  let cursor = Date.parse((hoje < primeira ? primeira : hoje) + "T00:00:00Z");
  cursor += ((dia - new Date(cursor).getUTCDay() + 7) % 7) * diaInteiro;
  while (true) {
    const a = aulaNaData(new Date(cursor).toISOString().slice(0, 10));
    if (a && inicio(a) > agora) {
      // A inscrição vira às 18h. A entrada de hoje continua até o fim.
      const troca = aoVivo ? fim : aberta ? inicioHoje : inicio(a) - antecedencia * minuto;
      return { proxima: a, aberta, aoVivo, troca };
    }
    cursor += 7 * diaInteiro;
  }
}
export function proxima(agora = Date.now()) {
  return calendario(agora).proxima;
}
export function dataCurta(a: Aula) {
  const d = new Date(inicio(a));
  const nome = d
    .toLocaleDateString("pt-BR", { timeZone: zona, weekday: "long" })
    .split("-")[0];
  return (
    nome[0].toUpperCase() +
    nome.slice(1) +
    ", " +
    d.toLocaleDateString("pt-BR", {
      timeZone: zona,
      day: "2-digit",
      month: "2-digit",
    })
  );
}
export function hora(a: Aula) {
  return a.hora.replace(":00", "h").replace(":", "h");
}
export function agenda(a: Aula, agora = Date.now()) {
  const compact = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  const local = (t: number) => compact(new Date(t - 4 * 3600000)).slice(0, -1);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Affluente//Aula//PT-BR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VTIMEZONE",
    "TZID:" + zona,
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:-0400",
    "TZOFFSETTO:-0400",
    "TZNAME:AMT",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    "UID:aula-" + a.data + "@affluente.com.br",
    "DTSTAMP:" + compact(new Date(agora)),
    "DTSTART;TZID=" + zona + ":" + local(inicio(a)),
    "DTEND;TZID=" + zona + ":" + local(inicio(a) + duracao * minuto),
    "SUMMARY:Affluente | Como antecipar a falta de insumos",
    "LOCATION:https://affluente.com.br/entrar",
    "URL:https://affluente.com.br/entrar",
    "DESCRIPTION:A sala abre 15 minutos antes da aula.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
