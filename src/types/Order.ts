export interface OrderRequest {
  artworkId: number;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddressLine1: string;
  shippingAddressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: number;
  artworkId: number;
  artworkTitle: string;
  artworkImageUrl: string;
  customerName: string;
  customerEmail: string;
  price: number;
  status: "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentIntentId?: string;
  createdAt: string;
}
