export type OrderStatus = "pending" | "in_progress" | "completed" | "cancelled";

export interface CreateOrderInput {
  address: string;
  phone: string;
  visitSlot: string;
  notes: string;
  itemId?: string;
}

export interface OrderFormValues extends CreateOrderInput {
  id: string;
  created_at: string;
  status: OrderStatus;
  service_id: string;
  workerName: string;
  worker_id: string;
  price: string;
  category: string;
}
export interface ClientOrderCardProps {
  id: string;
  number: number;
  creatTime: string;
  status?: string;
  category?: string;
  notes?: string;
  address?: string;
  visitSlot?: string;
  price?: string | number;
  technician?: string | null;
}
