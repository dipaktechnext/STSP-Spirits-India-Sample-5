import React, { useState } from 'react';
import { Crown, Sparkles, CheckCircle2, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

export const ConnoisseursClub: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('Single Malt Casks');
  const [enrolled, setEnrolled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEnrolled(true);
  };

  return (
    <section id="connoisseurs-club" className="py-20 bg-[#ffffff] relative overflow-hidden border-t border-[#a27c2c]/15">
      {/* Golden halo background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#a27c2c]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="bg-[#faf8f5] border border-[#a27c2c]/30 rounded-3xl p-8 sm:p-12 shadow-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Club Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f4efe4] border border-[#a27c2c]/40 text-[#846117] text-xs font-bold uppercase tracking-wider">
                <Crown className="w-4 h-4 text-[#a27c2c]" />
                STSP Sovereign Connoisseurs Guild
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-bold text-[#1c1917] leading-tight">
                Private Cask Allocations & Rare Bottlings
              </h2>

              <p className="text-sm text-[#57534e] leading-relaxed">
                Join our intimate inner circle of 1,000 collectors. Receive guaranteed annual allocations of numbered single-cask releases, invitations to distillery barrel tastings in Solan, and bespoke bottle engraving services.
              </p>

              {/* VIP Benefits list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#57534e] pt-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a27c2c] shrink-0" />
                  <span>Early 48-Hour Cask Pre-Orders</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a27c2c] shrink-0" />
                  <span>Complimentary Luxury Box Packaging</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a27c2c] shrink-0" />
                  <span>VIP Invitations to Master Blender Tables</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a27c2c] shrink-0" />
                  <span>Direct Sommelier Concierge Access</span>
                </div>
              </div>
            </div>

            {/* Right: Enrollment Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#ffffff] border border-[#a27c2c]/25 rounded-2xl p-6 shadow-md">
              {enrolled ? (
                <div className="text-center py-8 space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-500/40 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif-luxury font-bold text-[#1c1917]">
                    Welcome to the Sovereign Guild
                  </h3>
                  <p className="text-xs text-[#78716c] max-w-xs mx-auto">
                    A private allocation invitation and member credential have been dispatched to <strong className="text-[#a27c2c]">{email}</strong>.
                  </p>
                  <button
                    onClick={() => setEnrolled(false)}
                    className="text-xs text-[#a27c2c] font-bold underline hover:text-[#846117]"
                  >
                    Enroll another member
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-bold text-[#1c1917]">
                      Request Guild Membership
                    </h3>
                    <p className="text-xs text-[#78716c]">
                      Complimentary entry for distinguished connoisseurs (21+).
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#846117] font-bold mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Roy"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#a27c2c]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-[#a27c2c]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#846117] font-bold mb-1">
                      Connoisseur Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@luxurycellar.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#a27c2c]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-[#a27c2c]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#846117] font-bold mb-1">
                      Primary Spirit Focus
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#a27c2c]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1c1917] font-medium focus:outline-none focus:border-[#a27c2c]"
                    >
                      <option value="Single Malt Casks">Rare Indian Single Malt Casks</option>
                      <option value="Botanical Craft Gins">Limited Botanical Craft Gins</option>
                      <option value="Solera Dark Rums">Vintage Solera Dark Rums</option>
                      <option value="All Master Distillations">All Master Distillations</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-[0.15em] rounded-xl transition-all hover:shadow-lg hover:shadow-[#a27c2c]/25 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>Request Private Allocation</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>

                  <p className="text-[10px] text-[#78716c] text-center">
                    Zero spam. Only private release notices & allocation allotments.
                  </p>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
