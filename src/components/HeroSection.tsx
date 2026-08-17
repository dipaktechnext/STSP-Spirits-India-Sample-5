import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Flame, Wine, Compass } from 'lucide-react';
import { Product } from '../types';

interface HeroSectionProps {
  featuredProducts: Product[];
  onExploreClick: () => void;
  onStoryClick: () => void;
  onProductClick: (product: Product) => void;
  onLocateSpirit?: (spiritName: string) => void;
  userState: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProducts,
  onExploreClick,
  onStoryClick,
  onProductClick,
  onLocateSpirit,
  userState,
}) => {
  // Let user switch between top 3 showcased hero bottles
  const showcaseList = featuredProducts.slice(0, 3);
  const [activeBottleIndex, setActiveBottleIndex] = useState(0);
  const currentBottle = showcaseList[activeBottleIndex] || featuredProducts[0];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#faf8f5]">
      {/* Background Ambient Glow & Atmospheric Rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#a27c2c]/10 via-[#c49a45]/8 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 -left-20 w-96 h-96 bg-[#a27c2c]/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-[#e07a5f]/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle background geometric mandala / alchemy circle lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#a27c2c_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.07] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Story & Call to Action (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffffff] border border-[#a27c2c]/30 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#a27c2c] animate-ping" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a27c2c]">
                Master Distillers of India • Est. 2012
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif-luxury font-bold text-[#1c1917] tracking-tight leading-[1.1]">
                Raise the <br />
                <span className="gold-gradient-text">Spirit of India</span>
              </h1>
              <p className="font-cormorant text-xl sm:text-2xl text-[#846117] italic font-semibold tracking-wide">
                Where ancient Himalayan alchemical water meets slow copper pot distillation and tropical oak maturation.
              </p>
            </div>

            <p className="text-[#57534e] text-sm sm:text-base leading-relaxed max-w-xl">
              STSP Spirits crafts India's most celebrated single malts, botanical gins, and Solera aged rums. Every bottle is a sensory homage to Indian biodiversity, heritage spice routes, and peerless craftsmanship.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="px-7 py-3.5 rounded-xl bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-xl hover:shadow-[#a27c2c]/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-2 group shadow-sm"
              >
                <span>Explore Spirits</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onStoryClick}
                className="px-6 py-3.5 rounded-xl bg-[#ffffff] border border-[#a27c2c]/30 text-[#1c1917] hover:text-[#a27c2c] font-semibold text-xs uppercase tracking-[0.2em] hover:border-[#a27c2c] hover:bg-[#faf7f0] transition-all cursor-pointer flex items-center gap-2 shadow-xs"
              >
                <Compass className="w-4 h-4 text-[#a27c2c]" />
                <span>Our Distillation Story</span>
              </button>
            </div>

            {/* Trust and Provenance Bar */}
            <div className="pt-6 border-t border-[#a27c2c]/15 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#78716c]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#ffffff] border border-[#a27c2c]/25 flex items-center justify-center shrink-0 shadow-xs">
                  <Award className="w-4 h-4 text-[#a27c2c]" />
                </div>
                <div>
                  <div className="text-[#1c1917] font-semibold text-xs">Global Double Gold</div>
                  <div className="text-[10px] text-[#a8a29e]">San Francisco & IWSC</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#ffffff] border border-[#a27c2c]/25 flex items-center justify-center shrink-0 shadow-xs">
                  <Flame className="w-4 h-4 text-[#a27c2c]" />
                </div>
                <div>
                  <div className="text-[#1c1917] font-semibold text-xs">Copper Pot Stills</div>
                  <div className="text-[10px] text-[#a8a29e]">Small Batch Artisanal</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-[#ffffff] border border-[#a27c2c]/25 flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-[#a27c2c]" />
                </div>
                <div>
                  <div className="text-[#1c1917] font-semibold text-xs">100% State Compliant</div>
                  <div className="text-[10px] text-[#a8a29e]">Delivering in {userState}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Bottle Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Bottle Card Display */}
            <div className="relative w-full max-w-md bg-gradient-to-b from-[#ffffff] via-[#fdfbf7] to-[#f7f3ea] border border-[#a27c2c]/30 rounded-3xl p-6 shadow-xl group overflow-hidden">
              {/* Corner Ambient Shine */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#a27c2c]/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#846117] text-xs font-bold uppercase tracking-wider">
                  {currentBottle.badge || 'Distiller’s Choice'}
                </span>
                <span className="text-xs text-[#78716c] font-mono font-medium">
                  {currentBottle.batchNumber}
                </span>
              </div>

              {/* Bottle Image with Ambient Glow */}
              <div
                onClick={() => onProductClick(currentBottle)}
                className="relative h-72 sm:h-80 flex items-center justify-center cursor-pointer my-2 bg-radial from-amber-100/50 via-transparent to-transparent rounded-2xl p-4"
              >
                <img
                  src={currentBottle.image}
                  alt={currentBottle.name}
                  className="relative z-10 max-h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.15)] group-hover:scale-105 transition-transform duration-500 rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottle Info */}
              <div className="text-center space-y-2 mt-3">
                <div className="text-xs text-[#a27c2c] tracking-widest uppercase font-bold">
                  {currentBottle.category} • {currentBottle.abv}% ABV • {currentBottle.volume}
                </div>
                <h3
                  onClick={() => onProductClick(currentBottle)}
                  className="text-xl font-serif-luxury font-bold text-[#1c1917] hover:text-[#a27c2c] transition-colors cursor-pointer"
                >
                  {currentBottle.name}
                </h3>
                <p className="text-xs text-[#57534e] line-clamp-2 px-2">
                  {currentBottle.tagline}
                </p>

                {/* Tasting notes tags */}
                <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                  {currentBottle.tastingNotes.slice(0, 3).map((note, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-full bg-[#f4efe4] border border-[#a27c2c]/20 text-[10px] text-[#785818] font-medium"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Provenance & Showcase Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-[#a27c2c]/15 mt-3">
                  <div className="text-left">
                    <div className="text-[10px] text-[#78716c] uppercase tracking-wider font-semibold">Cask & Terroir</div>
                    <div className="text-xs font-bold text-[#1c1917] truncate max-w-[130px]">
                      {currentBottle.origin}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onProductClick(currentBottle)}
                      className="px-3.5 py-2 rounded-lg bg-[#a27c2c] hover:bg-[#b88c34] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                    >
                      Sensory Profile
                    </button>
                    {onLocateSpirit && (
                      <button
                        onClick={() => onLocateSpirit(currentBottle.name)}
                        className="px-3 py-2 rounded-lg bg-[#ffffff] text-xs text-[#1c1917] hover:bg-[#faf7f0] border border-[#a27c2c]/30 font-medium transition-colors cursor-pointer shadow-xs"
                      >
                        Stockists
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Showcase Selector Switcher Tabs */}
            <div className="flex items-center gap-2 mt-4">
              {showcaseList.map((bottle, idx) => (
                <button
                  key={bottle.id}
                  onClick={() => setActiveBottleIndex(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    activeBottleIndex === idx
                      ? 'bg-[#a27c2c] text-white font-semibold shadow-xs'
                      : 'bg-[#ffffff] text-[#57534e] hover:text-[#1c1917] border border-[#a27c2c]/20 hover:bg-[#faf7f0]'
                  }`}
                >
                  {bottle.category}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
