import { useMemo } from 'react';
import { FavoritesContext } from './favoritesContextValue.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('stayfinder-favorites', []);

  const value = useMemo(() => {
    const ids = new Set(favorites.map((hotel) => String(hotel.id)));

    return {
      favorites,
      favoritesCount: favorites.length,
      isFavorite: (id) => ids.has(String(id)),
      toggleFavorite: (hotel) => {
        setFavorites((current) => {
          const exists = current.some((item) => String(item.id) === String(hotel.id));
          if (exists) return current.filter((item) => String(item.id) !== String(hotel.id));
          return [hotel, ...current];
        });
      },
      clearFavorites: () => setFavorites([]),
    };
  }, [favorites, setFavorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
