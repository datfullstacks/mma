import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  addFavorite,
  fetchFavorites,
  removeAllFavorites,
  removeFavorite,
} from "../api/handbagApi";
import { favoritesStorageKey, USER_STORAGE_KEY } from "../config/constants";

const AppContext = createContext(null);

const normalizeUserId = (value) => {
  const fallback = "guest_01";
  const sanitized = String(value ?? "")
    .trim()
    .replace(/\s+/g, "_")
    .toLowerCase();
  return sanitized.length > 0 ? sanitized : fallback;
};

export const AppProvider = ({ children }) => {
  const [isReady, setIsReady] = useState(false);
  const [userId, setUserId] = useState("guest_01");
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);
  const [updatingIds, setUpdatingIds] = useState({});

  useEffect(() => {
    const loadStoredUser = async () => {
      try {
        const stored = await AsyncStorage.getItem(USER_STORAGE_KEY);
        setUserId(normalizeUserId(stored || "guest_01"));
      } finally {
        setIsReady(true);
      }
    };

    loadStoredUser();
  }, []);

  const refreshFavorites = useCallback(
    async ({ useCacheFirst = true } = {}) => {
      if (!isReady) {
        return;
      }

      const cacheKey = favoritesStorageKey(userId);
      setFavoritesLoading(true);

      try {
        if (useCacheFirst) {
          const cached = await AsyncStorage.getItem(cacheKey);
          if (cached) {
            setFavorites(JSON.parse(cached));
          }
        }
      } catch {
        // cache read is optional
      }

      try {
        const remote = await fetchFavorites({ userId });
        setFavorites(remote);
        await AsyncStorage.setItem(cacheKey, JSON.stringify(remote));
      } finally {
        setFavoritesLoading(false);
      }
    },
    [isReady, userId],
  );

  useEffect(() => {
    if (!isReady) {
      return;
    }

    AsyncStorage.setItem(USER_STORAGE_KEY, userId).catch(() => undefined);
    refreshFavorites({ useCacheFirst: true }).catch(() => {
      setFavoritesLoading(false);
    });
  }, [isReady, refreshFavorites, userId]);

  const updateUserId = useCallback((nextValue) => {
    setUserId(normalizeUserId(nextValue));
  }, []);

  const markUpdating = (handbagId, state) =>
    setUpdatingIds((prev) => ({ ...prev, [handbagId]: state }));

  const addToFavorites = useCallback(
    async (handbag) => {
      const handbagId = String(handbag.id);
      markUpdating(handbagId, true);
      try {
        await addFavorite({ userId, handbagId });
        await refreshFavorites({ useCacheFirst: false });
      } finally {
        markUpdating(handbagId, false);
      }
    },
    [refreshFavorites, userId],
  );

  const removeFromFavorites = useCallback(
    async (handbagId) => {
      const parsedId = String(handbagId);
      markUpdating(parsedId, true);
      try {
        await removeFavorite({ userId, handbagId: parsedId });
        await refreshFavorites({ useCacheFirst: false });
      } finally {
        markUpdating(parsedId, false);
      }
    },
    [refreshFavorites, userId],
  );

  const clearFavorites = useCallback(async () => {
    setFavoritesLoading(true);
    try {
      await removeAllFavorites({ userId });
      setFavorites([]);
      await AsyncStorage.setItem(favoritesStorageKey(userId), JSON.stringify([]));
    } finally {
      setFavoritesLoading(false);
    }
  }, [userId]);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((item) => String(item.id))),
    [favorites],
  );

  const contextValue = useMemo(
    () => ({
      isReady,
      userId,
      updateUserId,
      favorites,
      favoriteIds,
      favoritesLoading,
      updatingIds,
      refreshFavorites,
      addToFavorites,
      removeFromFavorites,
      clearFavorites,
    }),
    [
      addToFavorites,
      clearFavorites,
      favoriteIds,
      favorites,
      favoritesLoading,
      isReady,
      refreshFavorites,
      removeFromFavorites,
      updateUserId,
      updatingIds,
      userId,
    ],
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
