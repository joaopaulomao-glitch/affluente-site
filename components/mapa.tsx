"use client";
import { useState } from "react";

type Rota = {
  caminho: string;
  segundos: number;
  fase: number;
  setas: string[];
  aerea?: boolean;
};
type Ponto = {
  nome: string;
  x: number;
  y: number;
  // Posição da legenda na mesma projeção da base. Uma guia separa cidades vizinhas.
  texto: [number, number, ("middle" | "end")?];
  guia?: string;
  aerea?: boolean;
};

const mapas: {
  nome: string;
  fundo: string;
  descricao: string;
  rotas: Rota[];
  pontos: Ponto[];
}[] = [
  {
    nome: "Mundo", fundo: "/mundo.webp",
    descricao: "Rotas ilustrativas para Manaus. Por mar, de Xangai, Ningbo, Shenzhen, Busan e Singapura via Panamá e Cartagena. Pelo ar, de Hong Kong via Los Angeles e Miami e de Lima.",
    // A vista do Pacífico reúne os fluxos no Panamá. O trecho comum é desenhado uma vez.
    rotas: [
      { caminho: "M168 133 Q176 166 215 159 C340 137 441 212 525 226",
        segundos: 6, fase: .21, setas: ["translate(332.6 163.6) rotate(13)"] },
      { caminho: "M150 145 L153 156 Q163 189 214 189 C326 186 428 219 525 226",
        segundos: 6.4, fase: .49, setas: ["translate(256 189.5) rotate(3)"] },
      { caminho: "M135 177 Q157 212 200 220 Q356 245 525 226",
        segundos: 6.7, fase: .74, setas: ["translate(416 233.7) rotate(-2)"] },
      { caminho: "M104 255 C200 330 389 263 525 226",
        segundos: 7.1, fase: .35, setas: ["translate(305 281.6) rotate(-9.5)"] },
      { caminho: "M525 226 L538 220 C583 189 652 234 598 260 Q588 265 573 271",
        segundos: 3.4, fase: .64, setas: ["translate(598 260) rotate(154)"] },
      { caminho: "M126 187 C162 34 359 27 432 137 Q488 129 523 167 Q565 193 573 271",
        segundos: 6.7, fase: .13, aerea: true,
        setas: ["translate(302 62.9) rotate(5)", "translate(489 142.8) rotate(22.6)", "translate(564 225) rotate(72)"] },
      { caminho: "M532 303 Q538 275 573 271", segundos: 2.3, fase: .5, aerea: true,
        setas: ["translate(544.6 281.5) rotate(-39)"] },
    ],
    pontos: [
      { nome: "Busan", x: 168, y: 133, texto: [192,125], guia: "L185 120" },
      { nome: "Xangai", x: 150, y: 145, texto: [126,106,"end"], guia: "L140 101 H132" },
      { nome: "Ningbo", x: 153, y: 156, texto: [120,136,"end"], guia: "L132 131 H126" },
      { nome: "Shenzhen", x: 135, y: 177, texto: [121,166,"end"], guia: "L124 161" },
      { nome: "Hong Kong", x: 126, y: 187, texto: [134,216,"end"], guia: "L126 201", aerea: true },
      { nome: "Singapura", x: 104, y: 255, texto: [103,292,"middle"], guia: "L104 271" },
      { nome: "Los Angeles", x: 432, y: 137, texto: [451,93,"middle"], guia: "L446 103", aerea: true },
      { nome: "Miami", x: 523, y: 167, texto: [540,165], aerea: true },
      { nome: "Panamá", x: 525, y: 226, texto: [494,269,"end"], guia: "L501 264" },
      { nome: "Cartagena", x: 538, y: 220, texto: [506,198,"end"], guia: "L515 193 H511" },
      { nome: "Lima", x: 532, y: 303, texto: [517,317,"end"], aerea: true },
      { nome: "Manaus", x: 573, y: 271, texto: [633,347,"end"] },
    ],
  },
  {
    nome: "Brasil", fundo: "/brasil.webp",
    descricao: "Rotas nacionais ilustrativas para Manaus. Por cabotagem, de Santos, Rio de Janeiro e Pecém. Pelo ar, de São Paulo.",
    rotas: [
      { caminho: "M439 339 Q453 340 469 325 C552 308 604 143 520 130 Q455 85 405 95 C381 124 342 98 295 126",
        segundos: 7.2, fase: .25, setas: ["translate(545.1 256.6) rotate(-63)", "translate(467.5 101.7) rotate(-160)", "translate(354 111) rotate(177)"] },
      { caminho: "M430 328 Q415 188 295 126", segundos: 4.7, fase: .37, aerea: true,
        setas: ["translate(375.5 189.7) rotate(-129)"] },
    ],
    pontos: [
      { nome: "Pecém", x: 520, y: 130, texto: [539,116] },
      { nome: "Santos", x: 439, y: 339, texto: [468,376,"middle"], guia: "L459 358" },
      { nome: "Rio de Janeiro", x: 469, y: 325, texto: [498,344], guia: "L488 339 H491" },
      { nome: "São Paulo", x: 430, y: 328, texto: [399,312,"end"], guia: "L407 307", aerea: true },
      { nome: "Manaus", x: 295, y: 126, texto: [264,144,"end"] },
    ],
  },
  {
    nome: "Manaus", fundo: "/manaus.webp",
    descricao: "Materiais chegam ao porto de Manaus e seguem até a fábrica.",
    rotas: [
      { caminho: "M263 414 Q300 404 353 396 Q410 389 444 337", segundos: 3.78, fase: .15, setas: ["translate(388.8 386.2) rotate(-24.2)"] },
      { caminho: "M444 337 Q468 307 492 299 L538 299 L595 242 L672 242", segundos: 4.92, fase: .42, setas: ["translate(624 242)"] },
    ],
    pontos: [
      { nome: "Origem", x: 263, y: 414, texto: [257,459] },
      { nome: "Porto", x: 444, y: 337, texto: [462,377] },
      { nome: "Fábrica", x: 672, y: 242, texto: [672,209,"middle"] },
    ],
  },
];

