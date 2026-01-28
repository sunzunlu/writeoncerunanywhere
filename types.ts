
export interface Product {
  id: string;
  name: string;
  image: string;
  model: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  supplierName: string;
  status: string;
  items: Product[];
  shippingFee: number;
  totalPrice: number;
}
