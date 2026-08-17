/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data/products';
import { Product, SpiritCategory } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalogue } from './components/ProductCatalogue';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DistillationStory } from './components/DistillationStory';
import { CocktailJournal } from './components/CocktailJournal';
import { AwardsSection } from './components/AwardsSection';
import { StateExciseChecker } from './components/StateExciseChecker';
import { StockistsSection } from './components/StockistsSection';
import { ConnoisseursClub } from './components/ConnoisseursClub';
import { CellarNotebookDrawer } from './components/CellarNotebookDrawer';
import { RetailerLocatorModal } from './components/RetailerLocatorModal';
import { SearchModal } from './components/SearchModal';
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { Footer } from './components/Footer';

export default function App() {
  // Global View Navigation: 'home' | 'shop' | 'story' | 'journal' | 'awards' | 'compliance' | 'stockists'
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<SpiritCategory>('All');

  // State Jurisdiction & Age Verification
  const [userState, setUserState] = useState<string>('Karnataka');
  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(false);
  const [showAgeModal, setShowAgeModal] = useState<boolean>(false);

  // Cellar Tasting Notebook (Saved Expressions)
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('stsp_cellar_saved');
      return saved ? JSON.parse(saved) : ['stsp-solan-single-malt-sherry', 'stsp-nilgiri-botanical-gin'];
    } catch {
      return ['stsp-solan-single-malt-sherry', 'stsp-nilgiri-botanical-gin'];
    }
  });
  const [isNotebookOpen, setIsNotebookOpen] = useState<boolean>(false);

  // Retailer / Stockist Locator Modal
  const [isLocatorOpen, setIsLocatorOpen] = useState<boolean>(false);
  const [locatorInitialSpirit, setLocatorInitialSpirit] = useState<string | undefined>(undefined);

  // Search Modal State
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Active Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);

  // Toast Notification for User Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save cellar changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('stsp_cellar_saved', JSON.stringify(savedProductIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedProductIds]);

  // Check age verification on initial mount
  useEffect(() => {
    const verifiedStatus = localStorage.getItem('stsp_age_verified');
    const savedState = localStorage.getItem('stsp_user_state');
    if (savedState) setUserState(savedState);
    if (!verifiedStatus) {
      setShowAgeModal(true);
    } else {
      setIsAgeVerified(true);
    }
  }, []);

  // Keyboard shortcut for search (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsNotebookOpen(false);
        setIsLocatorOpen(false);
        setIsSearchOpen(false);
        setIsProductModalOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAgeVerified = (state: string) => {
    setUserState(state);
    setIsAgeVerified(true);
    setShowAgeModal(false);
    localStorage.setItem('stsp_age_verified', 'true');
    localStorage.setItem('stsp_user_state', state);
    showToast(`Welcome to STSP Spirits. Region set to ${state}.`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Save to Cellar Notebook
  const handleToggleSaveProduct = (product: Product) => {
    if (savedProductIds.includes(product.id)) {
      setSavedProductIds((prev) => prev.filter((id) => id !== product.id));
      showToast(`Removed "${product.name}" from your Tasting Ledger.`);
    } else {
      setSavedProductIds((prev) => [...prev, product.id]);
      showToast(`Saved "${product.name}" to your Cellar Notebook.`);
    }
  };

  const savedProducts = PRODUCTS.filter((p) => savedProductIds.includes(p.id));

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleOpenStockists = (spiritName?: string) => {
    setLocatorInitialSpirit(spiritName);
    setIsLocatorOpen(true);
  };

  const handleShopSpiritFromJournal = (category: SpiritCategory) => {
    setSelectedCategory(category);
    setActiveTab('shop');
    const el = document.getElementById('spirits-catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1c1917] flex flex-col justify-between selection:bg-[#c49a45] selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-[#ffffff] border border-[#a27c2c]/40 text-[#1c1917] text-xs font-semibold rounded-2xl shadow-2xl flex items-center gap-2 animate-fadeIn backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#a27c2c] animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Luxury Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedProductIds.length}
        openNotebook={() => setIsNotebookOpen(true)}
        openLocator={() => handleOpenStockists()}
        openSearch={() => setIsSearchOpen(true)}
        openAgeModal={() => setShowAgeModal(true)}
        userState={userState}
        onSelectCategory={(cat) => setSelectedCategory(cat as SpiritCategory)}
      />

      {/* Dynamic Main Body Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* Cinematic Hero Showcase */}
            <HeroSection
              featuredProducts={PRODUCTS}
              onExploreClick={() => {
                const el = document.getElementById('spirits-catalogue');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else setActiveTab('shop');
              }}
              onStoryClick={() => setActiveTab('story')}
              onProductClick={handleOpenProduct}
              onOpenStockists={handleOpenStockists}
              userState={userState}
            />

            {/* Product Showcase Catalogue */}
            <ProductCatalogue
              products={PRODUCTS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onQuickView={handleOpenProduct}
              onLocateSpirit={handleOpenStockists}
              wishlistIds={savedProductIds}
              onToggleWishlist={handleToggleSaveProduct}
            />

            {/* Where to Experience & Buy Section */}
            <StockistsSection
              onOpenLocatorModal={handleOpenStockists}
              userState={userState}
            />

            {/* Distillation Story Section */}
            <DistillationStory />

            {/* Mixology & Cocktail Journal */}
            <CocktailJournal onShopSpirit={handleShopSpiritFromJournal} />

            {/* Global Awards & Accolades */}
            <AwardsSection />

            {/* State Delivery & Excise Checker */}
            <StateExciseChecker
              currentCityState={userState}
              onStateSelect={(st) => {
                setUserState(st);
                localStorage.setItem('stsp_user_state', st);
                showToast(`Jurisdiction updated to ${st}.`);
              }}
            />

            {/* Connoisseurs Guild */}
            <ConnoisseursClub />
          </>
        )}

        {activeTab === 'shop' && (
          <div className="pt-24 pb-12">
            <ProductCatalogue
              products={PRODUCTS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onQuickView={handleOpenProduct}
              onLocateSpirit={handleOpenStockists}
              wishlistIds={savedProductIds}
              onToggleWishlist={handleToggleSaveProduct}
            />
          </div>
        )}

        {activeTab === 'stockists' && (
          <div className="pt-24 pb-12">
            <StockistsSection
              onOpenLocatorModal={handleOpenStockists}
              userState={userState}
            />
          </div>
        )}

        {activeTab === 'story' && (
          <div className="pt-20">
            <DistillationStory />
            <AwardsSection />
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="pt-20">
            <CocktailJournal onShopSpirit={handleShopSpiritFromJournal} />
          </div>
        )}

        {activeTab === 'awards' && (
          <div className="pt-20">
            <AwardsSection />
            <DistillationStory />
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="pt-20">
            <StateExciseChecker
              currentCityState={userState}
              onStateSelect={(st) => {
                setUserState(st);
                localStorage.setItem('stsp_user_state', st);
                showToast(`Jurisdiction updated to ${st}.`);
              }}
            />
          </div>
        )}
      </main>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        isWishlisted={selectedProduct ? savedProductIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleSaveProduct}
        onOpenStockists={handleOpenStockists}
        userState={userState}
      />

      {/* Cellar Tasting Notebook Drawer */}
      <CellarNotebookDrawer
        isOpen={isNotebookOpen}
        onClose={() => setIsNotebookOpen(false)}
        savedProducts={savedProducts}
        onRemoveProduct={handleToggleSaveProduct}
        onQuickView={handleOpenProduct}
        onOpenStockists={handleOpenStockists}
      />

      {/* Retailer & Stockists Locator Modal */}
      <RetailerLocatorModal
        isOpen={isLocatorOpen}
        onClose={() => setIsLocatorOpen(false)}
        initialSpirit={locatorInitialSpirit}
        userState={userState}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={handleOpenProduct}
      />

      {/* Mandatory Age & Jurisdiction Modal */}
      <AgeVerificationModal
        isOpen={showAgeModal}
        onVerified={handleAgeVerified}
        currentState={userState}
      />

      {/* Luxury Footer with Statutory Health Notices */}
      <Footer
        onNavClick={(tab) => {
          if (tab === 'stockists') {
            handleOpenStockists();
            return;
          }
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        openAgeModal={() => setShowAgeModal(true)}
      />

    </div>
  );
}
