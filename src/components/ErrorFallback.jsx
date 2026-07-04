import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 dark:bg-slate-950 dark:text-white">
      <section className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-8 text-center shadow-card dark:border-slate-800 dark:bg-slate-900">
        <FiAlertTriangle className="mx-auto mb-4 h-10 w-10 text-coral-500" aria-hidden="true" />
        <h1 className="text-2xl font-bold">Something needs a quick refresh</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {error?.message || 'The app ran into an unexpected issue.'}
        </p>
        <button type="button" className="btn-primary mt-6" onClick={resetErrorBoundary}>
          <FiRefreshCw aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
