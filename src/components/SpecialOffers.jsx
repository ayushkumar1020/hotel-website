import { FaPercent } from "react-icons/fa";

export default function SpecialOffers() {
  const offers = [
    {
      title: "Weekend Escape",
      discount: "30% OFF",
      description:
        "Book your weekend stay and enjoy luxury services at a discounted price.",
    },
    {
      title: "Family Package",
      discount: "25% OFF",
      description:
        "Perfect family vacation package with complimentary breakfast.",
    },
    {
      title: "Honeymoon Special",
      discount: "40% OFF",
      description:
        "Romantic suite with candlelight dinner and spa access included.",
    },
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="section-title">Special Offers</h2>
        <p className="section-subtitle">
          Save on your next luxury getaway with our curated seasonal packages.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="glass-card p-8 hover:-translate-y-2 transition-transform"
            >
              <div className="flex justify-center mb-5 text-amber-300">
                <FaPercent size={40} />
              </div>

              <h3 className="text-2xl font-bold text-center mb-3 text-white">
                {offer.title}
              </h3>

              <p className="text-4xl font-extrabold text-center text-amber-400 mb-4">
                {offer.discount}
              </p>

              <p className="text-slate-300 text-center mb-6 leading-7">
                {offer.description}
              </p>

              <button className="btn-gold w-full py-3 text-sm">Claim Offer</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}