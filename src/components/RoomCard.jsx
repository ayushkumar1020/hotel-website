export default function RoomCard({
  image,
  title,
  price,
  guests,
  size
}) {
  return (
    <div className="hotel-card bg-white text-black rounded-3xl overflow-hidden shadow-2xl">

      <div className="zoom-img">
        <img
          src={image}
          alt={title}
          className="w-full h-64 sm:h-72 object-cover"
        />
      </div>

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-2">
          {title}
        </h3>

        <p className="text-gray-500 mb-4">
          Luxury room with premium facilities and
          beautiful interior design.
        </p>

        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <span>👥 {guests} Guests</span>
          <span>📏 {size} sqft</span>
        </div>

        <div className="flex justify-between items-center">

          <h4 className="text-2xl font-bold text-yellow-500">
            ${price}
            <span className="text-sm text-gray-500">
              /night
            </span>
          </h4>

          <button className="gold-btn px-5 py-2 rounded-xl">
            Book Now
          </button>

        </div>

      </div>
    </div>
  );
}