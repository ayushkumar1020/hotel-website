export default function Statistics() {
  const stats = [
    { value: '500+', label: 'Luxury Rooms' },
    { value: '50k+', label: 'Happy Guests' },
    { value: '15+', label: 'Years Experience' },
    { value: '24/7', label: 'Guest Support' },
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((item, index) => (
            <div key={index} className="stats-card text-center">
              <h2 className="text-4xl font-extrabold text-white">{item.value}</h2>
              <p className="mt-3 text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}