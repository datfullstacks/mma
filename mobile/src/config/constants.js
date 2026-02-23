import Constants from "expo-constants";
import { Platform } from "react-native";

const parseHostFromExpo = () => {
  const hostUri =
    Constants.expoConfig?.hostUri ??
    Constants.manifest2?.extra?.expoClient?.hostUri ??
    Constants.manifest?.debuggerHost;

  if (!hostUri) {
    return null;
  }

  return hostUri.split(":")[0] ?? null;
};

const inferDefaultHost = () => {
  const expoHost = parseHostFromExpo();
  if (expoHost) {
    return expoHost;
  }

  if (Platform.OS === "android") {
    return "10.0.2.2";
  }

  return "localhost";
};

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? `http://${inferDefaultHost()}:5000/api`;

export const USER_STORAGE_KEY = "mma_user_id";
export const favoritesStorageKey = (userId) =>
  `mma_favorites_cache_${userId || "guest"}`;
