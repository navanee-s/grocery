import { ShoppingCart, TrendingDown, Zap } from "lucide-react";

export function Header() {
  return (
    <header className="bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amazon to-flipkart flex items-center justify-center shadow-lg">
                <TrendingDown size={20} className="text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border border-gray-900 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Price<span className="text-amazon">Wise</span>
              </h1>
              <p className="text-xs text-gray-400 leading-none">Smart Price Comparison</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-amazon" />
              <span>Amazon</span>
            </div>
            <span className="text-gray-600">vs</span>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-flipkart" />
              <span>Flipkart</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1.5">
            <Zap size={14} className="text-green-400" />
            <span className="text-green-300 text-xs font-medium">Live Prices</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amazon/20 via-purple-900/20 to-flipkart/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 text-xs text-gray-400">
          <ShoppingCart size={12} />
          <span>Compare prices across Amazon &amp; Flipkart · Find the best deal · Save more on every purchase</span>
        </div>
      </div>
    </header>
  );
}
