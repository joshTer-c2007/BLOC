import Header from "./components/Header";
import ListaNoticias from "./components/ListaNoticias";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="contenido-principal">
        <ListaNoticias />
      </main>
      <footer className="footer">
        <p>© 2026 NewsHub — Todos los derechos reservados</p>
      </footer>
    </div>
  );
}