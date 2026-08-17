import React, { useState } from 'react';
import {
  X,
  Star,
  Heart,
  Award,
  Sparkles,
  ShieldCheck,
  Flame,
  Droplets,
  Wine,
  MessageSquare,
  Gift,
  Share2,
  CheckCircle2,
  Sliders,
  MapPin,
  Mail,
  Copy,
  Check,
  Building
} from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenStockists?: (spiritName: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  userState: string;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onOpenStockists,
  isWishlisted,
  onToggleWishlist,
  userState,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'sensory' | 'botanicals' | 'cocktail' | 'reviews'>('sensory');
  const [copiedTastingNotes, setCopiedTastingNotes] = useState<boolean>(false);
  
  // New review state
  const [userReviewRating, setUserReviewRating] = useState<number>(5);
  const [userReviewAuthor, setUserReviewAuthor] = useState<string>('');
  const [userReviewComment, setUserReviewComment] = useState<string>('');
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 'rev-1',
      author: 'Rajeev Malhotra',
      location: 'Bengaluru, Karnataka',
      rating: 5,
      date: '12 Feb 2026',
      title: 'Stunning complexity on par with premium Speysides',
      comment: 'The saffron and port cask influence creates a velvety mouthfeel that outshines Scottish drams at twice the price. An essential Indian luxury bottle.',
      verified: true
    },
    {
      id: 'rev-2',
      author: 'Ananya Deshmukh',
      location: 'South Mumbai',
      rating: 5,
      date: '28 Jan 2026',
      title: 'Exceptional aromatic presence and gift presentation',
      comment: 'Sampled during a private sommelier tasting in Mumbai. Exceptional balance of Himalayan water clarity and rich dried fruits.',
      verified: true
    }
  ]);
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  if (!isOpen || !product) return null;

  const currentMainImage = selectedImage || product.image;
  const allImages = [product.image, ...(product.secondaryImages || [])];

  const handleCopyNotes = () => {
    const text = `${product.name} (${product.category}, ${product.abv}% ABV)\nBatch: ${product.batchNumber}\nOrigin: ${product.origin}\nCask: ${product.caskType}\n\nNOSE: ${product.tastingProfile.nose.join(', ')}\nPALATE: ${product.tastingProfile.palate.join(', ')}\nFINISH: ${product.tastingProfile.finish.join(', ')}\n\nMaster Distiller Notes: "${product.masterDistillerNotes}"`;
    navigator.clipboard.writeText(text);
    setCopiedTastingNotes(true);
    setTimeout(() => setCopiedTastingNotes(false), 2500);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReviewAuthor.trim() || !userReviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author: userReviewAuthor.trim(),
      location: `${userState}, India`,
      rating: userReviewRating,
      date: 'Just now',
      title: 'Connoisseur Tasting Impression',
      comment: userReviewComment.trim(),
      verified: true
    };

    setReviewsList([newRev, ...reviewsList]);
    setUserReviewAuthor('');
    setUserReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-900/60 backdrop-blur-md overflow-y-auto">
      {/* Background Ambient Glow */}
      <div className="fixed w-[600px] h-[600px] bg-[#a27c2c]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative w-full max-w-5xl bg-[#faf8f5] border border-[#a27c2c]/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#a27c2c]/15 bg-[#ffffff]/95 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="font-serif-luxury text-sm font-bold gold-gradient-text tracking-widest uppercase">
              STSP Spirits India
            </span>
            <span className="text-[#a27c2c]/30">•</span>
            <span className="text-xs text-[#78716c] uppercase tracking-wider font-mono font-medium">
              {product.batchNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWishlist(product)}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-red-50 text-red-500 border border-red-200'
                  : 'bg-[#faf7f0] text-[#78716c] hover:text-[#a27c2c] border border-[#a27c2c]/20'
              }`}
              title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#faf7f0] text-[#78716c] hover:text-[#1c1917] hover:bg-[#f4efe4] border border-[#a27c2c]/20 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          
          {/* Main Hero Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Bottle Image & 3D Lighting Showcase (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-4">
              <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-[#ffffff] border border-[#a27c2c]/25 flex items-center justify-center p-4 overflow-hidden group shadow-sm">
                <div className="absolute inset-0 bg-radial from-amber-100/40 via-transparent to-transparent rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
                <img
                  src={currentMainImage}
                  alt={product.name}
                  className="relative z-10 max-h-full object-contain filter drop-shadow-[0_15px_20px_rgba(0,0,0,0.15)] group-hover:scale-105 transition-transform duration-500 rounded-xl"
                  referrerPolicy="no-referrer"
                />
                
                {product.badge && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#f4efe4] border border-[#a27c2c]/30 text-[#846117] text-xs font-bold uppercase tracking-wider">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Secondary Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-3">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-16 h-16 rounded-xl border overflow-hidden p-1 transition-all cursor-pointer ${
                        currentMainImage === img
                          ? 'border-[#a27c2c] bg-[#f4efe4] shadow-xs'
                          : 'border-[#a27c2c]/20 bg-[#ffffff] hover:border-[#a27c2c]/50'
                      }`}
                    >
                      <img
                        src={img}
                        alt="Thumbnail"
                        className="w-full h-full object-contain rounded-lg"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Provenance Micro Badges */}
              <div className="w-full bg-[#ffffff] border border-[#a27c2c]/15 rounded-xl p-3.5 space-y-2 text-xs text-[#57534e] shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#78716c]">Terroir Origin:</span>
                  <span className="text-[#1c1917] font-semibold">{product.origin}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#78716c]">Cask Maturation:</span>
                  <span className="text-[#1c1917] font-semibold text-right line-clamp-1">{product.caskType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#78716c]">Distillation Style:</span>
                  <span className="text-[#1c1917] font-semibold">{product.distillationType}</span>
                </div>
              </div>
            </div>

            {/* Right: Product Narrative & Buy Box (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Category, ABV, Ratings */}
              <div>
                <div className="flex items-center gap-2 text-xs text-[#a27c2c] tracking-widest uppercase font-bold mb-1">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span>{product.abv}% ABV</span>
                  <span>•</span>
                  <span>{product.volume}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#1c1917] leading-tight">
                  {product.name}
                </h1>
                
                <p className="text-sm font-cormorant text-[#846117] italic mt-1 text-base font-semibold">
                  "{product.tagline}"
                </p>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <div className="flex items-center gap-1 text-[#a27c2c]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(product.rating)
                            ? 'text-[#a27c2c] fill-current'
                            : 'text-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[#1c1917] font-bold">{product.rating}</span>
                  <span className="text-[#78716c]">({reviewsList.length + product.reviewCount} Connoisseur Reviews)</span>
                </div>
              </div>

              {/* Distillation & Terroir Specification Block */}
              <div className="p-4 rounded-2xl bg-[#ffffff] border border-[#a27c2c]/25 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#a27c2c] tracking-widest">
                    Expression Provenance Specification
                  </span>
                  <span className="text-xs font-mono font-bold text-[#1c1917]">
                    Batch #{product.batchNumber}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="p-2.5 rounded-xl bg-[#faf8f5] border border-[#a27c2c]/15 text-left">
                    <div className="text-[9px] uppercase tracking-wider text-[#78716c]">Origin / Terroir</div>
                    <div className="text-xs font-bold text-[#1c1917] truncate">{product.origin}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#faf8f5] border border-[#a27c2c]/15 text-left">
                    <div className="text-[9px] uppercase tracking-wider text-[#78716c]">Maturation</div>
                    <div className="text-xs font-bold text-[#1c1917] truncate">{product.caskType}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#faf8f5] border border-[#a27c2c]/15 text-left">
                    <div className="text-[9px] uppercase tracking-wider text-[#78716c]">Pot Still Craft</div>
                    <div className="text-xs font-bold text-[#1c1917] truncate">{product.distillationType}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#faf8f5] border border-[#a27c2c]/15 text-left">
                    <div className="text-[9px] uppercase tracking-wider text-[#78716c]">Indicative Price</div>
                    <div className="text-xs font-bold text-[#a27c2c]">₹{product.price.toLocaleString('en-IN')}</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-[#57534e] leading-relaxed">
                {product.description}
              </p>

              {/* Master Distiller Seal Quote */}
              <div className="p-4 rounded-xl bg-[#ffffff] border-l-3 border-[#a27c2c] text-xs text-[#57534e] space-y-1 shadow-xs border border-[#a27c2c]/10">
                <div className="text-[10px] uppercase font-bold text-[#a27c2c] tracking-widest">
                  Master Distiller's Tasting Note
                </div>
                <p className="italic leading-relaxed font-cormorant text-sm font-medium text-[#1c1917]">
                  "{product.masterDistillerNotes}"
                </p>
              </div>

              {/* Showcase Action Controls: Stockists, Save to Cellar, Export Notes */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Where to Buy Button */}
                  <button
                    onClick={() => {
                      if (onOpenStockists) {
                        onOpenStockists(product.name);
                        onClose();
                      }
                    }}
                    className="flex-1 py-3.5 px-6 rounded-xl bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-xl hover:shadow-[#a27c2c]/30 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MapPin className="w-4 h-4 text-white" />
                    <span>Find Stockists & Pouring Lounges</span>
                  </button>

                  {/* Save to Notebook Button */}
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`py-3.5 px-5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-xs ${
                      isWishlisted
                        ? 'bg-amber-50 border-[#a27c2c] text-[#846117]'
                        : 'bg-[#ffffff] border-[#a27c2c]/30 text-[#1c1917] hover:bg-[#faf7f0]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-[#a27c2c]' : 'text-[#78716c]'}`} />
                    <span>{isWishlisted ? 'Saved in Cellar' : 'Save to Cellar'}</span>
                  </button>
                </div>

                {/* Secondary Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                  <button
                    onClick={handleCopyNotes}
                    className="inline-flex items-center gap-1.5 text-[#846117] hover:text-[#1c1917] font-semibold cursor-pointer py-1"
                  >
                    {copiedTastingNotes ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Tasting Notes Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#a27c2c]" />
                        <span>Copy Sensory Tasting Ledger</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:cellar@stspspirits.in?subject=Sommelier Masterclass Enquiry: ${encodeURIComponent(product.name)}&body=Hello STSP Distillers,%0D%0A%0D%0AI would like to inquire about private tasting sessions and availability for ${encodeURIComponent(product.name)} (Batch ${product.batchNumber}).`}
                    className="inline-flex items-center gap-1.5 text-[#a27c2c] hover:underline font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Private Cask / Masterclass Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Sensory & Pairing Tabs */}
          <div className="border-t border-[#a27c2c]/15 pt-8">
            <div className="flex items-center gap-2 border-b border-[#a27c2c]/15 pb-3 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('sensory')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'sensory'
                    ? 'bg-[#f4efe4] text-[#846117] border border-[#a27c2c]/40'
                    : 'text-[#78716c] hover:text-[#1c1917]'
                }`}
              >
                Sensory Profile & Nose
              </button>
              <button
                onClick={() => setActiveTab('botanicals')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'botanicals'
                    ? 'bg-[#f4efe4] text-[#846117] border border-[#a27c2c]/40'
                    : 'text-[#78716c] hover:text-[#1c1917]'
                }`}
              >
                Terroir Botanicals & Ingredients
              </button>
              <button
                onClick={() => setActiveTab('cocktail')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'cocktail'
                    ? 'bg-[#f4efe4] text-[#846117] border border-[#a27c2c]/40'
                    : 'text-[#78716c] hover:text-[#1c1917]'
                }`}
              >
                Signature Cocktail & Serving Ritual
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'bg-[#f4efe4] text-[#846117] border border-[#a27c2c]/40'
                    : 'text-[#78716c] hover:text-[#1c1917]'
                }`}
              >
                Connoisseur Reviews ({reviewsList.length})
              </button>
            </div>

            {/* Tab 1: Sensory Profile */}
            {activeTab === 'sensory' && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#a27c2c]/15 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-[#a27c2c] text-xs font-bold uppercase tracking-wider">
                    <Droplets className="w-4 h-4" /> The Nose (Aroma)
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#57534e]">
                    {product.tastingProfile.nose.map((n, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a27c2c]" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#a27c2c]/15 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-[#a27c2c] text-xs font-bold uppercase tracking-wider">
                    <Flame className="w-4 h-4" /> The Palate (Taste)
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#57534e]">
                    {product.tastingProfile.palate.map((p, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a27c2c]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#a27c2c]/15 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-[#a27c2c] text-xs font-bold uppercase tracking-wider">
                    <Wine className="w-4 h-4" /> The Finish (Linger)
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#57534e]">
                    {product.tastingProfile.finish.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a27c2c]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 2: Botanicals & Ingredients */}
            {activeTab === 'botanicals' && (
              <div className="pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {product.botanicalsOrIngredients.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#ffffff] border border-[#a27c2c]/15 flex items-center gap-3 shadow-xs">
                      <Sparkles className="w-4 h-4 text-[#a27c2c] shrink-0" />
                      <span className="text-xs text-[#1c1917] font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-[#ffffff] rounded-xl text-xs text-[#57534e] leading-relaxed border border-[#a27c2c]/15 shadow-xs">
                  <strong className="text-[#1c1917]">Serving Ritual: </strong>
                  {product.servingSuggestion}
                </div>
              </div>
            )}

            {/* Tab 3: Cocktail Pairing */}
            {activeTab === 'cocktail' && (
              <div className="pt-6 bg-[#ffffff] p-6 rounded-2xl border border-[#a27c2c]/20 space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#a27c2c] tracking-widest">
                      Distillery Signature Pour
                    </span>
                    <h3 className="text-lg font-serif-luxury font-bold text-[#1c1917]">
                      {product.suggestedCocktail.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  {product.suggestedCocktail.description}
                </p>
              </div>
            )}

            {/* Tab 4: Connoisseur Reviews & Submission */}
            {activeTab === 'reviews' && (
              <div className="pt-6 space-y-6">
                {/* Review Form */}
                <form onSubmit={handleAddReview} className="bg-[#ffffff] p-5 rounded-2xl border border-[#a27c2c]/15 space-y-4 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#a27c2c]">
                    Leave a Tasting Review
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Full Name (e.g. Vikram R.)"
                      value={userReviewAuthor}
                      onChange={(e) => setUserReviewAuthor(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-[#a27c2c]/20 rounded-xl px-3 py-2 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-[#a27c2c]"
                      required
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#78716c]">Rating:</span>
                      <select
                        value={userReviewRating}
                        onChange={(e) => setUserReviewRating(Number(e.target.value))}
                        className="bg-[#faf8f5] border border-[#a27c2c]/20 rounded-xl px-3 py-2 text-xs text-[#846117] font-semibold focus:outline-none"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5/5 Exceptional)</option>
                        <option value={4}>⭐⭐⭐⭐ (4/5 Great Dram)</option>
                        <option value={3}>⭐⭐⭐ (3/5 Good)</option>
                      </select>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Share your tasting notes, aroma impressions, or pairing feedback..."
                    value={userReviewComment}
                    onChange={(e) => setUserReviewComment(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-[#a27c2c]/20 rounded-xl p-3 text-xs text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:border-[#a27c2c]"
                    required
                  />
                  <div className="flex items-center justify-between">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#a27c2c] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#b88c34] transition-colors cursor-pointer shadow-sm"
                    >
                      Post Connoisseur Review
                    </button>
                    {reviewSuccess && (
                      <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Review submitted successfully!
                      </span>
                    )}
                  </div>
                </form>

                {/* Existing Reviews List */}
                <div className="space-y-3">
                  {reviewsList.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-[#ffffff] border border-[#a27c2c]/15 space-y-2 shadow-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#1c1917]">{rev.author}</span>
                          <span className="text-[10px] text-[#78716c]">({rev.location})</span>
                          {rev.verified && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-200">
                              Verified Connoisseur
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#a8a29e]">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#a27c2c]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-[#57534e] leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
