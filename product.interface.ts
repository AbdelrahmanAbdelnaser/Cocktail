export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;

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
}
