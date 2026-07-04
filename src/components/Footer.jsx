import { Link } from 'react-router-dom';
import { FiGithub, FiMapPin, FiMail } from 'react-icons/fi';
import { MdHotel } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="page-shell grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-lg font-extrabold text-slate-950 dark:text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-coral-500 text-white">
              <MdHotel aria-hidden="true" />
            </span>
            StayFinder
          </div>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
            A polished hotel discovery experience for comparing stays, saving favorites, and moving from browsing to booking decisions faster.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">Explore</h2>
          <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Link to="/hotels" className="hover:text-coral-600">Hotel listings</Link>
            <Link to="/favorites" className="hover:text-coral-600">Saved stays</Link>
            <a href="https://demohotelsapi.pythonanywhere.com/" className="hover:text-coral-600">API documentation</a>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">Contact</h2>
          <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2"><FiMapPin aria-hidden="true" /> Remote internship project</span>
            <span className="flex items-center gap-2"><FiMail aria-hidden="true" /> hello@stayfinder.app</span>
            <span className="flex items-center gap-2"><FiGithub aria-hidden="true" /> Ready for GitHub</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Built with React, Vite, Tailwind CSS, Axios, and thoughtful details.
      </div>
    </footer>
  );
}
