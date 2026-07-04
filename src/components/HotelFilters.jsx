import { FiFilter, FiSearch, FiSliders, FiX } from 'react-icons/fi';

export default function HotelFilters({ filters, onChange, onReset, locations }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
        <label className="relative">
          <span className="sr-only">Search hotels</span>
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            className="control w-full pl-10"
            value={filters.search}
            onChange={(event) => update('search', event.target.value)}
            placeholder="Search by name, place, or description"
          />
        </label>

        <label>
          <span className="sr-only">Location</span>
          <select className="control w-full" value={filters.location} onChange={(event) => update('location', event.target.value)}>
            <option value="">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="sr-only">Minimum rating</span>
          <select className="control w-full" value={filters.min_rating} onChange={(event) => update('min_rating', event.target.value)}>
            <option value="">Any rating</option>
            <option value="4.5">4.5+ excellent</option>
            <option value="4">4.0+ very good</option>
            <option value="3">3.0+ good</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Sort hotels</span>
          <select className="control w-full" value={filters.order_by} onChange={(event) => update('order_by', event.target.value)}>
            <option value="">Recommended</option>
            <option value="price">Price: low to high</option>
            <option value="-price">Price: high to low</option>
            <option value="-rating">Highest rated</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>

        <button type="button" className="btn-secondary h-11" onClick={onReset}>
          <FiX aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="flex items-center gap-2">
          <FiSliders className="text-slate-400" aria-hidden="true" />
          <input
            className="control w-full"
            type="number"
            min="0"
            value={filters.min_price}
            onChange={(event) => update('min_price', event.target.value)}
            placeholder="Min price"
          />
        </label>
        <label className="flex items-center gap-2">
          <FiFilter className="text-slate-400" aria-hidden="true" />
          <input
            className="control w-full"
            type="number"
            min="0"
            value={filters.max_price}
            onChange={(event) => update('max_price', event.target.value)}
            placeholder="Max price"
          />
        </label>
        <label>
          <span className="sr-only">Results per page</span>
          <select className="control w-full" value={filters.limit} onChange={(event) => update('limit', event.target.value)}>
            <option value="6">6 per page</option>
            <option value="9">9 per page</option>
            <option value="12">12 per page</option>
          </select>
        </label>
      </div>
    </section>
  );
}
