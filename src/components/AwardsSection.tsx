import React from 'react';
import { GLOBAL_AWARDS } from '../data/journal';
import { Award, Trophy, Star, ShieldCheck, Sparkles } from 'lucide-react';

export const AwardsSection: React.FC = () => {
  return (
    <section id="awards-section" className="py-20 bg-[#faf8f5] relative overflow-hidden border-t border-[#a27c2c]/15">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#a27c2c]/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#846117] text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            Global Industry Accolades
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#1c1917]">
            World Class Distinction
          </h2>
          <p className="text-sm text-[#57534e] leading-relaxed">
            Judged blind by international master blenders and sommeliers across London, San Francisco, and Singapore.
          </p>
        </div>

        {/* Global Trophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {GLOBAL_AWARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#ffffff] border border-[#a27c2c]/20 hover:border-[#a27c2c]/60 rounded-3xl p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#a27c2c]/10 flex flex-col justify-between text-left group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#f4efe4] border border-[#a27c2c]/30 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6 text-[#a27c2c]" />
                </div>

                <div>
                  <span className="text-[11px] font-mono text-[#846117] font-bold">
                    {item.year} Competition
                  </span>
                  <h3 className="text-lg font-serif-luxury font-bold text-[#1c1917] mt-0.5">
                    {item.award}
                  </h3>
                  <div className="text-xs font-bold text-[#a27c2c] mt-1">
                    {item.spirit}
                  </div>
                </div>

                <p className="text-xs text-[#57534e] italic leading-relaxed pt-2 border-t border-[#a27c2c]/10 font-cormorant text-sm">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#a27c2c]/10 flex items-center justify-between text-[11px] text-[#78716c]">
                <span>{item.title}</span>
                <span className="text-[#846117] font-bold">★ Verified</span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Distiller Standard Seals */}
        <div className="bg-[#ffffff] border border-[#a27c2c]/20 rounded-2xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs text-[#57534e] shadow-xs">
          <div className="space-y-2">
            <div className="text-xl font-bold text-[#1c1917] font-mono">100%</div>
            <div className="text-[#846117] font-bold text-xs uppercase tracking-wider">Natural Ingredients</div>
            <div className="text-[11px] text-[#78716c]">Zero artificial flavor additives</div>
          </div>

          <div className="space-y-2">
            <div className="text-xl font-bold text-[#1c1917] font-mono">Slow Pot Still</div>
            <div className="text-[#846117] font-bold text-xs uppercase tracking-wider">Hand-Forged Copper</div>
            <div className="text-[11px] text-[#78716c]">Maximum ester purification</div>
          </div>

          <div className="space-y-2">
            <div className="text-xl font-bold text-[#1c1917] font-mono">Himalayan Aqua</div>
            <div className="text-[#846117] font-bold text-xs uppercase tracking-wider">Glacial Spring Water</div>
            <div className="text-[11px] text-[#78716c]">Sub-zero quartz filtration</div>
          </div>

          <div className="space-y-2">
            <div className="text-xl font-bold text-[#1c1917] font-mono">Direct Solera</div>
            <div className="text-[#846117] font-bold text-xs uppercase tracking-wider">Oak Barrel Casks</div>
            <div className="text-[11px] text-[#78716c]">Accelerated tropical aging</div>
          </div>
        </div>

      </div>
    </section>
  );
};
