import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiHeart, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { MdHotel } from 'react-icons/md';
import { useFavorites } from '../context/useFavorites.js';
import { useTheme } from '../context/useTheme.js';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Hotels', path: '/hotels' },
  { label: 'Favorites', path: '/favorites' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { favoritesCount } = useFavorites();
  const { isDark, toggleTheme } = useTheme();

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-coral-50 text-coral-600 dark:bg-coral-500/10 dark:text-coral-100'
        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/88">
      <nav className="page-shell flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-slate-950 dark:text-white">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-coral-500 text-white">
            <MdHotel aria-hidden="true" />
          </span>
          StayFinder
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/favorites" className="icon-btn relative" aria-label="Saved hotels">
            <FiHeart aria-hidden="true" />
            {favoritesCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ocean-500 px-1 text-[11px] font-bold text-white">
                {favoritesCount}
              </span>
            )}
          </Link>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
            {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <button type="button" className="icon-btn md:hidden" onClick={() => setIsOpen((open) => !open)} aria-label="Menu">
            {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass} onClick={() => setIsOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
