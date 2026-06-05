import React, { createContext, useContext, useEffect, useState } from 'react';
import { getFavoriteIds, saveFavoriteIds } from '../storage/favoriteStorage';

const FavoritesContext = createContext(undefined);

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    getFavoriteIds()
      .then(setFavoriteIds)
      .catch(() => setFavoriteIds([]));
  }, []);

  const isFavorite = id => favoriteIds.includes(id);

  const toggleFavorite = id => {
    if (favoriteIds.includes(id)) {
      const index = favoriteIds.indexOf(id);
      favoriteIds.splice(index, 1);
    } else {
      favoriteIds.push(id);
    }
    setFavoriteIds(favoriteIds);
    saveFavoriteIds(favoriteIds);
  };

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return context;
}
