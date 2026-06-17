export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10">
        Guest Reviews
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <p>
            Amazing stay experience. Rooms were luxurious and
            service was exceptional.
          </p>

          <h4 className="font-bold mt-4">
            - John Smith
          </h4>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <p>
            Best hotel experience ever. Highly recommended.
          </p>

          <h4 className="font-bold mt-4">
            - Sarah Wilson
          </h4>
        </div>
      </div>
    </section>
  );
}
