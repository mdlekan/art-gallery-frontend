import React from "react";
import type { Artwork } from "../types/Artwork";

interface ArtCardProps {
  artwork: Artwork;
}

const ArtCard: React.FC<ArtCardProps> = ({ artwork }) => {
  return (
    <div className="art-card">
      <div className="art-image-container">
        {/* If imageUrl is null, we show a placeholder */}
        <img
          src={
            artwork.imageUrl ||
            "https://via.placeholder.com/300x200?text=No+Image"
          }
          alt={artwork.title}
        />
      </div>
      <div className="art-details">
        <h3>{artwork.title}</h3>
        <p className="artist-name">By {artwork.artist}</p>
        <p className="description">{artwork.description}</p>
        <div className="price-tag">${artwork.price.toLocaleString()}</div>
      </div>
    </div>
  );
};

export default ArtCard;
