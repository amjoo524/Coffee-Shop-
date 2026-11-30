export type OrderStatus =
  | 'Received'
  | 'Preparing'
  | 'Ready'
  | 'Arrived'
  | 'Cancelled';

export interface MockOrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface MockOrder {
  id: string;
  customerName: string;
  phone: string;
  pickupTime: string;
  paymentMethod: 'COD' | 'COUNTER';
  zoneName: string;
  heldSeats: number;
  status: OrderStatus;
  createdMinutesAgo: number;
  items: MockOrderItem[];
  total: number;
}