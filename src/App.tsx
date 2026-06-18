/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Cartoon, Character, CustomPoster, CartItem } from "./types";
import { CARTOONS } from "./data";

// Component imports
import CustomCursor from "./components/CustomCursor";
import Crosshair from "./components/Crosshair";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UniverseExplorer from "./components/UniverseExplorer";
import PosterGallery from "./components/PosterGallery";
import CartoonDetail from "./components/CartoonDetail";
import CharacterDetailModal from "./components/CharacterDetailModal";
import CollectiblesMarket from "./components/CollectiblesMarket";
import CustomPosterCreator from "./components/CustomPosterCreator";
import CartWishlistModal from "./components/CartWishlistModal";

import { Sparkles, HelpCircle, Star, Palette } from "lucide-react";

export default function App() {
  // Navigation & detailed state managers
  const [currentTab, setCurrentTab] = useState<string>("explorer");
  const [selectedCartoon, setSelectedCartoon] = useState<Cartoon | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  // Cart & Wishlist storage arrays loaded from localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("cpu_cart_items");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("cpu_wishlist_ids");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal open controls
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("cpu_cart_items", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("cpu_wishlist_ids", JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // Wishlist addition toggle trigger
  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Add collectible product item to cart
  const handleAddToCart = (product: {
    id: string;
    productName: string;
    image: string;
    price: number;
    category: string;
  }) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          productName: product.productName,
          image: product.image,
          price: product.price,
          quantity: 1,
          category: product.category,
        },
      ];
    });
    // Auto launch visual bag notification
    setIsCartOpen(true);
  };

  // Add compiled custom-made poster item to cart
  const handleAddCustomPosterToCart = (customPoster: CustomPoster) => {
    const customCartItem: CartItem = {
      id: customPoster.id,
      productName: `Custom Poster: ${customPoster.cartoonName}`,
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=400&fit=crop&q=80", // Premium glowing fallback background representation
      price: customPoster.price,
      quantity: 1,
      category: "Posters",
      isCustom: true,
      customDetails: customPoster,
    };

    setCartItems((prev) => [...prev, customCartItem]);
    setIsCartOpen(true);
  };

  // Cart Qty Adjusters
  const handleUpdateCartQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-charcoal text-soft-white flex flex-col relative select-none">
      {/* Background celestial cartoon star particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_80%,transparent_100%)]">
        <div className="absolute top-[12%] left-[8%] text-[#00F5D4]/13 text-xl animate-pulse font-pixel">★</div>
        <div className="absolute top-[28%] right-[12%] text-white/5 text-lg font-pixel animate-ping">✦</div>
        <div className="absolute top-[68%] left-[15%] text-[#00F5D4]/8 text-2xl font-pixel">★</div>
        <div className="absolute bottom-[20%] right-[8%] text-white/10 text-xl font-pixel animate-pulse">✦</div>
        <div className="absolute bottom-[40%] left-[45%] text-[#00F5D4]/5 text-3xl font-pixel animate-bounce">★</div>
      </div>

      {/* Custom Mouse Cursor particle wrapper */}
      <CustomCursor />
      <Crosshair color="#00F5D4" />

      {/* Header Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // When switching tabs, clean any sub-detailed display stack
          setSelectedCartoon(null);
        }}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Landing Hero Section: Visible on Main discovery portals to capture premium attention */}
      {currentTab === "explorer" && !selectedCartoon && (
        <Hero
          onExplore={() => {
            // Hot jump to collector gallery view
            setCurrentTab("gallery");
          }}
          on_create={() => {
            // Hot jump to custom designer tab
            setCurrentTab("creator");
          }}
        />
      )}

      {/* Primary Orchestration Viewport Body wrapper */}
      <main className="flex-1 z-10 relative">
        {/* State A: Show specific Selected Cartoon Character portal */}
        {selectedCartoon ? (
          <CartoonDetail
            cartoon={selectedCartoon}
            onBack={() => setSelectedCartoon(null)}
            onSelectCharacter={(character) => setSelectedCharacter(character)}
          />
        ) : (
          <>
            {/* State B: Regular Navigated Tab panel selectors */}
            {currentTab === "explorer" && (
              <UniverseExplorer
                onSelectCartoon={(cartoon) => setSelectedCartoon(cartoon)}
              />
            )}

            {currentTab === "gallery" && (
              <PosterGallery
                onSelectCartoon={(cartoon) => setSelectedCartoon(cartoon)}
                on_toggle_wishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {currentTab === "marketplace" && (
              <CollectiblesMarket
                on_add_to_cart={handleAddToCart}
                on_toggle_wishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {currentTab === "creator" && (
              <CustomPosterCreator
                on_add_custom_to_cart={handleAddCustomPosterToCart}
              />
            )}
          </>
        )}
      </main>

      {/* Footer segment */}
      <footer className="border-t border-[#1c1c1c] bg-[#0c0d10] py-10 z-10 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-pixel text-[10px] text-neon-aqua tracking-widest block mb-1">
              CARTOON POSTER UNIVERSE — HUB
            </span>
            <p className="text-[11px] text-gray-500 font-sans leading-normal">
              Every Cartoon. Every Character. One Universe. Crafting high-fidelity nostalgic collectors spaces worldwide.
            </p>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-pixel text-[#555]">
            <span className="hover:text-neon-aqua cursor-pointer">TEMPORAL PROTOCOLS</span>
            <span className="hover:text-neon-aqua cursor-pointer">SECURE TRANSMISSION</span>
            <span className="hover:text-neon-aqua cursor-pointer">CRAFTED © 2026</span>
          </div>
        </div>
      </footer>

      {/* Global Interactive Overlay Sheets */}

      {/* 1. Character Detail modal sheet */}
      <CharacterDetailModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
        onSelectCharacter={(char) => setSelectedCharacter(char)}
      />

      {/* 2. Cart & Dispatch modal shelf */}
      <CartWishlistModal
        isOpen={isCartOpen}
        type="cart"
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        onRemoveItem={handleRemoveCartItem}
        onUpdateQty={handleUpdateCartQty}
        onClearCart={handleClearCart}
        onMoveToCart={handleAddToCart}
        on_remove_wishlist={handleToggleWishlist}
      />

      {/* 3. Wishlist details modal shelf */}
      <CartWishlistModal
        isOpen={isWishlistOpen}
        type="wishlist"
        onClose={() => setIsWishlistOpen(false)}
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        onRemoveItem={handleRemoveCartItem}
        onUpdateQty={handleUpdateCartQty}
        onClearCart={handleClearCart}
        onMoveToCart={handleAddToCart}
        on_remove_wishlist={handleToggleWishlist}
      />
    </div>
  );
}

