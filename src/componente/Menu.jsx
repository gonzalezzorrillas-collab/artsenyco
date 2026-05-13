import './Menu.css';

const food = [
  {
    name: "Salchipapa Crunch",
    price: "$14.000",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
  {
    name: "Burger Premium",
    price: "$22.000",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
  },
  {
    name: "Combo Especial",
    price: "$28.000",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="menu-section">
      <h2 className="section-title">Nuestro Menú</h2>
      <div className="menu-grid">
        {food.map((item, i) => (
          <div key={i} className="menu-card">
            <img src={item.img} alt={item.name} className="menu-card-img" />
            <div className="menu-card-body">
              <h3 className="menu-card-name">{item.name}</h3>
              <p className="menu-card-price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}