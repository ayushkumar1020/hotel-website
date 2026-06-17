export default function Newsletter() {
  return (
    <section className="section">
      <div className="container-custom glass-card p-10 text-center">
        <span className="small-tag">Stay in touch</span>
        <h2 className="text-4xl font-bold mb-4">Subscribe to our newsletter</h2>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8">
          Receive exclusive offers, hotel news, and events directly in your inbox.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row justify-center items-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="input-field max-w-xl"
          />
          <button className="btn-gold px-8 py-4 w-full sm:w-auto">Subscribe</button>
        </div>
      </div>
    </section>
  );
}