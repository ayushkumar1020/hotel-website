import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      q: "Do you provide free breakfast?",
      a: "Yes, complimentary breakfast is included."
    },
    {
      q: "Is airport pickup available?",
      a: "Yes, airport pickup and drop service available."
    },
    {
      q: "Do you have a swimming pool?",
      a: "Yes, we have a luxury infinity pool."
    }
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Answers to common questions about bookings, amenities, and guest services.
        </p>

        <div className="grid gap-4 max-w-3xl mx-auto">
          {faqs.map((item, index) => (
            <div key={index} className="glass-card overflow-hidden">
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full text-left px-6 py-5 text-lg font-semibold flex items-center justify-between"
              >
                <span>{item.q}</span>
                <span>{open === index ? '-' : '+'}</span>
              </button>

              {open === index && (
                <div className="border-t border-white/10 px-6 py-5 text-slate-300">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}