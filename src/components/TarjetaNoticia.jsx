const categorias = ["Ecuador", "Mundo", "Política", "Economía", "Deportes", "Tecnología", "Cultura", "Salud"];

const imagenes = [
  "https://picsum.photos/seed/ec1/600/400",
  "https://picsum.photos/seed/ec2/600/400",
  "https://picsum.photos/seed/ec3/600/400",
  "https://picsum.photos/seed/ec4/600/400",
  "https://picsum.photos/seed/ec5/600/400",
  "https://picsum.photos/seed/ec6/600/400",
  "https://picsum.photos/seed/ec7/600/400",
  "https://picsum.photos/seed/ec8/600/400",
  "https://picsum.photos/seed/ec9/600/400",
  "https://picsum.photos/seed/ec10/600/400",
  "https://picsum.photos/seed/ec11/600/400",
  "https://picsum.photos/seed/ec12/600/400",
];

const titulos = [
  "Gobierno anuncia nuevas medidas económicas para reactivar el sector productivo",
  "Selección nacional clasifica a la siguiente ronda del torneo internacional",
  "Investigadores ecuatorianos desarrollan tecnología de punta en energías renovables",
  "Asamblea Nacional debate reformas al código laboral en sesión extraordinaria",
  "Precio del petróleo sube y beneficia las reservas del país",
  "Festival cultural reúne a miles de personas en el centro histórico",
  "Nuevas rutas aéreas conectarán Ecuador con destinos de Europa y Asia",
  "Expertos alertan sobre el impacto del cambio climático en la región andina",
  "Municipio lanza plan de movilidad sostenible para reducir la contaminación",
  "Emprendedores locales conquistan mercados internacionales con productos artesanales",
  "Sistema de salud pública recibe inversión histórica para modernizar hospitales",
  "Universidades del país firman acuerdos de cooperación con instituciones extranjeras",
];

const cuerpos = [
  "El Ministerio de Economía presentó un paquete de medidas orientadas a dinamizar la producción nacional y generar nuevas fuentes de empleo en los sectores más afectados.",
  "Con una actuación destacada, los jugadores lograron imponerse ante su rival y asegurar su lugar en la siguiente fase de la competencia continental.",
  "El equipo de investigación presentó sus resultados ante organismos internacionales, quienes destacaron el potencial de la propuesta para ser replicada en otros países.",
  "Los legisladores debatieron durante más de ocho horas las propuestas de reforma que buscan modernizar las relaciones laborales y proteger los derechos de los trabajadores.",
  "El incremento en los precios internacionales del crudo representa un alivio para las finanzas públicas y permite ampliar el presupuesto destinado a obras de infraestructura.",
  "La celebración reunió a artistas, músicos y artesanos de todas las regiones del país en un evento que destacó la riqueza cultural y la diversidad del Ecuador.",
  "La aerolínea confirmó la apertura de nuevas frecuencias que facilitarán el turismo y el comercio, reduciendo los tiempos de conexión con los principales hubs mundiales.",
  "Un informe elaborado por especialistas advierte sobre el retroceso de los glaciares y el impacto en las fuentes de agua que abastecen a las principales ciudades.",
  "El plan contempla la ampliación de ciclovías, la renovación de la flota de transporte público y la implementación de zonas de emisión cero en el centro de la ciudad.",
  "Pequeños productores han logrado posicionar sus productos en ferias internacionales, generando divisas y visibilidad para la marca país en el exterior.",
  "La inversión permitirá renovar equipos médicos, ampliar la capacidad de atención y contratar nuevo personal especializado en las áreas de mayor demanda.",
  "Los convenios abarcan intercambios estudiantiles, investigación conjunta y programas de doble titulación que beneficiarán a miles de estudiantes universitarios.",
];

export default function TarjetaNoticia({ info, tipo = "normal" }) {
  const categoria = categorias[info.id % categorias.length];
  const imagen = imagenes[info.id % imagenes.length];
  const titulo = titulos[info.id % titulos.length];
  const cuerpo = cuerpos[info.id % cuerpos.length];
  const tiempo = `Hace ${info.id * 4} min`;

  if (tipo === "principal") {
    return (
      <article className="card-principal">
        <div className="card-principal-imagen-wrapper">
          <img src={imagen} alt={titulo} className="card-principal-imagen" />
          <span className="etiqueta">{categoria}</span>
        </div>
        <div className="card-principal-cuerpo">
          <span className="card-tiempo">{tiempo}</span>
          <h1 className="card-principal-titulo">{titulo}</h1>
          <p className="card-principal-texto">{cuerpo}</p>
          <button className="card-btn">Leer nota completa →</button>
        </div>
      </article>
    );
  }

  if (tipo === "lista") {
    return (
      <article className="card-lista">
        <img src={imagen} alt={titulo} className="card-lista-imagen" />
        <div className="card-lista-cuerpo">
          <span className="etiqueta-pequeña">{categoria}</span>
          <h3 className="card-lista-titulo">{titulo}</h3>
          <span className="card-tiempo">{tiempo}</span>
        </div>
      </article>
    );
  }

  return (
    <article className="card">
      <div className="card-imagen-wrapper">
        <img src={imagen} alt={titulo} className="card-imagen" />
        <span className="etiqueta">{categoria}</span>
      </div>
      <div className="card-cuerpo">
        <span className="card-tiempo">{tiempo}</span>
        <h2 className="card-titulo">{titulo}</h2>
        <p className="card-texto">{cuerpo}</p>
      </div>
    </article>
  );
}