export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 py-16">
      <div className="container-custom grid gap-10 md:grid-cols-3">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">LuxuryStay</h2>
          <p className="max-w-sm leading-7 text-slate-400">
            Premium hotel experiences with exceptional service, elegant rooms, and unforgettable moments.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3 text-slate-400">
            <li className="hover:text-white transition">Rooms</li>
            <li className="hover:text-white transition">Dining</li>
            <li className="hover:text-white transition">Offers</li>
            <li className="hover:text-white transition">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact</h3>
          <p className="leading-7 text-slate-400">
            123 Luxury Way<br />
            City Center, Country<br />
            +1 (555) 123-4567<br />
            hello@luxurystay.com
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-slate-500">
        © 2026 LuxuryStay Hotel. All rights reserved.
      </div>
    </footer>
  );
}