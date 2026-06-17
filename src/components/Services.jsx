import { FaWifi, FaSwimmingPool, FaUtensils } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaWifi size={40} />,
      title: "Free Wifi",
    },
    {
      icon: <FaSwimmingPool size={40} />,
      title: "Swimming Pool",
    },
    {
      icon: <FaUtensils size={40} />,
      title: "Restaurant",
    },
  ];

  return (
    <section id="services" className="section">
      <div className="container-custom">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Thoughtful services from welcoming reception to premium in-room amenities.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card p-8 text-center"
            >
              <div className="flex justify-center text-amber-400 mb-5">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}