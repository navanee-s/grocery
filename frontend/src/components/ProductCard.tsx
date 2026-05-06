import { useState } from "react";
import { Tag, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";
import { Product } from "../types";
import { PriceCard } from "./PriceCard";

interface ProductCardProps {
  product: Product;
  viewMode: "grid" | "list";
}

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function PriceDiffBadge({ amazon, flipkart }: { amazon: number; flipkart: number }) {
  const diff = Math.abs(amazon - flipkart);
  const cheaper = amazon < flipkart ? "Amazon" : "Flipkart";
  const pct = Math.round((diff / Math.max(amazon, flipkart)) * 100);

  if (diff === 0) return <span className="text-xs text-gray-400 font-medium">Same price on both</span>;

  return (
    <div className="flex items-center gap-1.5">
      <TrendingDown size={13} className="text-green-500" />
      <span className="text-xs font-semibold">
        <span className={cheaper === "Amazon" ? "text-amazon-dark" : "text-flipkart"}>{cheaper}</span>
        <span className="text-gray-600"> is </span>
        <span className="text-green-600">{formatPrice(diff)} ({pct}%) cheaper</span>
      </span>
    </div>
  );
}

export function ProductCard({ product, viewMode }: ProductCardProps) {
  const [expanded, setExpanded] = useState(false);
  const amazonIsBest = product.amazon.price <= product.flipkart.price;
  const bestPrice = Math.min(product.amazon.price, product.flipkart.price);
  const maxSavings = Math.max(
    product.amazon.originalPrice - product.amazon.price,
    product.flipkart.originalPrice - product.flipkart.price
  );

  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all overflow-hidden">
        <div className="flex gap-4 p-4">
          {/* Image */}
          <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-1"
              onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/96x96/f3f4f6/9ca3af?text=${encodeURIComponent(product.category)}`; }}
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-full">{product.category}</span>
                <h3 className="font-semibold text-gray-800 text-sm mt-1 line-clamp-2">{product.name}</h3>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <PriceDiffBadge amazon={product.amazon.price} flipkart={product.flipkart.price} />
            </div>
            {maxSavings > 0 && (
              <div className="flex items-center gap-1 mt-1">
                <Tag size={11} className="text-green-500" />
                <span className="text-xs text-green-600">Save up to {formatPrice(maxSavings)}</span>
              </div>
            )}
          </div>

          {/* Prices summary */}
          <div className="hidden sm:flex flex-col items-end justify-center gap-1 shrink-0">
            <div className="flex items-center gap-2">
              <div className={`text-right text-xs rounded-xl px-3 py-2 ${amazonIsBest ? "bg-amazon-light border border-amazon" : "bg-gray-50 border border-gray-200"}`}>
                <div className="text-gray-500 text-[10px]">Amazon</div>
                <div className={`font-bold ${amazonIsBest ? "text-amazon-dark" : "text-gray-700"}`}>{formatPrice(product.amazon.price)}</div>
              </div>
              <div className={`text-right text-xs rounded-xl px-3 py-2 ${!amazonIsBest ? "bg-flipkart-light border border-flipkart" : "bg-gray-50 border border-gray-200"}`}>
                <div className="text-gray-500 text-[10px]">Flipkart</div>
                <div className={`font-bold ${!amazonIsBest ? "text-flipkart" : "text-gray-700"}`}>{formatPrice(product.flipkart.price)}</div>
              </div>
            </div>
            <button
              onClick={() => setExpanded(v => !v)}
              className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 font-medium mt-1"
            >
              {expanded ? "Less" : "Compare"}
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>
        </div>

        {/* Expanded comparison */}
        {expanded && (
          <div className="border-t border-gray-100 bg-gray-50 p-4">
            <div className="grid grid-cols-2 gap-3">
              <PriceCard store="amazon" listing={product.amazon} isBestPrice={amazonIsBest} />
              <PriceCard store="flipkart" listing={product.flipkart} isBestPrice={!amazonIsBest} />
            </div>
          </div>
        )}
      </div>
    );
  }

  // Grid view
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative h-44 bg-gray-50 border-b border-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4"
          onError={e => { (e.target as HTMLImageElement).src = `https://placehold.co/400x176/f3f4f6/9ca3af?text=${encodeURIComponent(product.category)}`; }}
        />
        <div className="absolute top-2 left-2">
          <span className="text-xs text-blue-600 font-medium bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">{product.category}</span>
        </div>
        {maxSavings > 0 && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Tag size={9} />
            Save {formatPrice(maxSavings)}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-3 line-clamp-2">{product.name}</h3>

        {/* Best price highlight */}
        <div className="mb-3 p-2.5 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200">
          <div className="text-xs text-gray-400 mb-0.5">Best Price Available</div>
          <div className="text-xl font-bold text-gray-900">{formatPrice(bestPrice)}</div>
          <PriceDiffBadge amazon={product.amazon.price} flipkart={product.flipkart.price} />
        </div>

        {/* Quick price compare */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className={`rounded-xl p-2 text-center border ${amazonIsBest ? "bg-amazon-light border-amazon" : "bg-gray-50 border-gray-200"}`}>
            <div className={`text-[10px] font-medium mb-0.5 ${amazonIsBest ? "text-amazon-dark" : "text-gray-400"}`}>
              Amazon {amazonIsBest ? "✓" : ""}
            </div>
            <div className={`text-sm font-bold ${amazonIsBest ? "text-amazon-dark" : "text-gray-600"}`}>
              {formatPrice(product.amazon.price)}
            </div>
          </div>
          <div className={`rounded-xl p-2 text-center border ${!amazonIsBest ? "bg-flipkart-light border-flipkart" : "bg-gray-50 border-gray-200"}`}>
            <div className={`text-[10px] font-medium mb-0.5 ${!amazonIsBest ? "text-flipkart" : "text-gray-400"}`}>
              Flipkart {!amazonIsBest ? "✓" : ""}
            </div>
            <div className={`text-sm font-bold ${!amazonIsBest ? "text-flipkart" : "text-gray-600"}`}>
              {formatPrice(product.flipkart.price)}
            </div>
          </div>
        </div>

        {/* Toggle detailed compare */}
        <button
          onClick={() => setExpanded(v => !v)}
          className="mt-auto flex items-center justify-center gap-1.5 w-full py-2 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
          {expanded ? "Hide Details" : "View Full Comparison"}
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50 p-4">
          <div className="grid grid-cols-1 gap-3">
            <PriceCard store="amazon" listing={product.amazon} isBestPrice={amazonIsBest} />
            <PriceCard store="flipkart" listing={product.flipkart} isBestPrice={!amazonIsBest} />
          </div>
        </div>
      )}
    </div>
  );
}
