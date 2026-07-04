import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiHeart, FiMapPin, FiStar, FiWifi, FiCoffee, FiTruck } from 'react-icons/fi';
import { getHotelById } from '../api/hotelsApi.js';
import EmptyState from '../components/EmptyState.jsx';
import PageLoader from '../components/PageLoader.jsx';
import { useFavorites } from '../context/useFavorites.js';
import { clampRating, formatCurrency, getHotelGallery, getHotelImage } from '../utils/hotel.js';

export default function HotelDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    setLoading(true);
    getHotelById(id)
      .then((result) => {
        if (active) setHotel(result);
      })
      .catch(() => {
        if (active) setError('This hotel could not be loaded from the API.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <PageLoader />;

  if (error || !hotel) {
    return (
      <main className="page-shell flex-1 py-12">
        <EmptyState title="Hotel not found" message={error || 'The selected hotel is unavailable.'} actionLabel="Back to hotels" />
      </main>
    );
  }

  const gallery = getHotelGallery(hotel);
  const liked = isFavorite(hotel.id);
  const rating = clampRating(hotel.rating);

  return (
    <main className="flex-1">
      <section className="page-shell py-8">
        <Link to="/hotels" className="btn-secondary mb-6">
          <FiArrowLeft aria-hidden="true" />
          Back to hotels
        </Link>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="overflow-hidden rounded-lg">
            <img src={getHotelImage(hotel)} alt={hotel.name} className="h-[360px] w-full object-cover sm:h-[520px]" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {(gallery.length ? gallery : [getHotelImage(hotel)]).slice(0, 4).map((photo, index) => (
              <img
                key={`${photo}-${index}`}
                src={photo}
                alt={`${hotel.name} view ${index + 1}`}
                className="h-40 w-full rounded-lg object-cover sm:h-[252px]"
                loading="lazy"
              />
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <section>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-950 dark:text-white sm:text-4xl">{hotel.name}</h1>
                <p className="mt-3 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <FiMapPin aria-hidden="true" />
                  {hotel.location || 'Location available on request'}
                </p>
              </div>
              <span className="flex w-fit items-center gap-2 rounded-lg bg-ocean-50 px-4 py-2 font-bold text-ocean-700 dark:bg-ocean-500/15 dark:text-ocean-100">
                <FiStar className="fill-current" aria-hidden="true" />
                {rating.toFixed(1)}
              </span>
            </div>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-700 dark:text-slate-300">{hotel.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: FiWifi, label: 'Fast Wi-Fi' },
                { icon: FiCoffee, label: 'Breakfast options' },
                { icon: FiTruck, label: 'Easy transfers' },
              ].map((amenity) => (
                <div key={amenity.label} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <amenity.icon className="h-6 w-6 text-coral-500" aria-hidden="true" />
                  <p className="mt-3 font-semibold">{amenity.label}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-500 dark:text-slate-400">Starting from</p>
            <p className="mt-1 text-3xl font-extrabold text-slate-950 dark:text-white">{formatCurrency(hotel.price)}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">per night, taxes may vary</p>
            <button type="button" className="btn-primary mt-6 w-full" onClick={() => toggleFavorite(hotel)}>
              <FiHeart className={liked ? 'fill-current' : ''} aria-hidden="true" />
              {liked ? 'Saved to favorites' : 'Save favorite'}
            </button>
            <a className="btn-secondary mt-3 w-full" href={`mailto:booking@stayfinder.app?subject=Booking request for ${encodeURIComponent(hotel.name)}`}>
              Request booking
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
