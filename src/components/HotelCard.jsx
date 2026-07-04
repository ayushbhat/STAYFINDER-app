import { Link } from 'react-router-dom';
import { FiHeart, FiMapPin, FiStar } from 'react-icons/fi';
import { useFavorites } from '../context/useFavorites.js';
import { clampRating, formatCurrency, getHotelImage } from '../utils/hotel.js';

export default function HotelCard({ hotel, index = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(hotel.id);
  const rating = clampRating(hotel.rating);

  return (
    <article
      className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative h-56 overflow-hidden bg-slate-200 dark:bg-slate-800">
        <img
          src={getHotelImage(hotel)}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-lg bg-white/95 shadow-md transition hover:scale-105 ${
            liked ? 'text-coral-500' : 'text-slate-600'
          }`}
          onClick={() => toggleFavorite(hotel)}
          aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
        >
          <FiHeart className={liked ? 'fill-current' : ''} aria-hidden="true" />
        </button>
        <div className="absolute left-3 top-3 rounded-lg bg-slate-950/80 px-3 py-1 text-xs font-bold text-white">
          {formatCurrency(hotel.price)} / night
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="line-clamp-2 text-lg font-bold text-slate-950 dark:text-white">{hotel.name}</h2>
            <span className="flex shrink-0 items-center gap-1 rounded-lg bg-ocean-50 px-2 py-1 text-sm font-bold text-ocean-700 dark:bg-ocean-500/15 dark:text-ocean-100">
              <FiStar className="fill-current" aria-hidden="true" />
              {rating.toFixed(1)}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1 text-sm text-slate-600 dark:text-slate-300">
            <FiMapPin aria-hidden="true" />
            {hotel.location || 'Location available on request'}
          </p>
        </div>
        <p className="line-clamp-2 min-h-11 text-sm leading-6 text-slate-600 dark:text-slate-300">{hotel.description}</p>
        <Link to={`/hotels/${hotel.id}`} className="btn-secondary w-full">
          View details
        </Link>
      </div>
    </article>
  );
}
