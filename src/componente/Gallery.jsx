import './Gallery.css';

const photos = [
  "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600",
];

export default function Gallery() {
  return (
    <section id="galeria" className="gallery-section">
      <h2 className="section-title">Galería</h2>
      <div className="gallery-grid">
        {photos.map((src, i) => (
          <div key={i} className="gallery-item">
            <img src={src} alt={`Foto ${i + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}