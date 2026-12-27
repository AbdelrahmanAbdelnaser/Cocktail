export interface UserOrder {
  userId: number;
  products: {
    id: number;
    name: string;
    price: number;
    orderColor: string;
    orderSize: string;
    orderQuantity: number;
  }[];
  total: number;
  status: string;
  createdAt?: string;
}
