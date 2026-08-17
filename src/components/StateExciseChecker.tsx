import React, { useState } from 'react';
import { INDIAN_STATES_COMPLIANCE, POPULAR_PINCODES } from '../data/compliance';
import { ShieldCheck, MapPin, Search, CheckCircle2, AlertCircle, Clock, Truck, FileText } from 'lucide-react';

interface StateExciseCheckerProps {
  currentCityState: string;
  onStateSelect: (state: string) => void;
}

export const StateExciseChecker: React.FC<StateExciseCheckerProps> = ({
  currentCityState,
  onStateSelect,
}) => {
  const [pinCodeInput, setPinCodeInput] = useState('560001');
  const [lookupResult, setLookupResult] = useState<any>(POPULAR_PINCODES['560001']);
  const [searched, setSearched] = useState(true);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pinCodeInput.trim();
    if (POPULAR_PINCODES[cleanPin]) {
      setLookupResult(POPULAR_PINCODES[cleanPin]);
      onStateSelect(POPULAR_PINCODES[cleanPin].state);
    } else if (cleanPin.length === 6 && /^\d+$/.test(cleanPin)) {
      // Default to general tier-1/tier-2 metro response
      setLookupResult({
        city: `Area PIN ${cleanPin}`,
        state: currentCityState || 'Karnataka',
        deliveryTime: 'Standard 24-48 Hours Insulated Dispatch',
        available: true
      });
    } else {
      setLookupResult(null);
    }
    setSearched(true);
  };

  const stateInfo = INDIAN_STATES_COMPLIANCE[currentCityState] || INDIAN_STATES_COMPLIANCE['Karnataka'];

  return (
    <section id="state-excise" className="py-20 bg-[#ffffff] relative border-t border-[#a27c2c]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#846117] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            Excise & Delivery Legal Compliance
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#1c1917]">
            State Jurisdictions & Delivery Checker
          </h2>
          <p className="text-sm text-[#57534e] leading-relaxed">
            Alcohol sales in India are regulated under respective State Excise Acts. We ensure 100% compliant transit passes, age verification, and temperature-controlled luxury couriers.
          </p>
        </div>

        {/* Two Column Interactive Checker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: PIN Code Instant Checker (6 cols) */}
          <div className="lg:col-span-6 bg-[#faf8f5] border border-[#a27c2c]/30 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f4efe4] text-[#a27c2c] flex items-center justify-center border border-[#a27c2c]/25">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-serif-luxury font-bold text-[#1c1917]">
                    Check Delivery in Your Postal Code
                  </h3>
                  <p className="text-xs text-[#78716c]">
                    Enter your 6-digit Indian PIN Code to verify express concierge eligibility
                  </p>
                </div>
              </div>

              {/* Input Form */}
              <form onSubmit={handleLookup} className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a27c2c]" />
                  <input
                    type="text"
                    maxLength={6}
                    value={pinCodeInput}
                    onChange={(e) => setPinCodeInput(e.target.value)}
                    placeholder="Enter 6-digit PIN (e.g. 560001, 400001)"
                    className="w-full bg-[#ffffff] border border-[#a27c2c]/20 rounded-xl pl-10 pr-4 py-3 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-[#a27c2c]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  Verify
                </button>
              </form>

              {/* Sample PIN shortcuts */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#78716c]">
                <span>Popular Cities:</span>
                {[
                  { pin: '560001', name: 'Bengaluru' },
                  { pin: '400001', name: 'Mumbai' },
                  { pin: '110001', name: 'Delhi' },
                  { pin: '403001', name: 'Goa' },
                  { pin: '500033', name: 'Hyderabad' }
                ].map((sample) => (
                  <button
                    key={sample.pin}
                    type="button"
                    onClick={() => {
                      setPinCodeInput(sample.pin);
                      setLookupResult(POPULAR_PINCODES[sample.pin]);
                      onStateSelect(POPULAR_PINCODES[sample.pin].state);
                      setSearched(true);
                    }}
                    className="px-2 py-0.5 rounded bg-[#ffffff] hover:bg-[#faf7f0] border border-[#a27c2c]/20 text-[#57534e] hover:text-[#a27c2c] transition-colors text-[11px] cursor-pointer shadow-xs"
                  >
                    {sample.name} ({sample.pin})
                  </button>
                ))}
              </div>

              {/* Lookup Result Box */}
              {searched && lookupResult && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-500/40 text-left space-y-2 animate-fadeIn shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Concierge Delivery Enabled
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                      PIN {pinCodeInput}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#1c1917]">
                    {lookupResult.city} ({lookupResult.state})
                  </div>
                  <div className="text-xs text-[#57534e] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#a27c2c]" />
                    <span>Estimated Transit: <strong className="text-[#1c1917]">{lookupResult.deliveryTime}</strong></span>
                  </div>
                </div>
              )}

              {searched && !lookupResult && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-500/40 text-left text-xs text-amber-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>Please enter a valid 6-digit Indian PIN code to check excise transit availability.</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#a27c2c]/15 text-[11px] text-[#78716c] flex items-center gap-2 mt-4">
              <FileText className="w-3.5 h-3.5 text-[#a27c2c]" />
              <span>Digital Transit Pass generated automatically upon age-verified checkout.</span>
            </div>
          </div>

          {/* Right Column: State Legal Matrix (6 cols) */}
          <div className="lg:col-span-6 bg-[#faf8f5] border border-[#a27c2c]/30 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif-luxury font-bold text-[#1c1917]">
                  Current Jurisdiction: <span className="text-[#a27c2c]">{currentCityState}</span>
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#f4efe4] text-[#846117] text-xs font-bold font-mono border border-[#a27c2c]/30">
                  Min. Age: {stateInfo.minAge}+
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#ffffff] border border-[#a27c2c]/20 space-y-2 text-xs text-[#57534e] shadow-xs">
                <div className="text-[#846117] font-bold uppercase text-[10px] tracking-wider">
                  State Specific Excise Mandate
                </div>
                <p className="leading-relaxed">
                  {stateInfo.note}
                </p>
              </div>

              {/* State Comparison Quick Table */}
              <div className="space-y-1.5 pt-2">
                <div className="text-[11px] font-bold text-[#78716c] uppercase tracking-wider mb-2">
                  Key Indian States Legal Age Guide
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(INDIAN_STATES_COMPLIANCE).slice(0, 6).map(([st, info]) => (
                    <button
                      key={st}
                      onClick={() => onStateSelect(st)}
                      className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        currentCityState === st
                          ? 'bg-[#f4efe4] border-[#a27c2c] text-[#846117] font-bold shadow-xs'
                          : 'bg-[#ffffff] border-[#a27c2c]/15 text-[#57534e] hover:text-[#1c1917]'
                      }`}
                    >
                      <span className="font-medium text-xs truncate">{st}</span>
                      <span className="font-mono text-[11px] font-bold text-[#1c1917]">{info.minAge}+</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#a27c2c]/15 text-[11px] text-[#78716c] mt-4">
              ⚠️ Strict No-Sale to Minors Policy. Physical ID verification at delivery step mandatory.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
