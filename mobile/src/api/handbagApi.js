import { apiClient } from "./client";

const withUserHeader = (userId) => ({
  headers: {
    "x-user-id": userId,
  },
});

export const fetchBrands = async () => {
  const response = await apiClient.get("/handbags/brands");
  return response.data;
};

export const fetchHandbags = async ({ brand, search }) => {
  const response = await apiClient.get("/handbags", {
    params: {
      brand: brand && brand !== "All" ? brand : undefined,
      search: search || undefined,
    },
  });
  return response.data;
};

export const fetchHandbagById = async (id) => {
  const response = await apiClient.get(`/handbags/${id}`);
  return response.data;
};

export const fetchFavorites = async ({ userId, search }) => {
  const response = await apiClient.get("/favorites", {
    ...withUserHeader(userId),
    params: { search: search || undefined },
  });
  return response.data;
};

export const addFavorite = async ({ userId, handbagId }) => {
  const response = await apiClient.post(
    "/favorites",
    { handbagId },
    withUserHeader(userId),
  );
  return response.data;
};

export const removeFavorite = async ({ userId, handbagId }) => {
  const response = await apiClient.delete(
    `/favorites/${encodeURIComponent(handbagId)}`,
    withUserHeader(userId),
  );
  return response.data;
};

export const removeAllFavorites = async ({ userId }) => {
  const response = await apiClient.delete("/favorites", withUserHeader(userId));
  return response.data;
};
