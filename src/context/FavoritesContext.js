import React, { createContext, useContext, useEffect, useState } from 'react';
import { getFavoriteUsers, saveFavoriteUsers } from '../storage/favoriteStorage';

const FavoritesContext = createContext(undefined);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    getFavoriteUsers()
      .then(setFavorites)
      .catch(() => setFavorites([]));
  }, []);

  const isFavorite = id => favorites.some(u => u.id === id);

  const toggleFavorite = user => {
    if (!user || !user.id) return;
    const isFav = favorites.some(u => u.id === user.id);
    let updated;
    if (isFav) {
      updated = favorites.filter(u => u.id !== user.id);
    } else {
      updated = [...favorites, user];
    }
    setFavorites(updated);
    saveFavoriteUsers(updated);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite }}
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

