export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-image"></div>
      <div className="container-custom flex min-h-[calc(100vh-96px)] items-center">
        <div className="hero-card p-10 md:p-14">
          <span className="small-tag">5-Star Luxury Hotel</span>
          <h1 className="hero-title text-white">
            Discover unforgettable luxury and comfort.
          </h1>
          <p className="hero-copy mt-6 text-lg max-w-2xl">
            Enjoy premium rooms, elegant dining, and world-class service
            designed for modern travelers. Your refined getaway starts here.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="btn-gold px-8 py-4 w-full sm:w-auto">
              Book Your Stay
            </button>
            <button className="border border-white/20 text-white rounded-full px-8 py-4 transition hover:bg-white/10 w-full sm:w-auto">
              Explore Rooms
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}