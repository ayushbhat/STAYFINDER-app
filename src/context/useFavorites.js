import { useContext } from 'react';
import { FavoritesContext } from './favoritesContextValue.js';

export const useFavorites = () => useContext(FavoritesContext);
