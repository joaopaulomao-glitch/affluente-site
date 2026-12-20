export const zona = "America/Manaus";
export const aulas = [
  "2027-01-27",
  "2027-02-10",
  "2027-02-24",
  "2027-03-10",
  "2027-03-24",
].map((data) => ({
  data,
  hora: "18:00",
  confirmada: data === "2027-01-27",
}));
export type Aula = (typeof aulas)[number];
export function inicio(a: Aula) {
  return Date.parse(a.data + "T" + a.hora + ":00-04:00");
}
export function proxima(agora = Date.now(), lista = aulas) {
  return (
    lista
      .filter((a) => a.confirmada && agora < inicio(a) + 1800000)
      .sort((a, b) => inicio(a) - inicio(b))[0] ?? null
  );
}
export function dataCurta(a: Aula, dias = 0) {
  const d = new Date(inicio(a) + dias * 86400000);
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
export function agenda(a: Aula) {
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
    "DTSTAMP:" + compact(new Date()),
    "DTSTART;TZID=" + zona + ":" + local(inicio(a)),
    "DTEND;TZID=" + zona + ":" + local(inicio(a) + 1800000),
    "SUMMARY:Affluente | Como antecipar a falta de insumos",
    "LOCATION:On-line",
    "DESCRIPTION:O acesso à sala será enviado separadamente por e-mail.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