function Trajeto({ caminho, segundos, fase, setas, aerea }: Rota) {
  return (
    <g fill="none" className={aerea ? "aerea" : undefined}>
      <path d={caminho} stroke="#080f15" opacity=".63" strokeWidth="4.2" />
      <path d={caminho} className="linha" />
      <path d={caminho} pathLength="100" className="remessa" strokeLinecap="round"
        style={{ animationDuration: segundos+"s", animationDelay: -segundos*fase+"s" }} />
      {setas.map((pos) => (
        <g key={pos} transform={pos}>
          <path className="sentido" d="M9 0 -7 -6.7 -3.8 0 -7 6.7 Z" />
        </g>
      ))}
    </g>
  );
}

export function Mapa() {
  const [indice, selecionar] = useState(0);
  const [pausa, pausar] = useState(false);
  const mapa = mapas[indice];
  const local = mapa.nome === "Manaus";
  return (
    <div className="mapa" data-pausa={pausa}>
      <div className="cartografia" data-local={local} data-vista={mapa.nome} key={mapa.nome}>
        <img src={mapa.fundo} alt="" fetchPriority="high" />
        <svg role="img" aria-label={mapa.descricao} viewBox={local ? "0 0 840 680" : "0 0 720 470"}>
          {mapa.rotas.map((rota) => <Trajeto key={rota.caminho} {...rota} />)}
          {mapa.pontos.map(({x, y, nome, texto: [tx, ty, ancora], guia, aerea}, i) => {
            const fim = i === mapa.pontos.length - 1;
            return (
              <g key={nome} className={aerea ? "aerea" : undefined}>
                {guia && <path d={`M${x} ${y} ${guia}`} fill="none" stroke="#b0c2d5" />}
                <g transform={`translate(${x} ${y})`}>
                  {fim && <>
                    <circle r="36" fill="#f59e0b" opacity=".08" />
                    <circle r="20" className="anel" stroke="#ffcf79" fill="none" />
                    <circle r="15" fill="#f59e0b" fillOpacity=".12" stroke="#fbb542" />
                  </>}
                  <circle r={fim ? 9.5 : local ? 6 : 5.3} stroke="currentColor" fill="#0d1117" strokeWidth="1.5" />
                  <circle r={fim ? 4.8 : 2.65} fill={fim || local ? "#ffd584" : "currentColor"} />
                </g>
                {fim && !local && <text className="destino" x={tx} y={ty-28} textAnchor="end">Destino</text>}
                <text className={fim ? "chegada" : ""} x={tx} y={ty} textAnchor={ancora}>{nome}</text>
              </g>
            );
          })}
          {local && <>
            <text className="chegada" x="396" y="202">Manaus</text>
            <text className="agua" transform="translate(227 215) rotate(21)">Rio Negro</text>
            <text className="agua solimoes" transform="translate(314 517) rotate(-19)">Solimões</text>
          </>}
        </svg>
        {!local && <div className="legendaRotas" aria-hidden="true">
          <span>{mapa.nome === "Brasil" ? "Cabotagem" : "Marítima"}</span>
          <span className="aerea">Aérea</span>
        </div>}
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
