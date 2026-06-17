export default function AboutHotel() {
  return (
    <section className="section">
      <div className="container-custom grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
        <div className="overflow-hidden rounded-[32px] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1200&q=80"
            alt="Hotel interior"
            className="h-80 sm:h-[420px] lg:h-[460px] w-full object-cover"
          />
        </div>

        <div className="space-y-8">
          <span className="small-tag">About LuxuryStay</span>
          <h2 className="section-title text-left">
            Curated luxury stays with world-class hospitality
          </h2>
          <p className="section-subtitle">
            At LuxuryStay, every stay is tailored to offer elegant design,
            premium comfort, and personalized service. Our suites and amenities
            are created for travelers who expect the best.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="premium-card">
              <h3 className="text-xl font-semibold mb-3">Signature suites</h3>
              <p className="text-slate-300 leading-7">
                Spacious and thoughtfully designed rooms with city or ocean views.
              </p>
            </div>
            <div className="premium-card">
              <h3 className="text-xl font-semibold mb-3">Tailored service</h3>
              <p className="text-slate-300 leading-7">
                Personalized concierge, dining reservations, and wellness planning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}