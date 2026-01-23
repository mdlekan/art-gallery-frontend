import { useState } from "react";
import type { FormEvent } from "react";
import type { Artwork } from "../types/Artwork";
import type { OrderRequest } from "../types/Order";
import { createOrder } from "../api/OrderService";
import "./PurchaseModal.css";

interface PurchaseModalProps {
  artwork: Artwork;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PurchaseModal({
  artwork,
  onClose,
  onSuccess,
}: PurchaseModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    shippingAddressLine1: "",
    shippingAddressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const orderRequest: OrderRequest = {
      artworkId: artwork.id,
      ...formData,
    };

    try {
      await createOrder(orderRequest);
      alert(
        `Purchase successful! Confirmation sent to ${formData.customerEmail}`,
      );
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Purchase failed:", error);
      alert("Purchase failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <h2>Purchase Artwork</h2>

        <div className="artwork-summary">
          <img src={artwork.imageUrl} alt={artwork.title} />
          <div>
            <h3>{artwork.title}</h3>
            <p>by {artwork.artist}</p>
            <p className="price">${artwork.price.toLocaleString()}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <h3>Contact Information</h3>
          <input
            type="text"
            name="customerName"
            placeholder="Full Name"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="customerEmail"
            placeholder="Email"
            value={formData.customerEmail}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="customerPhone"
            placeholder="Phone (optional)"
            value={formData.customerPhone}
            onChange={handleChange}
          />

          <h3>Shipping Address</h3>
          <input
            type="text"
            name="shippingAddressLine1"
            placeholder="Address Line 1"
            value={formData.shippingAddressLine1}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="shippingAddressLine2"
            placeholder="Address Line 2 (optional)"
            value={formData.shippingAddressLine2}
            onChange={handleChange}
          />
          <div className="form-row">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <input
              type="text"
              name="postalCode"
              placeholder="ZIP Code"
              value={formData.postalCode}
              onChange={handleChange}
              required
            />
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
            >
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="Mexico">Mexico</option>
            </select>
          </div>

          <div className="payment-note">
            <p>
              💳 <strong>Note:</strong> Payment integration coming soon. For
              now, orders are placed without payment.
            </p>
          </div>

          <button type="submit" disabled={isLoading} className="submit-btn">
            {isLoading ? "Processing..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}
