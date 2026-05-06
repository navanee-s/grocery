import { TrendingDown, Award, ShoppingBag } from "lucide-react";
import { Product } from "../types";

interface StatsBarProps {
  products: Product[];
}

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export function StatsBar({ products }: StatsBarProps) {
  if (products.length === 0) return null;

  const amazonWins = products.filter(p => p.amazon.price < p.flipkart.price).length;
  const flipkartWins = products.filter(p => p.flipkart.price < p.amazon.price).length;

  const maxSaving = products.reduce((best, p) => {
    const amazonSave = p.amazon.originalPrice - p.amazon.price;
    const flipkartSave = p.flipkart.originalPrice - p.flipkart.price;
    const save = Math.max(amazonSave, flipkartSave);
    return save > best.amount ? { amount: save, name: p.name.slice(0, 30) + (p.name.length > 30 ? "..." : "") } : best;
  }, { amount: 0, name: "" });

  const totalSavings = products.reduce((sum, p) => {
    return sum + Math.max(
      p.amazon.originalPrice - p.amazon.price,
      p.flipkart.originalPrice - p.flipkart.price
    );
  }, 0);

  return (
    <div className="bg-gradient-to-r from-gray-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 mb-0.5">
              <div className="w-4 h-4 rounded bg-amazon flex items-center justify-center text-white text-[9px] font-bold">A</div>
              <span className="text-xs text-gray-400">Amazon cheaper</span>
            </div>
            <span className="text-lg font-bold text-amazon">{amazonWins}</span>
            <span className="text-[10px] text-gray-500">products</span>
          </div>

          <div className="flex flex-col items-center border-x border-gray-700">
            <div className="flex items-center gap-1 mb-0.5">
              <TrendingDown size={12} className="text-green-400" />
              <span className="text-xs text-gray-400">Max savings</span>
            </div>
            <span className="text-lg font-bold text-green-400">{formatPrice(maxSaving.amount)}</span>
            <span className="text-[10px] text-gray-500 truncate max-w-[120px]">{maxSaving.name}</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 mb-0.5">
              <div className="w-4 h-4 rounded bg-flipkart flex items-center justify-center text-white text-[9px] font-bold">F</div>
              <span className="text-xs text-gray-400">Flipkart cheaper</span>
            </div>
            <span className="text-lg font-bold text-flipkart">{flipkartWins}</span>
            <span className="text-[10px] text-gray-500">products</span>
          </div>
        </div>
      </div>
    </div>
  );
}
