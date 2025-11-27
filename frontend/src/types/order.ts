export interface Order {
  id: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  userId: number;
}
export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
}
export interface CreateOrderPayload {
  userId: number;
  items: {
    productId: number;
    quantity: number;
  }[];
  totalAmount: number;
}
export interface UpdateOrderStatusPayload {
  orderId: number;
  status: string;
}
export interface OrderStatusUpdate {
  orderId: number;
  status: string;
  updatedAt: string;
}
export interface OrderWithItems extends Order {
  items: OrderItem[];
}
export interface PaginatedOrders {
  orders: OrderWithItems[];
  total: number;
  page: number;
  pageSize: number;
}
export interface OrderFilter {
  status?: string;
  userId?: number;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}
export interface OrderSummary {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  ordersByStatus: {
    [status: string]: number;
  };
  topSellingProducts: {
    productId: number;
    quantitySold: number;
  }[];
}
