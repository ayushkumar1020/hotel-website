export default function BookingForm() {
  return (
    <section id="booking" className="section">
      <div className="container-custom glass-card p-8 md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-gold font-semibold uppercase tracking-[0.25em]">
              Fast reservations
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Reserve your stay in just a few clicks
            </h2>
          </div>
          <button className="btn-gold px-8 py-3 text-sm">Check Availability</button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <input type="date" className="input-field" />
          <input type="date" className="input-field" />
          <input type="number" placeholder="Guests" className="input-field" min="1" />
          <button className="btn-gold w-full px-6 py-4 text-base">Search Rooms</button>
        </div>
      </div>
    </section>
  );
}