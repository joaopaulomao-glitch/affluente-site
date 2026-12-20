"use client";
import { useState, useEffect } from "react";
import { proxima, dataCurta, hora } from "@/conteudo/aulas";
export function useAula() {
  const [a, set] = useState(() => proxima());
  useEffect(() => {
    const refresh = () => set(proxima());
    refresh();
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  return a;
}
export function DataAula() {
  const a = useAula();
  return (
    <p className="date" suppressHydrationWarning>
      {a ? dataCurta(a) + " às " + hora(a) : "Próxima data em breve"}
    </p>
  );
}
