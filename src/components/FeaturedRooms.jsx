import RoomCard from "./RoomCard";

export default function FeaturedRooms() {

  const rooms = [
    {
      title: "Deluxe Room",
      price: "199",
      guests: "2",
      size: "450",
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
    },

    {
      title: "Executive Suite",
      price: "299",
      guests: "4",
      size: "650",
      image:
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
    },

    {
      title: "Royal Suite",
      price: "499",
      guests: "6",
      size: "950",
      image:
        "https://images.unsplash.com/photo-1582719508461-905c673771fd"
    }
  ];

  return (
    <section id="rooms" className="section">
      <div className="container-custom">
        <h2 className="section-title">Featured <span>Rooms</span></h2>
        <p className="section-subtitle">
          Elegant rooms designed to deliver comfort, style, and an unforgettable stay.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, index) => (
            <RoomCard
              key={index}
              image={room.image}
              title={room.title}
              price={room.price}
              guests={room.guests}
              size={room.size}
            />
          ))}
        </div>
      </div>
    </section>
  );
}