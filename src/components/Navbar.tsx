import React, { useState, useEffect } from 'react';
import {
  Heart,
  Search,
  Menu,
  X,
  MapPin,
  Sparkles,
  BookOpen,
  Award,
  Flame,
  Wine,
  Building,
  Compass
} from 'lucide-react';
import { INDIAN_STATES_COMPLIANCE } from '../data/compliance';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  savedCount: number;
  openNotebook: () => void;
  openLocator: () => void;
  openSearch: () => void;
  openAgeModal: () => void;
  userState: string;
  onSelectCategory?: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  openNotebook,
  openLocator,
  openSearch,
  openAgeModal,
  userState,
  onSelectCategory
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spiritDropdownOpen, setSpiritDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stateInfo = INDIAN_STATES_COMPLIANCE[userState] || INDIAN_STATES_COMPLIANCE['Karnataka'];

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'The Portfolio', hasDropdown: true },
    { id: 'stockists', label: 'Where to Buy' },
    { id: 'story', label: 'Distillation Heritage' },
    { id: 'journal', label: 'Cocktail Journal' },
    { id: 'awards', label: 'Accolades' },
    { id: 'compliance', label: 'Excise Compliance' },
  ];

  const spiritCategories = [
    { name: 'All Spirits', icon: Wine },
    { name: 'Single Malt Whisky', icon: Flame },
    { name: 'Botanical Craft Gin', icon: Sparkles },
    { name: 'Heritage Aged Rum', icon: Wine },
    { name: 'Himalayan Glacial Vodka', icon: Sparkles },
    { name: 'Deccan Vintage Brandy', icon: Wine },
    { name: 'Limited Reserve Decanters', icon: Award },
  ];

  const handleNavClick = (tabId: string) => {
    if (tabId === 'stockists') {
      openLocator();
      setMobileMenuOpen(false);
      return;
    }
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setSpiritDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (catName: string) => {
    setActiveTab('shop');
    if (onSelectCategory) {
      if (catName === 'All Spirits') onSelectCategory('All');
      else if (catName.includes('Whisky')) onSelectCategory('Whisky');
      else if (catName.includes('Gin')) onSelectCategory('Gin');
      else if (catName.includes('Rum')) onSelectCategory('Rum');
      else if (catName.includes('Vodka')) onSelectCategory('Vodka');
      else if (catName.includes('Brandy')) onSelectCategory('Brandy');
      else if (catName.includes('Limited')) onSelectCategory('Limited Edition');
    }
    setSpiritDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#ffffff]/95 backdrop-blur-md border-b border-[#a27c2c]/20 py-3 shadow-md shadow-black/5'
          : 'bg-gradient-to-b from-[#ffffff]/90 via-[#ffffff]/70 to-transparent py-4.5 border-b border-[#a27c2c]/10'
      }`}
    >
      {/* Top micro announcement bar */}
      <div className="hidden lg:flex items-center justify-between max-w-10xl mx-auto px-6 pb-2 text-[11px] text-[#6b645c] border-b border-[#a27c2c]/15 mb-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[#a27c2c] font-semibold">
            <Sparkles className="w-3 h-3 text-[#a27c2c]" /> Handcrafted in India with Himalayan Glacier Waters
          </span>
          <span className="text-[#d8d0c2]">•</span>
          <span>Compliant with State Excise Regulations 2026</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={openAgeModal}
            className="flex items-center gap-1.5 text-xs text-[#1c1917] hover:text-[#a27c2c] transition-colors cursor-pointer bg-[#f7f4ee] px-2.5 py-0.5 rounded-full border border-[#a27c2c]/30 shadow-xs"
          >
            <MapPin className="w-3 h-3 text-[#a27c2c]" />
            <span>Region: <strong className="text-[#a27c2c]">{userState} ({stateInfo.minAge}+)</strong></span>
            <span className="text-[10px] text-[#785818] underline ml-1">Change</span>
          </button>
          <span className="text-[#d8d0c2]">•</span>
          <span>Master Sommelier Desk: 1800-STSP-SPIRIT</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Mobile Menu Trigger & Main Links */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#1c1917] hover:text-[#a27c2c] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo & Crest */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group text-left"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f8f5ee] to-[#ece5d8] border border-[#a27c2c]/50 flex items-center justify-center shadow-sm group-hover:border-[#a27c2c] transition-all">
              <span className="font-serif-luxury text-base font-bold gold-gradient-text tracking-widest">
                ST
              </span>
            </div>
            <div>
              <div className="font-serif-luxury text-lg sm:text-xl font-bold tracking-[0.18em] text-[#1c1917] group-hover:text-[#a27c2c] transition-colors flex items-center gap-1.5">
                STSP <span className="gold-gradient-text">SPIRITS</span>
              </div>
              <div className="text-[9px] tracking-[0.35em] text-[#78716c] font-semibold uppercase -mt-0.5">
                India • Master Distillers
              </div>
            </div>
          </button>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <div key={link.id} className="relative group">
              <button
                onClick={() => handleNavClick(link.id)}
                onMouseEnter={() => link.hasDropdown && setSpiritDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-200 cursor-pointer flex items-center gap-1 ${
                  activeTab === link.id
                    ? 'text-[#a27c2c] bg-[#f4efe4] border border-[#a27c2c]/40 shadow-xs'
                    : 'text-[#44403c] hover:text-[#1c1917] hover:bg-[#f5f1e8]'
                }`}
              >
                {link.label}
              </button>

              {/* Dropdown Menu for Spirits */}
              {link.hasDropdown && spiritDropdownOpen && (
                <div
                  onMouseEnter={() => setSpiritDropdownOpen(true)}
                  onMouseLeave={() => setSpiritDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-64 bg-[#ffffff] border border-[#a27c2c]/30 rounded-xl p-2 shadow-2xl backdrop-blur-xl z-50 animate-fadeIn"
                >
                  <div className="text-[10px] uppercase font-bold text-[#a27c2c] px-3 py-1.5 tracking-wider border-b border-[#a27c2c]/15">
                    Curated Spirit Portfolio
                  </div>
                  <div className="py-1">
                    {spiritCategories.map((cat, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleCategorySelect(cat.name)}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#292524] hover:text-[#a27c2c] hover:bg-[#fbf8f2] transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <cat.icon className="w-3.5 h-3.5 text-[#a27c2c]" />
                          {cat.name}
                        </span>
                        <span className="text-[10px] text-[#a8a29e]">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right: Actions (Search, State Badge on Mobile, Cellar Notebook, Where to Buy) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Trigger */}
          <button
            onClick={openSearch}
            className="p-2.5 rounded-full text-[#57534e] hover:text-[#a27c2c] hover:bg-[#f4efe4] border border-transparent hover:border-[#a27c2c]/25 transition-all cursor-pointer"
            aria-label="Search spirits"
            title="Search Spirits Portfolio"
          >
            <Search className="w-4.5 h-4.5" />
          </button>

          {/* Cellar Notebook (Saved Expressions) */}
          <button
            onClick={openNotebook}
            className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-[#faf7f0] hover:bg-[#f4efe4] border border-[#a27c2c]/25 text-[#1c1917] hover:text-[#a27c2c] transition-all cursor-pointer shadow-xs"
            aria-label="View Cellar Notebook"
            title="Cellar Tasting Notebook"
          >
            <BookOpen className="w-4 h-4 text-[#a27c2c]" />
            <span className="hidden sm:inline text-xs font-semibold">Tasting Ledger</span>
            {savedCount > 0 && (
              <span className="w-4.5 h-4.5 rounded-full bg-[#a27c2c] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                {savedCount}
              </span>
            )}
          </button>

          {/* Where to Buy Button */}
          <button
            onClick={openLocator}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#a27c2c] hover:bg-[#b88c34] text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm hover:shadow-[#a27c2c]/25 active:scale-95"
          >
            <MapPin className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Where to Buy</span>
            <span className="sm:hidden">Stockists</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bg-[#ffffff]/98 border-b border-[#a27c2c]/30 shadow-2xl p-5 backdrop-blur-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium uppercase tracking-wider transition-colors flex items-center justify-between ${
                  activeTab === link.id
                    ? 'bg-[#f4efe4] text-[#a27c2c] border border-[#a27c2c]/40 font-semibold'
                    : 'text-[#292524] hover:bg-[#faf7f0]'
                }`}
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#a8a29e]">→</span>
              </button>
            ))}

            {/* Mobile Category Quick Links */}
            <div className="pt-3 mt-2 border-t border-[#a27c2c]/15">
              <div className="text-xs font-bold text-[#a27c2c] uppercase tracking-wider mb-2 px-2">
                Filter By Spirits Category
              </div>
              <div className="grid grid-cols-2 gap-2">
                {spiritCategories.slice(1).map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCategorySelect(cat.name)}
                    className="p-2.5 rounded-lg bg-[#faf7f0] border border-[#a27c2c]/20 text-left text-xs text-[#44403c] hover:text-[#a27c2c] hover:border-[#a27c2c]/50 flex items-center gap-2"
                  >
                    <cat.icon className="w-3.5 h-3.5 text-[#a27c2c] shrink-0" />
                    <span className="truncate">{cat.name.replace('STSP ', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile State verification switcher */}
            <div className="pt-4 mt-2 border-t border-[#a27c2c]/15 flex items-center justify-between text-xs text-[#78716c] px-2">
              <span>Region: <strong className="text-[#a27c2c]">{userState} ({stateInfo.minAge}+)</strong></span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAgeModal();
                }}
                className="text-[#a27c2c] underline text-xs font-semibold"
              >
                Change State
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
