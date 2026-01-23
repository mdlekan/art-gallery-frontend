import axios from "axios";
import type { Artwork } from "../types/Artwork";

const API_URL = "http://localhost:8080/api/artworks";

// Helper to get auth header
const getAuthHeader = () => {
  const token = localStorage.getItem("authToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const fetchArtworks = async (): Promise<Artwork[]> => {
  const response = await axios.get<Artwork[]>(API_URL);
  return response.data;
};

export const deleteArtwork = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeader(),
  });
};

export const uploadArtwork = async (formData: FormData): Promise<Artwork> => {
  const response = await axios.post<Artwork>(`${API_URL}/upload`, formData, {
    headers: {
      ...getAuthHeader(),
      // Don't set Content-Type - axios will set it with boundary for FormData
    },
  });
  return response.data;
};
