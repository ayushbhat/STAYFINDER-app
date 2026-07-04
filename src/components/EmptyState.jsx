import { Link } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

export default function EmptyState({ title, message, actionLabel, actionTo = '/hotels', onAction }) {
  return (
    <section className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
      <FiSearch className="mx-auto h-10 w-10 text-coral-500" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-bold text-slate-950 dark:text-white">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">{message}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn-primary mt-6" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      {actionLabel && !onAction && (
        <Link to={actionTo} className="btn-primary mt-6">
          {actionLabel}
        </Link>
      )}
    </section>
  );
}
