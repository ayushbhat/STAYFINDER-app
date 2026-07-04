import { Link } from 'react-router-dom';
import { FiArrowLeft, FiCompass } from 'react-icons/fi';

export default function NotFound() {
  return (
    <main className="page-shell flex flex-1 items-center justify-center py-16">
      <section className="max-w-xl text-center">
        <FiCompass className="mx-auto h-12 w-12 text-coral-500" aria-hidden="true" />
        <p className="mt-6 text-sm font-bold uppercase tracking-wide text-coral-600">404</p>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-950 dark:text-white">This stay is off the map</h1>
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          The page you opened does not exist. Head back to the listings and keep exploring.
        </p>
        <Link to="/hotels" className="btn-primary mt-8">
          <FiArrowLeft aria-hidden="true" />
          Back to hotels
        </Link>
      </section>
    </main>
  );
}
