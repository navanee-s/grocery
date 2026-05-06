import { useState, useEffect } from "react";
import { Search, X, Filter } from "lucide-react";
import { SortOption, ViewMode } from "../types";

interface SearchBarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearch: (query: string, category: string) => void;
  sort: SortOption;
  onSortChange: (s: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (v: ViewMode) => void;
  total: number;
}

export function SearchBar({
  categories,
  selectedCategory,
  onCategoryChange,
  onSearch,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
  total,
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      onSearch(query, selectedCategory);
    }, 300);
    return () => clearTimeout(t);
  }, [query, selectedCategory]);

  function clear() {
    setQuery("");
    onSearch("", selectedCategory);
  }

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Search input */}
        <div className="relative mb-4">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for phones, laptops, TVs, headphones..."
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-sm bg-gray-50 transition-all"
          />
          {query && (
            <button onClick={clear} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide mb-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                selectedCategory === cat
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort + View controls */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">
            <span className="font-semibold text-gray-700">{total}</span> products found
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter size={13} className="text-gray-400" />
              <select
                value={sort}
                onChange={e => onSortChange(e.target.value as SortOption)}
                className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 bg-white focus:outline-none focus:border-blue-400"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="savings">Best Savings</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            <div className="flex rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => onViewModeChange("grid")}
                className={`px-2.5 py-1.5 text-xs transition-colors ${viewMode === "grid" ? "bg-gray-900 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
              >
                Grid
              </button>
              <button
                onClick={() => onViewModeChange("list")}
                className={`px-2.5 py-1.5 text-xs transition-colors border-l border-gray-200 ${viewMode === "list" ? "bg-gray-900 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
              >
                List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
