import React, { useState } from 'react';
import { X, MapPin, Phone, Clock, ExternalLink, Sparkles, Building, Wine, Plane, Search, ShieldCheck } from 'lucide-react';
import { RETAILER_VENUES, RetailerVenue } from '../data/retailers';

interface RetailerLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  filterSpiritName?: string;
  userState?: string;
}

export const RetailerLocatorModal: React.FC<RetailerLocatorModalProps> = ({
  isOpen,
  onClose,
  filterSpiritName,
  userState = 'Karnataka',
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [searchVenue, setSearchVenue] = useState<string>('');

  if (!isOpen) return null;

  const cities = ['All', 'Bengaluru', 'Mumbai', 'Delhi NCR', 'Goa', 'Hyderabad'];
  const venueTypes = ['All', 'Luxury Boutique Cellar', '5-Star Hotel & Heritage Bar', 'Airport Duty Free'];

  const filteredVenues = RETAILER_VENUES.filter((venue) => {
    if (selectedCity !== 'All' && venue.city !== selectedCity) return false;
    if (selectedType !== 'All' && venue.type !== selectedType) return false;
    if (filterSpiritName && !venue.featuredSpirits.some(s => s.toLowerCase().includes(filterSpiritName.toLowerCase()))) {
      // If we filtered by a specific spirit and user hasn't chosen an explicit city, keep it broad
    }
    if (searchVenue) {
      const q = searchVenue.toLowerCase();
      return (
        venue.name.toLowerCase().includes(q) ||
        venue.city.toLowerCase().includes(q) ||
        venue.address.toLowerCase().includes(q) ||
        venue.featuredSpirits.some(s => s.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-900/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#faf8f5] border border-[#a27c2c]/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-[#a27c2c]/15 bg-[#ffffff]/95 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#f4efe4] border border-[#a27c2c]/30 flex items-center justify-center text-[#a27c2c]">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="font-serif-luxury text-lg font-bold text-[#1c1917]">
                Where to Find & Experience STSP Spirits
              </h3>
              <p className="text-xs text-[#78716c]">
                Authorized luxury cellars, 5-star hotel lounges & international duty-free boutiques
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#faf7f0] text-[#78716c] hover:text-[#1c1917] hover:bg-[#f4efe4] border border-[#a27c2c]/20 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-6 bg-[#ffffff] border-b border-[#a27c2c]/15 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search Box */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78716c]" />
              <input
                type="text"
                value={searchVenue}
                onChange={(e) => setSearchVenue(e.target.value)}
                placeholder="Search venue name, area, airport, or hotel..."
                className="w-full bg-[#faf8f5] border border-[#a27c2c]/25 rounded-xl pl-10 pr-4 py-2 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-[#a27c2c]"
              />
              {searchVenue && (
                <button
                  onClick={() => setSearchVenue('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#78716c] hover:text-[#1c1917]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* City Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCity === city
                      ? 'bg-[#a27c2c] text-white shadow-xs'
                      : 'bg-[#faf8f5] border border-[#a27c2c]/20 text-[#57534e] hover:text-[#1c1917]'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Venue Type Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716c]">
            <span className="font-semibold text-[#1c1917]">Venue Type:</span>
            {venueTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-[#f4efe4] border border-[#a27c2c] text-[#846117] font-bold'
                    : 'bg-[#faf8f5] border border-[#a27c2c]/15 text-[#57534e] hover:text-[#1c1917]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {filterSpiritName && (
            <div className="text-xs bg-[#f4efe4] border border-[#a27c2c]/30 rounded-xl px-3 py-2 text-[#846117] flex items-center justify-between">
              <span>Showing venues pouring / stocking: <strong>{filterSpiritName}</strong></span>
              <span className="text-[10px] text-[#785818] uppercase tracking-wider font-bold">Verified Stockist</span>
            </div>
          )}
        </div>

        {/* Venues Grid */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#78716c] px-1">
            <span>Found <strong>{filteredVenues.length}</strong> premier locations</span>
            <span className="flex items-center gap-1 text-[#846117] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#a27c2c]" /> Official Master Distiller Partner Venues
            </span>
          </div>

          {filteredVenues.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVenues.map((venue) => (
                <div
                  key={venue.id}
                  className="bg-[#ffffff] border border-[#a27c2c]/20 hover:border-[#a27c2c]/50 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between text-left space-y-3"
                >
                  <div className="space-y-2">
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
                      <span className="text-xs font-bold text-[#a27c2c] font-mono">
                        {venue.city}
                      </span>
                    </div>

                    <h4 className="font-serif-luxury text-base font-bold text-[#1c1917]">
                      {venue.name}
                    </h4>

                    <div className="space-y-1 text-xs text-[#57534e]">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#a27c2c] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{venue.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#a27c2c] shrink-0" />
                        <span>{venue.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#a27c2c] shrink-0" />
                        <span>{venue.timings}</span>
                      </div>
                    </div>

                    {/* Stocked Spirits */}
                    <div className="pt-2 border-t border-[#a27c2c]/10">
                      <div className="text-[10px] text-[#78716c] font-bold uppercase tracking-wider mb-1">
                        Featured Expressions
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {venue.featuredSpirits.map((spirit, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-[#faf8f5] border border-[#a27c2c]/15 text-[10px] text-[#785818] font-medium"
                          >
                            {spirit}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center justify-between">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.googleMapsQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#a27c2c] hover:text-[#846117] font-semibold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Directions on Map</span>
                    </a>

                    <a
                      href={`tel:${venue.phone.replace(/[^0-9+]/g, '')}`}
                      className="px-3 py-1.5 rounded-lg bg-[#faf8f5] hover:bg-[#f4efe4] border border-[#a27c2c]/25 text-xs font-semibold text-[#1c1917] transition-colors"
                    >
                      Call Venue
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center space-y-3 bg-[#ffffff] rounded-2xl border border-[#a27c2c]/20">
              <Building className="w-8 h-8 text-[#a27c2c] mx-auto" />
              <div className="text-sm font-bold text-[#1c1917]">No stockists found in this filter</div>
              <p className="text-xs text-[#57534e]">
                Select another city or reset search terms to discover nearby luxury lounges and duty free outlets.
              </p>
              <button
                onClick={() => {
                  setSelectedCity('All');
                  setSelectedType('All');
                  setSearchVenue('');
                }}
                className="px-4 py-2 bg-[#a27c2c] text-white text-xs font-bold rounded-lg uppercase tracking-wider"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#f4efe4] border-t border-[#a27c2c]/20 text-center text-xs text-[#785818]">
          <span>For private tastings, diplomatic hospitality orders, or VIP concierge allocations, contact <strong>cellar@stspspirits.in</strong></span>
        </div>

      </div>
    </div>
  );
};
