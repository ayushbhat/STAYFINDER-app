import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiMapPin, FiSearch, FiShield, FiSliders, FiStar } from 'react-icons/fi';
import { getHotels } from '../api/hotelsApi.js';
import EmptyState from '../components/EmptyState.jsx';
import HotelGrid from '../components/HotelGrid.jsx';
import HotelSkeleton from '../components/HotelSkeleton.jsx';
import { sortHotels } from '../utils/hotel.js';

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getHotels({ limit: 6, order_by: '-rating' })
      .then((result) => {
        if (active) setHotels(sortHotels(result.data, '-rating').slice(0, 6));
      })
      .catch(() => {
        if (active) setError('Featured hotels could not be loaded right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(
    () => [
      { label: 'Curated stays', value: '50+' },
      { label: 'Local favorites', value: 'Saved' },
      { label: 'Responsive views', value: '4' },
    ],
    [],
  );

  const submit = (event) => {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/hotels?search=${encodeURIComponent(query)}` : '/hotels');
  };

  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=80"
          alt="Luxury hotel pool and suites"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/70 to-slate-900/30" />
        <div className="page-shell relative grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-4 inline-flex rounded-lg bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur">
              Hotel discovery for every screen
            </p>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Find stays worth remembering.</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-100 sm:text-lg">
              Compare beautiful hotels, filter by what matters, and save favorites in a fast React experience inspired by modern travel marketplaces.
            </p>
            <form onSubmit={submit} className="mt-8 flex flex-col gap-3 rounded-lg bg-white p-2 shadow-2xl sm:flex-row">
              <label className="relative flex-1">
                <span className="sr-only">Search hotels</span>
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search hotels, cities, or experiences"
                  className="h-12 w-full rounded-lg border-0 pl-11 pr-4 text-slate-900 outline-none"
                />
              </label>
              <button type="submit" className="btn-primary">
                Search stays
                <FiArrowRight aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur">
                <div className="text-3xl font-extrabold">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: FiSliders, title: 'Smart filtering', text: 'Narrow stays by location, price, rating, and result count.' },
            { icon: FiStar, title: 'Quick comparisons', text: 'Cards surface rating, price, place, imagery, and details instantly.' },
            { icon: FiShield, title: 'Saved decisions', text: 'Favorites persist locally so shortlists survive page refreshes.' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <item.icon className="h-7 w-7 text-coral-500" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-16">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-coral-600">
              <FiMapPin aria-hidden="true" />
              Featured stays
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">Top-rated hotels</h2>
          </div>
          <Link to="/hotels" className="btn-secondary">
            Browse all
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        {loading && <HotelSkeleton count={6} />}
        {!loading && error && <EmptyState title="Hotels are taking a moment" message={error} actionLabel="Open listings" />}
        {!loading && !error && <HotelGrid hotels={hotels} />}
      </section>
    </main>
  );
}
