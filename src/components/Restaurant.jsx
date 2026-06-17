function Restaurant() {
  return (
    <section className="section">
      <div className="container-custom grid gap-10 md:grid-cols-2 items-center">
        <div className="glass-card p-10">
          <span className="small-tag">Fine Dining</span>
          <h2 className="section-title text-left">Gourmet cuisine in an elegant setting</h2>
          <p className="section-subtitle text-left">
            Enjoy signature dishes crafted by executive chefs, paired with premium wines and impeccable service.
          </p>
          <button className="btn-gold mt-6 px-8 py-4">Explore Menu</button>
        </div>

        <div className="overflow-hidden rounded-[32px] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
            alt="Restaurant"
            className="h-80 sm:h-[420px] lg:h-[460px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Restaurant;