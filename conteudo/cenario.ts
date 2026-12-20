export function cenario(atraso: 0 | 3 | 5) {
  const saldo = 3600,
    consumo = 400,
    custoDia = 50000;
  const dias = saldo / consumo;
  const limite = dias + 1;
  const chegada = limite + atraso;
  return {
    saldo,
    consumo,
    custoDia,
    dias,
    limite,
    chegada,
    antecipar: consumo * atraso,
    risco: custoDia * atraso,
  };
}
