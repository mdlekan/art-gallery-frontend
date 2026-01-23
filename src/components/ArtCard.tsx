import { useState } from "react";
import type { Artwork } from "../types/Artwork";
import PurchaseModal from "./PurchaseModal";

interface ArtCardProps {
  artwork: Artwork;
  onDelete: (id: number) => void;
  canDelete?: boolean;
  onPurchaseSuccess?: () => void; // Add this
}

const ArtCard = ({
  artwork,
  onDelete,
  canDelete = false,
  onPurchaseSuccess,
}: ArtCardProps) => {
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${artwork.title}"?`)) {
      onDelete(artwork.id);
    }
  };

  return (
    <>
      <div className="art-card">
        <div className="art-image-container">
          <img
            src={
              artwork.imageUrl ||
              "https://via.placeholder.com/300x200?text=No+Image"
            }
            alt={artwork.title}
          />

          {canDelete && (
            <button
              className="delete-btn"
              onClick={handleDelete}
              title="Delete"
            >
              ×
            </button>
          )}
        </div>
        <div className="art-details">
          <h3>{artwork.title}</h3>
          <p className="artist-name">By {artwork.artist}</p>
          <p className="description">{artwork.description}</p>
          <div className="price-tag">${artwork.price.toLocaleString()}</div>

          {/* Add Purchase Button */}
          {!artwork.sold && !canDelete && (
            <button
              className="purchase-btn"
              onClick={() => setShowPurchaseModal(true)}
            >
              Purchase
            </button>
          )}

          {artwork.sold && <div className="sold-badge">SOLD</div>}
        </div>
      </div>

      {showPurchaseModal && (
        <PurchaseModal
          artwork={artwork}
          onClose={() => setShowPurchaseModal(false)}
          onSuccess={() => {
            setShowPurchaseModal(false);
            if (onPurchaseSuccess) onPurchaseSuccess();
          }}
        />
      )}
    </>
  );
};

export default ArtCard;
