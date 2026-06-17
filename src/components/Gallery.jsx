export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80",
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="section-title">Hotel Gallery</h2>
        <p className="section-subtitle">
          Explore our stunning spaces, from elegant rooms to sophisticated leisure areas.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={img}
                alt={`Gallery image ${i + 1}`}
                className="h-64 sm:h-72 w-full object-cover transition duration-500 ease-in-out hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}