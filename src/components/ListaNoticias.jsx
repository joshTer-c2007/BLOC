import { useEffect, useState } from "react";
import TarjetaNoticia from "./TarjetaNoticia";

export default function ListaNoticias() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        if (!res.ok) throw new Error("Error");
        return res.json();
      })
      .then((data) => {
        setNoticias(data.slice(0, 12));
        setCargando(false);
      })
      .catch(() => {
        setError("No se pudieron cargar las noticias");
        setCargando(false);
      });
  }, []);

  if (cargando) return <p className="mensaje">⏳ Cargando noticias...</p>;
  if (error) return <p className="mensaje error">{error}</p>;

  const principal = noticias[0];
  const secundarias = noticias.slice(1, 4);
  const lista = noticias.slice(4, 8);
  const grilla = noticias.slice(8, 12);

  return (
    <div className="layout">

      <div className="columna-principal">
        <div className="seccion-label">DESTACADO</div>
        <TarjetaNoticia info={principal} tipo="principal" />

        <div className="seccion-label" style={{ marginTop: "32px" }}>DE INTERÉS</div>
        <div className="grid-tres">
          {secundarias.map((n) => (
            <TarjetaNoticia key={n.id} info={n} tipo="normal" />
          ))}
        </div>
      </div>

      <div className="columna-lateral">
        <div className="seccion-label">ÚLTIMA HORA</div>
        <div className="lista-noticias">
          {lista.map((n) => (
            <TarjetaNoticia key={n.id} info={n} tipo="lista" />
          ))}
        </div>

        <div className="indicadores">
          <div className="seccion-label" style={{ marginTop: "24px" }}>INDICADORES</div>
          <div className="indicador-item">
            <span>🛢️ Petróleo WTI</span>
            <span className="indicador-valor verde">$78.42 ▲</span>
          </div>
          <div className="indicador-item">
            <span>💵 Dólar / Euro</span>
            <span className="indicador-valor rojo">1.08 ▼</span>
          </div>
          <div className="indicador-item">
            <span>📈 Riesgo País</span>
            <span className="indicador-valor rojo">1,842 ▼</span>
          </div>
          <div className="indicador-item">
            <span>🌽 Precio Maíz</span>
            <span className="indicador-valor verde">$4.21 ▲</span>
          </div>
        </div>
      </div>

      <div className="fila-completa">
        <div className="seccion-label">MÁS NOTICIAS</div>
        <div className="grid-cuatro">
          {grilla.map((n) => (
            <TarjetaNoticia key={n.id} info={n} tipo="normal" />
          ))}
        </div>
      </div>

    </div>
  );
}