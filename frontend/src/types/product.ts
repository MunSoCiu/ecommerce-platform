export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
}

export interface ProductReview {
  id: number;
  productId: number;
  rating: number;
  comment: string;
  reviewerName: string;
  date: string;
}

export interface ProductCategory {
  id: number;
  name: string;
  description: string;
  products: Product[];
}
