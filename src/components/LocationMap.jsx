export default function LocationMap() {
  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="section-title">Find Us</h2>
        <p className="section-subtitle">
          Visit our hotel in the heart of the city, close to major attractions and transport.
        </p>

        <div className="overflow-hidden rounded-[32px] shadow-2xl">
          <iframe
            title="map"
            className="w-full h-[520px] border-0"
            src="https://www.google.com/maps/embed?pb="
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}