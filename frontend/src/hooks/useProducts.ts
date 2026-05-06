import { useState, useEffect, useCallback } from "react";
import { Product, SortOption } from "../types";

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  search: (query: string, category: string) => void;
}

function sortProducts(products: Product[], sort: SortOption): Product[] {
  return [...products].sort((a, b) => {
    const aMin = Math.min(a.amazon.price, a.flipkart.price);
    const bMin = Math.min(b.amazon.price, b.flipkart.price);
    const aSavings = Math.max(a.amazon.originalPrice - a.amazon.price, a.flipkart.originalPrice - a.flipkart.price);
    const bSavings = Math.max(b.amazon.originalPrice - b.amazon.price, b.flipkart.originalPrice - b.flipkart.price);
    const aRating = Math.max(a.amazon.rating, a.flipkart.rating);
    const bRating = Math.max(b.amazon.rating, b.flipkart.rating);

    switch (sort) {
      case "price-low": return aMin - bMin;
      case "price-high": return bMin - aMin;
      case "savings": return bSavings - aSavings;
      case "rating": return bRating - aRating;
      default: return 0;
    }
  });
}

export function useProducts(sort: SortOption): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const search = useCallback(async (query: string, category: string) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (category && category !== "All") params.set("category", category);

      const res = await fetch(`/api/products?${params}`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(sortProducts(data.products, sort));
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [sort]);

  useEffect(() => {
    search("", "All");
  }, []);

  useEffect(() => {
    setProducts(prev => sortProducts(prev, sort));
  }, [sort]);

  return { products, loading, error, total, search };
}
