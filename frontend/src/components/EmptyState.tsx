import { SearchX } from "lucide-react";

interface EmptyStateProps {
  query: string;
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
        <SearchX size={28} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-1">No products found</h3>
      <p className="text-sm text-gray-400 max-w-xs">
        {query ? `No results for "${query}". Try a different search term.` : "No products in this category."}
      </p>
    </div>
  );
}
