import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { getHotels } from '../api/hotelsApi.js';
import EmptyState from '../components/EmptyState.jsx';
import HotelFilters from '../components/HotelFilters.jsx';
import HotelGrid from '../components/HotelGrid.jsx';
import HotelSkeleton from '../components/HotelSkeleton.jsx';
import { sortHotels } from '../utils/hotel.js';

const initialFilters = {
  search: '',
  location: '',
  min_price: '',
  max_price: '',
  min_rating: '',
  order_by: '',
  limit: '9',
};

export default function Hotels() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...initialFilters,
    search: searchParams.get('search') || '',
  }));
  const [hotels, setHotels] = useState([]);
  const [allLocations, setAllLocations] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getHotels({ limit: 100 })
      .then((result) => {
        if (!active) return;
        const locations = [...new Set(result.data.map((hotel) => hotel.location).filter(Boolean))].sort();
        setAllLocations(locations);
      })
      .catch(() => {
        if (active) setAllLocations([]);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const timeout = window.setTimeout(() => {
      setLoading(true);
      setError('');
      const limit = Number(filters.limit);
      const skip = (page - 1) * limit;

      getHotels({ ...filters, skip })
        .then((result) => {
          if (!active) return;
          const sorted = sortHotels(result.data, filters.order_by);
          setHotels(sorted);
          setCount(result.count || sorted.length);

          const params = new URLSearchParams();
          if (filters.search) params.set('search', filters.search);
          setSearchParams(params, { replace: true });
        })
        .catch(() => {
          if (!active) return;
          setError('We could not load hotels from the API. Please check your connection and try again.');
          setHotels([]);
          setCount(0);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [filters, page, setSearchParams]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(count / Number(filters.limit))), [count, filters.limit]);

  const updateFilters = (nextFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  return (
    <main className="flex-1">
      <section className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="page-shell">
          <p className="text-sm font-bold uppercase tracking-wide text-coral-600">Hotel listings</p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white sm:text-4xl">Search, filter, and compare stays</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Browse hotels from the live API with persisted favorites, responsive cards, and practical controls for quick shortlisting.
          </p>
        </div>
      </section>

      <section className="page-shell py-8">
        <HotelFilters filters={filters} onChange={updateFilters} onReset={resetFilters} locations={allLocations} />

        <div className="my-6 flex flex-col justify-between gap-3 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center">
          <span>{loading ? 'Loading hotels...' : `${count || hotels.length} hotels found`}</span>
          <span>
            Page {page} of {totalPages}
          </span>
        </div>

        {loading && <HotelSkeleton count={Number(filters.limit)} />}
        {!loading && error && <EmptyState title="Unable to load hotels" message={error} actionLabel="Try the homepage" actionTo="/" />}
        {!loading && !error && hotels.length === 0 && (
          <EmptyState
            title="No stays match those filters"
            message="Try removing a price, rating, or location filter to widen the search."
            actionLabel="Reset search"
            onAction={resetFilters}
          />
        )}
        {!loading && !error && hotels.length > 0 && <HotelGrid hotels={hotels} />}

        {!loading && !error && hotels.length > 0 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button type="button" className="btn-secondary" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1}>
              <FiChevronLeft aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              disabled={page >= totalPages}
            >
              Next
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
