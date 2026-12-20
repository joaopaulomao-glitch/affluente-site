export function medir(
  nome: "visita" | "inicio" | "envio" | "agenda",
  pagina: string,
) {
  if (
    process.env.NEXT_PUBLIC_PREVIA === "1" ||
    process.env.NEXT_PUBLIC_MEDIR !== "1" ||
    navigator.doNotTrack === "1"
  )
    return;
  void fetch("/api/registro", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ evento: { nome, pagina } }),
    keepalive: true,
    referrerPolicy: "no-referrer",
    credentials: "omit",
  }).catch(() => {});
}
