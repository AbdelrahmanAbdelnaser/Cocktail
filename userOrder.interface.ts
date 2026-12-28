import { OrderProduct } from './orderProduct.interface';

export interface UserOrder {
  userId: string;
  products: OrderProduct[];
  total: number;
  status: string;

  customer: {
    fullName: string;
    email: string;
    phone: string;
    governorate: string;
    city: string;
    street: string;
    apartment: string;
    payment: string;
  };
}
