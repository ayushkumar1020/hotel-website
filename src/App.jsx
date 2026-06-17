import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingForm from "./components/BookingForm";
import AboutHotel from "./components/AboutHotel";
import FeaturedRooms from "./components/FeaturedRooms";
import Services from "./components/Services";
import Amenities from "./components/Amenities";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import SpecialOffers from "./components/SpecialOffers";
import Restaurant from "./components/Restaurant";
import Statistics from "./components/Statistics";
import LocationMap from "./components/LocationMap";
import FAQ from "./components/FAQ";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <div className="bg-blur one"></div>
      <div className="bg-blur two"></div>
      <Navbar />
      <main className="pt-24">
        <Hero />
        <BookingForm />
        <AboutHotel />
        <FeaturedRooms />
        <SpecialOffers />
        <Services />
        <Amenities />
        <Gallery />
        <Statistics />
        <Testimonials />
        <Restaurant />
        <LocationMap />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;