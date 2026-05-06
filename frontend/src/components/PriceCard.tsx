import { Star, Truck, Package, ExternalLink, ShieldCheck } from "lucide-react";
import { StoreListing } from "../types";

interface PriceCardProps {
  store: "amazon" | "flipkart";
  listing: StoreListing;
  isBestPrice: boolean;
}

const STORE_CONFIG = {
  amazon: {
    name: "Amazon",
    logo: "A",
    bgColor: "bg-amazon-light",
    borderColor: "border-amazon",
    badgeBg: "bg-amazon",
    badgeText: "text-white",
    logoColor: "text-amazon-dark",
    logoBg: "bg-amazon",
    btnBg: "bg-amazon hover:bg-amazon-dark",
    btnText: "text-white",
  },
  flipkart: {
    name: "Flipkart",
    logo: "F",
    bgColor: "bg-flipkart-light",
    borderColor: "border-flipkart",
    badgeBg: "bg-flipkart",
    badgeText: "text-white",
    logoColor: "text-flipkart-dark",
    logoBg: "bg-flipkart",
    btnBg: "bg-flipkart hover:bg-flipkart-dark",
    btnText: "text-white",
  },
};

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={11}
          className={i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

export function PriceCard({ store, listing, isBestPrice }: PriceCardProps) {
  const cfg = STORE_CONFIG[store];
  const discount = Math.round(((listing.originalPrice - listing.price) / listing.originalPrice) * 100);

  return (
    <div
      className={`relative rounded-2xl border-2 p-4 transition-all ${
        isBestPrice
          ? `${cfg.borderColor} ${cfg.bgColor} shadow-lg`
          : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
      }`}
    >
      {isBestPrice && (
        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 ${cfg.badgeBg} ${cfg.badgeText} text-xs font-bold px-3 py-0.5 rounded-full shadow-md flex items-center gap-1`}>
          <span>Best Price</span>
        </div>
      )}

      {/* Store header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg ${cfg.logoBg} flex items-center justify-center text-white font-bold text-sm shadow`}>
            {cfg.logo}
          </div>
          <span className="font-semibold text-gray-800 text-sm">{cfg.name}</span>
        </div>
        {!listing.inStock && (
          <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">Out of Stock</span>
        )}
      </div>

      {/* Price */}
      <div className="mb-2">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-gray-900">{formatPrice(listing.price)}</span>
          {discount > 0 && (
            <span className="text-xs font-semibold text-green-600 bg-green-100 px-1.5 py-0.5 rounded">-{discount}%</span>
          )}
        </div>
        <span className="text-xs text-gray-400 line-through">{formatPrice(listing.originalPrice)}</span>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1.5 mb-3">
        <Stars rating={listing.rating} />
        <span className="text-xs text-gray-500">{listing.rating} ({listing.reviews.toLocaleString("en-IN")} reviews)</span>
      </div>

      {/* Details */}
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Truck size={12} className="text-gray-400 shrink-0" />
          <span>{listing.delivery}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Package size={12} className="text-gray-400 shrink-0" />
          <span>Sold by <span className="font-medium text-gray-700">{listing.seller}</span></span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <ShieldCheck size={12} className="text-gray-400 shrink-0" />
          <span>Secure checkout</span>
        </div>
      </div>

      {/* CTA */}
      <a
        href={listing.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${cfg.btnBg} ${cfg.btnText} ${!listing.inStock ? "opacity-50 pointer-events-none" : ""}`}
      >
        {listing.inStock ? `Buy on ${cfg.name}` : "Out of Stock"}
        {listing.inStock && <ExternalLink size={13} />}
      </a>
    </div>
  );
}
