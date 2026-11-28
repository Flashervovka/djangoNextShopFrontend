export interface IProduct {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: string;
  stock: number;
  is_active: boolean;
  category: number;
  category_name: string;
  category_slug: string;
  image: string | null;
  created_at: string;
}
