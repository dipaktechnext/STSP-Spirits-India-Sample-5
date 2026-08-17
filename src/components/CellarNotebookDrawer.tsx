import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Trash2,
  ExternalLink,
  Eye,
  MapPin,
  Sparkles,
  Download,
  Share2,
  CheckCircle2,
  Wine,
  Mail
} from 'lucide-react';
import { Product } from '../types';

interface CellarNotebookDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProducts: Product[];
  onRemoveFromCellar: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenLocator: (spiritName?: string) => void;
}

export const CellarNotebookDrawer: React.FC<CellarNotebookDrawerProps> = ({
  isOpen,
  onClose,
  savedProducts,
  onRemoveFromCellar,
  onQuickView,
  onOpenLocator,
}) => {
  const [copied, setCopied] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  if (!isOpen) return null;

  const handleCopyTastingLedger = () => {
    const text = savedProducts
      .map(
        (p, i) =>
          `${i + 1}. ${p.name} (${p.category}, ${p.abv}% ABV)\n   Origin: ${p.origin}\n   Cask: ${p.caskType}\n   Key Notes: ${p.tastingNotes.join(', ')}`
      )
      .join('\n\n');

    const fullText = `STSP SPIRITS INDIA — CURATED TASTING LEDGER\nGenerated for Connoisseur Tasting\n\n${text}\n\nFor sommelier inquiries: cellar@stspspirits.in`;

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#faf8f5] border-l border-[#a27c2c]/30 shadow-2xl flex flex-col justify-between text-left">
          
          {/* Header */}
          <div className="p-6 border-b border-[#a27c2c]/15 bg-[#ffffff] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f4efe4] border border-[#a27c2c]/30 text-[#a27c2c] flex items-center justify-center shadow-xs">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#1c1917]">
                  Cellar Tasting Notebook
                </h3>
                <p className="text-xs text-[#78716c]">
                  {savedProducts.length} curated expression{savedProducts.length === 1 ? '' : 's'} saved
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#faf7f0] text-[#78716c] hover:text-[#1c1917] hover:bg-[#f4efe4] border border-[#a27c2c]/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Saved Items List */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {savedProducts.length > 0 ? (
              savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#ffffff] border border-[#a27c2c]/20 hover:border-[#a27c2c]/50 rounded-2xl p-4 transition-all shadow-xs flex gap-4 items-center group"
                >
                  {/* Bottle Thumbnail */}
                  <div
                    onClick={() => {
                      onQuickView(product);
                      onClose();
                    }}
                    className="w-16 h-20 bg-gradient-to-b from-amber-50/60 to-transparent border border-[#a27c2c]/15 rounded-xl flex items-center justify-center p-1 cursor-pointer shrink-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#a27c2c] uppercase tracking-wider">
                        {product.category} • {product.abv}% ABV
                      </span>
                      <button
                        onClick={() => onRemoveFromCellar(product)}
                        className="text-[#a8a29e] hover:text-red-500 transition-colors cursor-pointer p-1"
                        title="Remove from notebook"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4
                      onClick={() => {
                        onQuickView(product);
                        onClose();
                      }}
                      className="font-serif-luxury text-sm font-bold text-[#1c1917] hover:text-[#a27c2c] transition-colors cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h4>

                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {product.tastingNotes.slice(0, 2).map((n, i) => (
                        <span
                          key={i}
                          className="px-1.5 py-0.2 rounded bg-[#f4efe4] text-[9px] text-[#785818] font-medium"
                        >
                          {n}
                        </span>
                      ))}
                    </div>

                    {/* Quick actions */}
                    <div className="pt-2 flex items-center gap-3 text-xs">
                      <button
                        onClick={() => {
                          onQuickView(product);
                          onClose();
                        }}
                        className="text-[#a27c2c] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3 h-3" /> Sensory View
                      </button>
                      <button
                        onClick={() => {
                          onOpenLocator(product.name);
                          onClose();
                        }}
                        className="text-[#57534e] hover:text-[#1c1917] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <MapPin className="w-3 h-3 text-[#a27c2c]" /> Where to Buy
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#f4efe4] text-[#a27c2c] flex items-center justify-center mx-auto text-2xl">
                  📖
                </div>
                <h4 className="font-serif-luxury text-base font-bold text-[#1c1917]">
                  Your Tasting Notebook is Empty
                </h4>
                <p className="text-xs text-[#57534e] max-w-xs mx-auto leading-relaxed">
                  Browse our craft spirit portfolio and tap the heart icon to save expressions to your personal tasting ledger.
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {savedProducts.length > 0 && (
            <div className="p-6 bg-[#ffffff] border-t border-[#a27c2c]/15 space-y-3">
              <button
                onClick={handleCopyTastingLedger}
                className="w-full py-3 rounded-xl bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>Tasting Notes Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-white" />
                    <span>Copy / Export Tasting Ledger</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  onOpenLocator();
                  onClose();
                }}
                className="w-full py-3 rounded-xl bg-[#faf8f5] hover:bg-[#f4efe4] border border-[#a27c2c]/30 text-[#1c1917] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#a27c2c]" />
                <span>Locate Nearby Stockists for All</span>
              </button>

              <a
                href={`mailto:cellar@stspspirits.in?subject=Curated Tasting Enquiry for ${savedProducts.length} Expressions&body=Hello STSP Sommelier Team,%0D%0A%0D%0AI would like to enquire about availability and private tasting notes for the following expressions:%0D%0A${encodeURIComponent(savedProducts.map(p => `- ${p.name} (${p.category})`).join('\n'))}`}
                className="w-full py-2.5 rounded-xl text-center text-xs text-[#846117] hover:text-[#1c1917] font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#a27c2c]" />
                <span>Email Sommelier for Private Allocation</span>
              </a>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
