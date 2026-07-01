export type MenuItem = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  isFeatured: boolean;
};

export type ReservationDraft = {
  customerName: string;
  email: string;
  phone: string;
  reservationDate: Date;
  reservationTime: string;
  partySize: number;
  specialRequests?: string;
  status: string;
};
