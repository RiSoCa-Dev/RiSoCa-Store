'use client';

import * as React from 'react';

interface FavoritesContextType {
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;
}

const FavoritesContext = React.createContext<FavoritesContextType | undefined>(undefined);

export const useFavorites = () => {
  const context = React.useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = React.useState<string[]>([]);
  const [isInitialLoad, setIsInitialLoad] = React.useState(true);

  React.useEffect(() => {
    try {
      const localData = localStorage.getItem('favoriteIds');
      if (localData) {
        setFavoriteIds(JSON.parse(localData));
      }
    } catch (error) {
      console.error("Failed to parse favorite IDs from localStorage", error);
      setFavoriteIds([]);
    }
    setIsInitialLoad(false);
  }, []);

  React.useEffect(() => {
    if (!isInitialLoad) {
      try {
        localStorage.setItem('favoriteIds', JSON.stringify(favoriteIds));
      } catch (error) {
        console.error("Failed to save favorite IDs to localStorage", error);
      }
    }
  }, [favoriteIds, isInitialLoad]);

  const toggleFavorite = React.useCallback((productId: string) => {
    setFavoriteIds(prevIds => {
      if (prevIds.includes(productId)) {
        return prevIds.filter(id => id !== productId);
      } else {
        return [...prevIds, productId];
      }
    });
  }, []);

  const value = React.useMemo(() => ({
    favoriteIds,
    toggleFavorite,
  }), [favoriteIds, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
