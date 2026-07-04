import { FiTrash2 } from 'react-icons/fi';
import EmptyState from '../components/EmptyState.jsx';
import HotelGrid from '../components/HotelGrid.jsx';
import { useFavorites } from '../context/useFavorites.js';

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <main className="flex-1">
      <section className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="page-shell flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-coral-600">Saved shortlist</p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white sm:text-4xl">Favorite hotels</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Your saved hotels are stored locally in this browser.
            </p>
          </div>
          {favorites.length > 0 && (
            <button type="button" className="btn-secondary" onClick={clearFavorites}>
              <FiTrash2 aria-hidden="true" />
              Clear all
            </button>
          )}
        </div>
      </section>
      <section className="page-shell py-8">
        {favorites.length === 0 ? (
          <EmptyState
            title="No favorites yet"
            message="Save hotels from the listing or details page and they will appear here after refresh."
            actionLabel="Find hotels"
          />
        ) : (
          <HotelGrid hotels={favorites} />
        )}
      </section>
    </main>
  );
}
