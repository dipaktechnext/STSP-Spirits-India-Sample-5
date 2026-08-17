import React, { useState } from 'react';
import { MapPin, Phone, ExternalLink, ShieldCheck, Sparkles, Building, Wine, Plane } from 'lucide-react';
import { RETAILER_VENUES } from '../data/retailers';

interface StockistsSectionProps {
  onOpenLocatorModal?: () => void;
}

export const StockistsSection: React.FC<StockistsSectionProps> = ({ onOpenLocatorModal }) => {
  const [activeCity, setActiveCity] = useState<string>('All');
  const cities = ['All', 'Bengaluru', 'Mumbai', 'Delhi NCR', 'Goa', 'Hyderabad'];

  const displayedVenues = RETAILER_VENUES.filter(
    (v) => activeCity === 'All' || v.city === activeCity
  ).slice(0, 6);

  return (
    <section id="stockists" className="py-20 bg-[#faf8f5] relative border-t border-[#a27c2c]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffffff] border border-[#a27c2c]/30 text-[#846117] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Building className="w-3.5 h-3.5" />
            Where to Experience & Procure
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#1c1917]">
            Authorized Cellars, Lounges & Duty Free
          </h2>
          <p className="text-sm text-[#57534e] leading-relaxed">
            STSP Spirits are poured at premier 5-star hotel bars, curated luxury alcohol cellars, and international airport duty-free boutiques across major Indian metros.
          </p>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 no-scrollbar">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setActiveCity(city)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeCity === city
                  ? 'bg-[#a27c2c] text-white shadow-sm font-bold'
                  : 'bg-[#ffffff] text-[#57534e] hover:text-[#1c1917] border border-[#a27c2c]/20 hover:bg-[#faf7f0]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedVenues.map((venue) => (
            <div
              key={venue.id}
              className="bg-[#ffffff] border border-[#a27c2c]/25 hover:border-[#a27c2c]/60 rounded-3xl p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    venue.type === 'Airport Duty Free'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : venue.type === '5-Star Hotel & Heritage Bar'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-[#f4efe4] text-[#846117] border border-[#a27c2c]/30'
                  }`}>
                    {venue.type === 'Airport Duty Free' && '✈️ '}
                    {venue.type === '5-Star Hotel & Heritage Bar' && '🍸 '}
                    {venue.type === 'Luxury Boutique Cellar' && '🏛️ '}
                    {venue.type}
                  </span>
                  <span className="text-xs font-bold text-[#a27c2c]">
                    {venue.city}
                  </span>
                </div>

                <h3 className="font-serif-luxury text-lg font-bold text-[#1c1917]">
                  {venue.name}
                </h3>

                <p className="text-xs text-[#57534e] flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#a27c2c] shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{venue.address}</span>
                </p>

                <div className="pt-2 border-t border-[#a27c2c]/10">
                  <div className="text-[10px] text-[#78716c] font-bold uppercase tracking-wider mb-1.5">
                    Available Expressions
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {venue.featuredSpirits.map((spirit, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#faf8f5] border border-[#a27c2c]/15 text-[10px] text-[#785818] font-medium"
                      >
                        {spirit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#a27c2c]/10 flex items-center justify-between">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#a27c2c] hover:text-[#846117] font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={`tel:${venue.phone.replace(/[^0-9+]/g, '')}`}
                  className="px-3 py-1 rounded-lg bg-[#faf8f5] hover:bg-[#f4efe4] border border-[#a27c2c]/20 text-xs text-[#1c1917] font-semibold"
                >
                  {venue.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner for VIP Concierge / Sommelier Booking */}
        <div className="bg-gradient-to-r from-[#ffffff] via-[#fbf8f2] to-[#f5efe2] border border-[#a27c2c]/30 rounded-3xl p-8 sm:p-10 shadow-lg text-center max-w-4xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#a27c2c] flex items-center justify-center mx-auto shadow-xs">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-serif-luxury font-bold text-[#1c1917]">
            Looking for a Private Tasting or Curated Masterclass?
          </h3>
          <p className="text-xs sm:text-sm text-[#57534e] max-w-2xl mx-auto leading-relaxed">
            Our Master Sommelier conducts private sensory evaluations, corporate hospitality tastings, and custom cask selection sessions across India.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:cellar@stspspirits.in?subject=Private Tasting Masterclass Enquiry"
              className="px-6 py-3 rounded-xl bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer"
            >
              Request Sommelier Masterclass
            </a>
            {onOpenLocatorModal && (
              <button
                onClick={onOpenLocatorModal}
                className="px-6 py-3 rounded-xl bg-[#ffffff] border border-[#a27c2c]/30 text-[#1c1917] hover:text-[#a27c2c] font-semibold text-xs uppercase tracking-wider hover:bg-[#faf7f0] transition-all cursor-pointer shadow-xs"
              >
                View Complete Stockist Directory
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
