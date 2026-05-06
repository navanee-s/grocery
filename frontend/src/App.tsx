import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { SearchBar } from "./components/SearchBar";
import { ProductCard } from "./components/ProductCard";
import { StatsBar } from "./components/StatsBar";
import { EmptyState } from "./components/EmptyState";
import { useProducts } from "./hooks/useProducts";
import { SortOption, ViewMode } from "./types";

export default function App() {
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState<SortOption>("relevance");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [currentQuery, setCurrentQuery] = useState("");
  const { products, loading, error, total, search } = useProducts(sort);

  useEffect(() => {
    fetch("/api/categories")
      .then(r => r.json())
      .then(d => setCategories(d.categories))
      .catch(() => {});
  }, []);

  function handleSearch(query: string, category: string) {
    setCurrentQuery(query);
    search(query, category);
  }

  function handleCategoryChange(cat: string) {
    setSelectedCategory(cat);
    search(currentQuery, cat);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <StatsBar products={products} />
      <SearchBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
        sort={sort}
        onSortChange={setSort}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        total={total}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-3" />
            <p className="text-sm text-gray-400">Fetching best prices...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm text-center">
            {error}. Make sure the backend server is running on port 3001.
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <EmptyState query={currentQuery} />
        )}

        {!loading && !error && products.length > 0 && (
          <div className={viewMode === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            : "flex flex-col gap-3"
          }>
            {products.map(product => (
              <ProductCard key={product.id} product={product} viewMode={viewMode} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 bg-white mt-10">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
          <p className="mb-1">PriceWise — Amazon vs Flipkart Price Comparator</p>
          <p>Prices shown are for demonstration purposes. Always verify the latest price on the retailer's website before purchasing.</p>
        </div>
      </footer>
    </div>
  );
}
