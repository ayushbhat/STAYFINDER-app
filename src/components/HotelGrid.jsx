import HotelCard from './HotelCard.jsx';

export default function HotelGrid({ hotels }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((hotel, index) => (
        <div key={hotel.id} className="animate-fade-up">
          <HotelCard hotel={hotel} index={index} />
        </div>
      ))}
    </div>
  );
}
