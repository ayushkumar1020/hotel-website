import {
  FaWifi,
  FaSwimmingPool,
  FaDumbbell,
  FaParking
} from "react-icons/fa";

export default function Amenities() {
  const items = [
    { icon: <FaWifi />, title: "Free Wifi" },
    { icon: <FaSwimmingPool />, title: "Infinity Pool" },
    { icon: <FaDumbbell />, title: "Gym" },
    { icon: <FaParking />, title: "Free Parking" },
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="section-title">Amenities</h2>
        <p className="section-subtitle">
          Enjoy premium hotel facilities built for relaxation and convenience.
        </p>

        <div className="grid gap-6 md:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="glass-card p-8 text-center"
            >
              <div className="text-4xl text-amber-400 flex justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}