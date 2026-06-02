export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  created_at: string;
  updated_at?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at?: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  product?: Product;
}

export interface Order {
  id: string;
  customer_id: string;
  total_amount: number;
  created_at: string;
  items: OrderItem[];
  customer?: Customer;
}
