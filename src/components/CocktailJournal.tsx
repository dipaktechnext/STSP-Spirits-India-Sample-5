import React, { useState } from 'react';
import { COCKTAILS } from '../data/journal';
import { Wine, Sparkles, Clock, GlassWater, UtensilsCrossed, ArrowRight, Check } from 'lucide-react';
import { CocktailRecipe, SpiritCategory } from '../types';

interface CocktailJournalProps {
  onShopSpirit: (spiritCategory: SpiritCategory) => void;
}

const FOOD_PAIRINGS = [
  {
    dish: 'Smoked Kashmiri Lamb Rogan Josh',
    spirit: 'STSP Amrutayus 12-Year Single Malt',
    notes: 'The rich saffron and mountain peat smoke cut through the slow-braised lamb marrow fat with exquisite harmony.',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae7be?q=80&w=800&auto=format&fit=crop'
  },
  {
    dish: 'Wild Pepper Butter-Garlic Goan Crabs',
    spirit: 'STSP Nilgiri Botanical Craft Gin',
    notes: 'Gondhoraj lime notes and Tellicherry pepper aromatics in the gin elevate the sweet succulent crab meat.',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=800&auto=format&fit=crop'
  },
  {
    dish: 'Saffron & Spiced Dark Chocolate Truffles (70%)',
    spirit: 'STSP Shahi Zaffran Spiced Heritage Rum',
    notes: 'Intense roasted cacao tannins melt into the honeyed Mughal saffron and sweet cardamom warmth.',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=800&auto=format&fit=crop'
  }
];

export const CocktailJournal: React.FC<CocktailJournalProps> = ({ onShopSpirit }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeCocktail, setActiveCocktail] = useState<CocktailRecipe>(COCKTAILS[0]);

  const filteredCocktails = COCKTAILS.filter(
    (c) => selectedFilter === 'All' || c.spiritCategory === selectedFilter
  );

  return (
    <section id="cocktail-journal" className="py-20 bg-[#ffffff] relative border-t border-[#a27c2c]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#846117] text-xs font-bold uppercase tracking-wider">
            <Wine className="w-3.5 h-3.5" />
            The Alchemist’s Journal
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#1c1917]">
            Mixology & Culinary Pairings
          </h2>
          <p className="text-sm text-[#57534e] leading-relaxed">
            Elevate your home entertaining with signature serves engineered by India's top mixologists, designed to highlight the complex aromatics of our artisanal spirits.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {['All', 'Whisky', 'Gin', 'Rum', 'Vodka'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-[#a27c2c] text-white shadow-md'
                  : 'bg-[#faf7f0] text-[#78716c] hover:text-[#1c1917] border border-[#a27c2c]/20 hover:bg-[#f4efe4]'
              }`}
            >
              {cat} Cocktails
            </button>
          ))}
        </div>

        {/* Spotlight Cocktail Showcase */}
        <div className="bg-[#faf8f5] border border-[#a27c2c]/25 rounded-3xl p-6 sm:p-10 shadow-lg mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Recipe Visual (5 cols) */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-80 sm:h-96 border border-[#a27c2c]/20 group shadow-md">
              <img
                src={activeCocktail.image}
                alt={activeCocktail.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#ffffff]/90 border border-[#a27c2c]/40 text-[#846117] text-xs font-bold uppercase shadow-sm">
                {activeCocktail.difficulty}
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-xs text-[#1c1917] bg-[#ffffff]/90 backdrop-blur-md p-3 rounded-xl border border-[#a27c2c]/20 flex items-center justify-between shadow-md">
                <span className="flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#a27c2c]" /> {activeCocktail.prepTime}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <GlassWater className="w-3.5 h-3.5 text-[#a27c2c]" /> {activeCocktail.glassware}
                </span>
              </div>
            </div>

            {/* Right: Recipe Breakdown & Ingredients (7 cols) */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div>
                <div className="text-xs text-[#846117] font-bold uppercase tracking-widest">
                  Featured Spirit: {activeCocktail.spiritUsed}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#1c1917] mt-1">
                  {activeCocktail.name}
                </h3>
                <div className="text-xs text-[#78716c] italic mt-1">
                  Profile: {activeCocktail.flavourProfile}
                </div>
              </div>

              {/* Ingredients Checklist */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#846117] mb-2">
                  Ingredients Needed:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeCocktail.ingredients.map((ing, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#ffffff] border border-[#a27c2c]/20 flex items-center gap-2 text-xs shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-[#a27c2c]" />
                      <strong className="text-[#1c1917]">{ing.amount}</strong>
                      <span className="text-[#57534e] line-clamp-1">{ing.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Instructions */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#846117] mb-2">
                  Mixologist Method:
                </div>
                <ol className="space-y-2 text-xs text-[#57534e]">
                  {activeCocktail.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#f4efe4] text-[#846117] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-[#a27c2c]/30">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Shop the Spirit CTA */}
              <div className="pt-2">
                <button
                  onClick={() => onShopSpirit(activeCocktail.spiritCategory)}
                  className="px-5 py-2.5 rounded-xl bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-[#a27c2c]/20"
                >
                  <span>Shop {activeCocktail.spiritCategory} for this Cocktail</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

          {/* Quick Selector Thumbnails for other cocktails */}
          <div className="mt-8 pt-6 border-t border-[#a27c2c]/15 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {filteredCocktails.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCocktail(c)}
                className={`p-3 rounded-xl text-left border transition-all cursor-pointer shadow-xs ${
                  activeCocktail.id === c.id
                    ? 'bg-[#ffffff] border-[#a27c2c] text-[#846117] shadow-sm'
                    : 'bg-[#faf7f0] border-[#a27c2c]/15 text-[#78716c] hover:text-[#1c1917] hover:bg-[#ffffff]'
                }`}
              >
                <div className="text-[10px] uppercase font-mono font-bold text-[#a27c2c]">{c.spiritCategory}</div>
                <div className="font-bold text-xs text-[#1c1917] truncate mt-0.5">{c.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Indian Culinary & Food Pairings */}
        <div className="space-y-6">
          <div className="text-center space-y-1">
            <div className="text-xs text-[#846117] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <UtensilsCrossed className="w-4 h-4" /> Royal Gastronomy
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#1c1917]">
              Sub-Continental Food Pairings
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOOD_PAIRINGS.map((pairing, idx) => (
              <div key={idx} className="rounded-2xl bg-[#faf8f5] border border-[#a27c2c]/20 overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={pairing.image}
                    alt={pairing.dish}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div className="p-5 space-y-2 text-left">
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#f4efe4] text-[#846117] font-bold border border-[#a27c2c]/20">
                    {pairing.spirit}
                  </span>
                  <h4 className="text-base font-serif-luxury font-bold text-[#1c1917]">
                    {pairing.dish}
                  </h4>
                  <p className="text-xs text-[#57534e] leading-relaxed">
                    {pairing.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
