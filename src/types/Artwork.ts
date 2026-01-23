export interface Artwork {
  id: number;
  title: string;
  artist: string;
  description: string;
  price: number;
  imageUrl?: string;
  createdAt?: string;
  sold?: boolean; // Add this
}
