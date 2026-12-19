// 1. Define what properties a Product item must have (TypeScript Interface)
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
}