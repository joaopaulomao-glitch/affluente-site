"use client";
import { useState } from "react";

type Veiculo = "navio" | "aviao" | "barco" | "caminhao";
type Rota = {
  caminho: string;
  segundos: number;
  fase: number;
  veiculo?: Veiculo;
  aerea?: boolean;
};
type Ponto = {
  nome: string;
  x: number;
  y: number;
  // Posição da legenda na mesma projeção da base. Uma guia separa cidades vizinhas.
  texto: [number, number, ("middle" | "end")?];
  guia?: string;
  ocultarNomeNoCelular?: boolean;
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
    descricao: "Rotas ilustrativas de chegada a Manaus. Por mar, de Busan, Xangai, Ningbo e Shenzhen via Singapura, e do Panamá via Cartagena. Pelo ar, de Hong Kong via Los Angeles e Miami, e de Lima.",
    // O trajeto marítimo de Singapura contorna a África. Os quatro fluxos terminam em Manaus.
    rotas: [
      { caminho: "M624 143 Q626 153 609 151 L613 163 Q611 178 596 180 Q596 206 576 244 C537 269 491 263 465 318 C427 404 341 341 300 279 Q277 242 254 248 L232 257",
        segundos: 13, fase: .51, veiculo: "navio" },
      { caminho: "M190 221 L202 215 C230 184 280 217 254 248 L232 257",
        segundos: 4.2, fase: .43 },
      { caminho: "M584 188 C485 -27 229 -4 114 147 Q155 134 191 172 Q219 191 232 257",
        segundos: 7.4, fase: .365, veiculo: "aviao", aerea: true },
      { caminho: "M196 284 Q201 262 232 257", segundos: 2.8, fase: .22, aerea: true },
    ],
    pontos: [
      { nome: "Busan", ocultarNomeNoCelular: true, x: 624, y: 143, texto: [641,115,"middle"], guia: "L637 122" },
      { nome: "Xangai", x: 609, y: 151, texto: [592,79,"end"], guia: "L596 74" },
      { nome: "Ningbo", ocultarNomeNoCelular: true, x: 613, y: 163, texto: [633,177], guia: "L631 171" },
      { nome: "Shenzhen", ocultarNomeNoCelular: true, x: 596, y: 180, texto: [610,211], guia: "L607 203" },
      { nome: "Hong Kong", x: 584, y: 188, texto: [557,207,"end"], guia: "L564 202", aerea: true },
      { nome: "Singapura", x: 576, y: 244, texto: [603,276,"middle"], guia: "L594 259" },
      { nome: "Los Angeles", x: 114, y: 147, texto: [110,74,"middle"], guia: "L112 83", aerea: true },
      { nome: "Miami", x: 191, y: 172, texto: [215,157], guia: "L207 152", aerea: true },
      { nome: "Panamá", x: 190, y: 221, texto: [165,226,"end"], guia: "H171" },
      { nome: "Cartagena", ocultarNomeNoCelular: true, x: 202, y: 215, texto: [178,195,"end"], guia: "L185 190" },
      { nome: "Lima", x: 196, y: 284, texto: [168,285,"end"], guia: "L175 280", aerea: true },
      { nome: "Manaus", x: 232, y: 257, texto: [283,338,"end"] },
    ],
  },
  {
    nome: "Brasil", fundo: "/brasil.webp",
    descricao: "Rotas nacionais ilustrativas para Manaus. Por cabotagem, de Santos, Rio de Janeiro e Pecém. Pelo ar, de São Paulo.",
    rotas: [
      { caminho: "M439 339 Q453 340 469 325 C552 308 604 143 520 130 Q455 85 405 95 C381 124 342 98 295 126",
        segundos: 10, fase: .26, veiculo: "navio" },
      { caminho: "M430 328 Q415 188 295 126", segundos: 4, fase: .52, veiculo: "aviao", aerea: true },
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
    descricao: "Materiais chegam de barco ao porto de Manaus e seguem de caminhão até a fábrica.",
    rotas: [
      { caminho: "M263 414 Q300 404 353 396 Q410 389 444 337", segundos: 9, fase: .26, veiculo: "barco" },
      { caminho: "M444 337 Q468 307 492 299 L538 299 L595 242 L672 242", segundos: 9, fase: .26, veiculo: "caminhao" },
    ],
    pontos: [
      { nome: "Origem", x: 263, y: 414, texto: [257,459] },
      { nome: "Porto", x: 444, y: 337, texto: [462,377] },
      { nome: "Fábrica", x: 672, y: 242, texto: [672,209,"middle"] },
    ],
  },
];

const silhuetas: Record<Veiculo, string> = {
  aviao: "M17 0 Q16 -2.5 11 -2.5 H4 L-4 -15 H-7 L-3.5 -2.4 L-11 -1.8 L-14 -6 H-16 L-15 0 L-16 6 H-14 L-11 1.8 L-3.5 2.4 L-7 15 H-4 L4 2.5 H11 Q16 2.5 17 0Z",
  navio: "M-18 -2 H-10 L-8 0 H17 L15 6 Q14 8 11 8 H-10 Q-13 8 -18 -2Z M6 -1.5 V-10 H14 V-1.5Z M5 -13 H15 V-11 H5Z M-11 -3.5 V-7 H-4 V-3.5Z M-2.5 -1.6 V-5.5 H4.5 V-1.6Z M-2.5 -7 V-10.5 H4.5 V-7Z M-11 10 H15 V11.5 H-11Z",
  barco: "M-16 0 H8 L11 -2 H18 L12 6 H-13Z M-13 -2 V-8 H-5 V-2Z M-3 -2 V-6 H6 V-2Z M-14 8 H12 V10 H-14Z",
  caminhao: "M-17 -10 H4 V5 H-17Z M6 -6 H12 L17 0 V5 H6Z M8 -4 V0 H14 L11 -4Z M-6 6 A4 4 0 1 1 -14 6 A4 4 0 1 1 -6 6 M14 6 A4 4 0 1 1 6 6 A4 4 0 1 1 14 6",
};

function Simbolo({ veiculo }: { veiculo: Veiculo }) {
  return (
    <svg className="simboloModal" viewBox="-20 -18 40 36" aria-hidden="true">
      <path d={silhuetas[veiculo]} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

function Trajeto({ caminho, segundos, fase, veiculo, aerea }: Rota) {
  return (
    <g fill="none" className={aerea ? "aerea" : undefined}>
      <path d={caminho} stroke="#080f15" opacity=".63" strokeWidth="4.2" />
      <path d={caminho} className="linha" />
      <g className="remessa" data-modal={veiculo} style={{
        offsetPath: 'path("' + caminho + '")',
        offsetDistance: fase * 100 + "%",
        animationDuration: segundos + "s",
        animationDelay: -segundos * fase + "s",
      }}>
        <circle r="2.8" className="luz" />
        {veiculo && <path className="veiculo" d={silhuetas[veiculo]} fillRule="evenodd" />}
      </g>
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
          {mapa.pontos.map(({x, y, nome, texto: [tx, ty, ancora], guia, aerea, ocultarNomeNoCelular}, i) => {
            const fim = i === mapa.pontos.length - 1;
            return (
              <g key={nome} data-resumir={ocultarNomeNoCelular} className={aerea ? "aerea" : undefined}>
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
          <span><Simbolo veiculo="navio" />{mapa.nome === "Brasil" ? "Cabotagem" : "Marítima"}</span>
          <span className="aerea"><Simbolo veiculo="aviao" />Aérea</span>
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
