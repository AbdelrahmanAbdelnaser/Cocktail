export interface OrderProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;

  categoryId: number;

  images: string[];
  thumbnail: string;

  stock: number;
  isAvailable: boolean;
  isFeatured: boolean;

  rating?: number;
  reviewsCount?: number;

  sizes?: string[];
  colors?: string[];
  materials?: string[];

  createdAt: string;
  orderColor: string;
  orderSize: string;
  orderQuantity: number;
}
