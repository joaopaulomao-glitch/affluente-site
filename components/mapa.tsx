"use client";
import { useState } from "react";

// A curva começa no fornecedor. As setas ficam visíveis mesmo sem animação.
type Rota = [string, number, number, ...string[]];
const mapas: {
  nome: string;
  fundo: string;
  descricao: string;
  rotas: Rota[];
  pontos: [number, number, string, number, number, ("end" | "middle")?][];
}[] = [
  {
    nome: "Mundo", fundo: "/mundo.webp",
    descricao: "Materiais de Houston, Hamburgo, Xangai e Santos chegam a Manaus.",
    rotas: [
      ["M160 160 Q194 217 232 257", 3.65, .19, "translate(199.6 218.9) rotate(52.6)"],
      ["M378 89 Q228 73 232 257", 4.87, .32, "translate(237 189.3) rotate(101.1)"],
      ["M609 156 C468 60 324 144 232 257", 7, .51, "translate(288.6 197.8) rotate(138.5)", "translate(479.1 114.1) rotate(179.7)"],
      ["M261 319 Q300 278 232 257", 3.65, .13, "translate(264.4 272.3) rotate(-141.1)"],
    ],
    pontos: [
      [160,160,"Houston",-13,-5,"end"], [378,89,"Hamburgo",15,-10],
      [609,156,"Xangai",0,33,"middle"], [261,319,"Santos",15,9],
      [232,257,"Manaus",-36,21,"end"],
    ],
  },
  {
    nome: "Brasil", fundo: "/brasil.webp",
    descricao: "Materiais de Belém, Recife, Santos e Porto Alegre chegam a Manaus.",
    rotas: [
      ["M417 110 Q354 71 295 126", 3.65, .22, "translate(338.6 98.4) rotate(161.1)"],
      ["M561 176 Q426 113 295 126", 5.07, .38, "translate(379.9 125.5) rotate(-175)"],
      ["M437 336 Q458 170 295 126", 5.23, .26, "translate(362.2 153.9) rotate(-148.5)"],
      ["M386 397 Q279 242 295 126", 5.41, .5, "translate(295.8 194.8) rotate(-98.4)", "translate(337.6 317) rotate(-117.2)"],
    ],
    pontos: [
      [417,110,"Belém",16,-3], [561,176,"Recife",13,2],
      [437,336,"Santos",14,6], [386,397,"Porto Alegre",17,5],
      [295,126,"Manaus",-28,14,"end"],
    ],
  },
  {
    nome: "Manaus", fundo: "/manaus.webp",
    descricao: "Materiais chegam ao porto de Manaus e seguem até a fábrica.",
    rotas: [
      ["M263 414 Q300 404 353 396 Q410 389 444 337", 3.78, .15, "translate(388.8 386.2) rotate(-24.2)"],
      ["M444 337 Q468 307 492 299 L538 299 L595 242 L672 242", 4.92, .42, "translate(624 242)"],
    ],
    pontos: [[263,414,"Origem",-6,45], [444,337,"Porto",18,40], [672,242,"Fábrica",0,-33,"middle"]],
  },
];

export function Mapa() {
  const [indice, selecionar] = useState(0);
  const [pausa, pausar] = useState(false);
  const mapa = mapas[indice];
  const local = mapa.nome === "Manaus";
  return (
    <div className="mapa" data-pausa={pausa}>
      <div className="cartografia" data-local={local} key={mapa.nome}>
        <img src={mapa.fundo} alt="" fetchPriority="high" />
        <svg role="img" aria-label={mapa.descricao} viewBox={local ? "0 0 840 680" : "0 0 720 470"}>
          {mapa.rotas.map(([d, segundos, deslocamento, ...setas]) => (
            <g key={d} fill="none">
              <path d={d} stroke="#080f15" opacity=".63" strokeWidth="4.2" />
              <path d={d} stroke="#ffbb4d" strokeWidth="1.65" />
              <path d={d} pathLength="100" className="remessa" strokeLinecap="round"
                style={{ animationDuration: segundos+"s", animationDelay: -segundos*deslocamento+"s" }} />
              {setas.map((pos) => (
                <g key={pos} transform={pos}>
                  <path className="sentido" d="M9 0 -7 -6.7 -3.8 0 -7 6.7 Z" />
                </g>
              ))}
            </g>
          ))}
          {mapa.pontos.map(([x,y,nome,dx,dy,anchor], i) => {
            const fim = i === mapa.pontos.length - 1;
            return (
              <g key={nome} transform={`translate(${x} ${y})`}>
                {fim && <>
                  <circle r="36" fill="#f59e0b" opacity=".08" />
                  <circle r="20" className="anel" stroke="#ffcf79" fill="none" />
                  <circle r="15" fill="#f59e0b" fillOpacity=".12" stroke="#fbb542" />
                  {!local && <text className="destino" textAnchor="end" x={dx} y={dy-28}>Destino</text>}
                </>}
                <circle r={fim ? 9.5 : 6} stroke="#ffb332" fill="#0d1117" strokeWidth="1.5" />
                <circle r={fim ? 4.8 : 2.65} fill="#ffd584" />
                <text className={fim ? "chegada" : ""} x={dx} y={dy} textAnchor={anchor}>{nome}</text>
              </g>
            );
          })}
          {local && <>
            <text className="chegada" x="396" y="202">Manaus</text>
            <text className="agua" transform="translate(227 215) rotate(21)">Rio Negro</text>
            <text className="agua solimoes" transform="translate(314 517) rotate(-19)">Solimões</text>
          </>}
        </svg>
      </div>
      <div className="escalas" role="group" aria-label="Mapa de abastecimento">
        {mapas.map(({ nome }, i) => (
          <button key={nome} aria-pressed={indice === i} onClick={() => selecionar(i)}>{nome}</button>
        ))}
        <button className="movimento" aria-label={pausa ? "Retomar animação" : "Pausar animação"}
          onClick={() => pausar(!pausa)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={pausa ? "M4 2L14 8L4 14Z" : "M4 2h3v12H4zM9 2h3v12H9z"} />
          </svg>
        </button>
      </div>
      <small aria-live="polite">{local ? "Do porto à fábrica · Rota ilustrativa" : "Chegadas a Manaus · Rotas ilustrativas"}</small>
    </div>
  );
}
