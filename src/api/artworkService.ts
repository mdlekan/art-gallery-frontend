import axios from "axios";
import type { Artwork } from "../types/Artwork";

const API_URL = "http://localhost:8080/api/artworks";

export const fetchArtworks = async (): Promise<Artwork[]> => {
  const response = await axios.get<Artwork[]>(API_URL);
  return response.data;
};
