export interface StoreListing {
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  delivery: string;
  seller: string;
  inStock: boolean;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  amazon: StoreListing;
  flipkart: StoreListing;
}

export type SortOption = "relevance" | "price-low" | "price-high" | "savings" | "rating";
export type ViewMode = "grid" | "list";
