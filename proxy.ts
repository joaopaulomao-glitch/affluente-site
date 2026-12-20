import { NextResponse } from "next/server";
import { calendario } from "./conteudo/aulas";

// A sala só aparece no redirecionamento de uma visita dentro do horário.
export function proxy() {
  const sala = process.env.MEET_URL?.trim();
  const resposta = sala && calendario().aberta
    ? NextResponse.redirect(sala, 307)
    : NextResponse.next();
  resposta.headers.set("Cache-Control", "private, no-store");
  resposta.headers.set("X-Robots-Tag", "noindex, nofollow");
  resposta.headers.set("Referrer-Policy", "no-referrer");
  return resposta;
}
export const config = { matcher: "/entrar" };
