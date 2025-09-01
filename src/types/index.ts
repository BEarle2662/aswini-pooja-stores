export interface PoojaItem {
  id: string;
  name: string;
  quantity: string;
  price: number;
  image: string;
}

export interface CartItem extends PoojaItem {
  cartQuantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
  deliveryDate: string;
}

export interface Order {
  customer: Customer;
  items: CartItem[];
  total: number;
  timestamp: string;
}