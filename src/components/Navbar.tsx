/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, Heart, ShoppingBag, Radio } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
}: NavbarProps) {
  const tabs = [
    { id: "explorer", label: "MAP EXPLORER" },
    { id: "gallery", label: "COLLECTOR GALLERY" },
    { id: "marketplace", label: "MARKETPLACE" },
    { id: "creator", label: "CUSTOM CREATOR" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#222222] bg-[#121212]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Banner with stylized classic bold C */}
        <div
          onClick={() => setCurrentTab("explorer")}
          className="flex cursor-pointer items-center gap-3 group interactive-hover"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-sm bg-neon-aqua text-charcoal font-black text-xl shadow-[0_0_12px_rgba(0,245,212,0.3)] transition-transform duration-300 group-hover:scale-105">
            C
          </div>
          <div>
            <span className="font-pixel text-[10px] tracking-widest text-[#888] block">
              CARTOON
            </span>
            <span className="font-sans font-black text-sm tracking-tight text-soft-white group-hover:text-neon-aqua transition-colors uppercase">
              Universe
            </span>
          </div>
        </div>

        {/* Navigation Elements */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`transition-all duration-300 font-sans tracking-widest border-b uppercase ${
                  isActive
                    ? "neon-text text-neon-aqua font-bold border-neon-aqua/50 pb-0.5"
                    : "text-soft-white opacity-60 hover:opacity-100 hover:text-neon-aqua border-transparent"
                }`}
              >
                {tab.label.replace("COLLECTOR ", "").replace("MAP ", "").replace("CUSTOM ", "")}
              </button>
            );
          })}
        </nav>

        {/* Action Widgets - Cart, Wishlist, Status Badge */}
        <div className="flex items-center gap-5">
          {/* Join Collector's Club Theme Element */}
          <button 
            onClick={() => setCurrentTab("marketplace")}
            className="hidden lg:block px-4 py-1.5 border border-[#00F5D4] text-[#00F5D4] text-[10px] font-bold uppercase tracking-tighter hover:bg-[#00F5D4]/10 transition-colors cursor-pointer"
          >
            Join Collector's Club
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 text-gray-400 hover:text-neon-aqua hover:bg-[#1a1a1a] rounded-lg border border-transparent hover:border-[#333] transition-all duration-200"
            aria-label="View Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neon-aqua text-[9px] font-bold text-[#121212] font-pixel">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-gray-400 hover:text-neon-aqua hover:bg-[#1a1a1a] rounded-lg border border-transparent hover:border-[#333] transition-all duration-200"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-soft-white text-[9px] font-bold text-[#121212] font-pixel animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation rail at bottom of navbar */}
      <div className="flex md:hidden border-t border-[#1f1f1f] justify-around bg-[#121212]/95 py-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`text-[9px] font-pixel tracking-wider px-2 py-1.5 rounded transition ${
                isActive ? "text-neon-aqua bg-neon-aqua/5 font-semibold" : "text-[#777] hover:text-white"
              }`}
            >
              {tab.label.split(" ")[0]}
            </button>
          );
        })}
      </div>
    </header>
  );
}
