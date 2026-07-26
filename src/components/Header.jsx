export default function Header() {
  return (
    <div>
      <div className="topbar">
        <span>📅 Miércoles, 17 de Junio de 2026</span>
        <span>🌍 Edición Internacional</span>
      </div>
      <header className="header">
        <div className="header-contenido">
          <div className="logo-area">
            <span className="logo-icono">📰</span>
            <span className="logo-texto">NewsHub</span>
          </div>
          <nav className="nav">
            <a href="#">Inicio</a>
            <a href="#">Mundo</a>
            <a href="#">Tecnología</a>
            <a href="#">Economía</a>
            <a href="#">Deportes</a>
            <a href="#">Cultura</a>
          </nav>
        </div>
      </header>
      <div className="breaking">
        <span className="breaking-label">ÚLTIMA HORA</span>
        <span className="breaking-texto">Noticias en tiempo real desde JSONPlaceholder API — 100 publicaciones disponibles</span>
      </div>
    </div>
  );
}