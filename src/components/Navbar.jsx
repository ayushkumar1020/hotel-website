import { FaHotel } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl bg-slate-950/70">
      <div className="container-custom flex items-center justify-between gap-6 py-5">
        <div className="flex items-center gap-3 text-white">
          <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-3 text-slate-950">
            <FaHotel />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">LuxuryStay</h1>
            <p className="text-sm text-slate-400">Premium Hotel</p>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-slate-200 text-sm font-medium">
          <li>
            <a href="#home" className="nav-link">
              Home
            </a>
          </li>
          <li>
            <a href="#rooms" className="nav-link">
              Rooms
            </a>
          </li>
          <li>
            <a href="#services" className="nav-link">
              Services
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
        </ul>

        <a href="#booking" className="btn-gold hidden md:inline-flex px-6 py-3 text-sm">
          Book Now
        </a>
      </div>
    </nav>
  );
}