import React from 'react';
import { Heart, Eye, MapPin, Star, Award, Sparkles, Compass } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onLocateSpirit?: (spiritName: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onLocateSpirit,
  isWishlisted,
  onToggleWishlist,
}) => {
  return (
    <div className="group relative bg-[#ffffff] border border-[#a27c2c]/20 hover:border-[#a27c2c]/60 rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:shadow-xl hover:shadow-[#a27c2c]/12 flex flex-col justify-between overflow-hidden shadow-xs">
      
      {/* Top Bar: Badge & Cellar Notebook Save */}
      <div className="flex items-center justify-between z-10">
        {product.badge ? (
          <span className="px-2.5 py-0.5 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#846117] text-[10px] font-bold tracking-wider uppercase">
            {product.badge}
          </span>
        ) : (
          <span className="px-2.5 py-0.5 rounded-full bg-[#faf7f0] text-[#78716c] text-[10px] uppercase font-semibold border border-[#a27c2c]/15">
            {product.category}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-amber-50 text-[#a27c2c] border border-[#a27c2c]/40'
              : 'bg-[#faf7f0] text-[#78716c] hover:text-[#a27c2c] hover:bg-[#f4efe4] border border-[#a27c2c]/15'
          }`}
          title={isWishlisted ? 'Saved in Cellar Notebook' : 'Save to Cellar Notebook'}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current text-[#a27c2c]' : ''}`} />
        </button>
      </div>

      {/* Bottle Image with Ambient Glow and Quick Hover Actions */}
      <div
        onClick={() => onQuickView(product)}
        className="relative my-3 h-52 sm:h-56 flex items-center justify-center cursor-pointer overflow-hidden rounded-xl bg-gradient-to-b from-amber-50/50 to-transparent p-2"
      >
        <div className="absolute inset-0 bg-radial from-[#a27c2c]/10 via-transparent to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-500" />
        
        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 max-h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.12)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20 rounded-xl">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-[#ffffff] border border-[#a27c2c]/50 text-xs text-[#1c1917] hover:text-[#a27c2c] flex items-center gap-1.5 shadow-lg cursor-pointer transform translate-y-2 group-hover:translate-y-0 transition-transform font-bold"
          >
            <Eye className="w-3.5 h-3.5 text-[#a27c2c]" />
            <span>Sensory Profile</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="space-y-2 text-left pt-1">
        <div className="flex items-center justify-between text-[11px] text-[#78716c]">
          <span className="font-mono text-[#a27c2c] font-semibold">{product.abv}% ABV • {product.volume}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-[#a27c2c] fill-current" />
            <span className="text-[#1c1917] font-bold">{product.rating}</span>
            <span className="text-[#a8a29e]">({product.reviewCount})</span>
          </div>
        </div>

        <h3
          onClick={() => onQuickView(product)}
          className="font-serif-luxury text-base font-bold text-[#1c1917] group-hover:text-[#a27c2c] transition-colors cursor-pointer line-clamp-1"
        >
          {product.name}
        </h3>

        <p className="text-xs text-[#57534e] line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>

        {/* Provenance Micro Cask Note */}
        <div className="text-[11px] text-[#78716c] truncate pt-0.5">
          <span className="font-semibold text-[#1c1917]">Cask: </span>
          <span>{product.caskType}</span>
        </div>

        {/* Tasting Notes Chips */}
        <div className="flex flex-wrap gap-1 pt-1">
          {product.tastingNotes.slice(0, 3).map((note, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-[#f4efe4] border border-[#a27c2c]/15 text-[10px] text-[#785818] font-medium"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Showcase Action Bar (Sensory Details & Where to Buy) */}
        <div className="pt-3 border-t border-[#a27c2c]/15 flex items-center gap-2 mt-2">
          <button
            onClick={() => onQuickView(product)}
            className="flex-1 py-2 px-3 rounded-lg bg-[#a27c2c] hover:bg-[#b88c34] text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Eye className="w-3.5 h-3.5 text-white" />
            <span>Discover</span>
          </button>

          {onLocateSpirit && (
            <button
              onClick={() => onLocateSpirit(product.name)}
              className="py-2 px-3 rounded-lg bg-[#faf8f5] hover:bg-[#f4efe4] border border-[#a27c2c]/30 text-[#1c1917] hover:text-[#a27c2c] text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-1"
              title="Where to buy this spirit"
            >
              <MapPin className="w-3.5 h-3.5 text-[#a27c2c]" />
              <span>Stockists</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
