import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar-logo">Artsenyco</span>

      <div className="navbar-links">
        <a href="#inicio">Inicio</a>
        <a href="#menu">Menú</a>
        <a href="#galeria">Galería</a>
        <a href="#contacto">Contacto</a>
      </div>

      <a href="https://wa.me/57XXXXXXXXX" className="navbar-btn">
        Ordenar
      </a>
    </nav>
  );
}