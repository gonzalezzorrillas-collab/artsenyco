import './Hero.css';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Sabor Premium 🍔</h1>
        <p className="hero-sub">
          Experiencia gastronómica moderna, rápida y llena de sabor.
        </p>
        <a href="https://wa.me/57XXXXXXXXX" className="hero-btn">
          Ordenar ahora
        </a>
      </div>
    </section>
  );
}