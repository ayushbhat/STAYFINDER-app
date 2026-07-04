import { FavoritesProvider } from './FavoritesContext.jsx';
import { ThemeProvider } from './ThemeContext.jsx';

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <FavoritesProvider>{children}</FavoritesProvider>
    </ThemeProvider>
  );
}
