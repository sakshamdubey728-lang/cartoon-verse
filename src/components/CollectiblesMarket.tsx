/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { COLLECTIBLES } from "../data";
import { Collectible, Review } from "../types";
import { Search, Heart, ShoppingBag, Star, UserCheck, MessageSquarePlus, Tag, PlusCircle } from "lucide-react";

interface CollectiblesMarketProps {
  on_add_to_cart: (product: {
    id: string;
    productName: string;
    image: string;
    price: number;
    category: string;
  }) => void;
  on_toggle_wishlist: (id: string) => void;
  wishlistIds: string[];
}

export default function CollectiblesMarket({
  on_add_to_cart,
  on_toggle_wishlist,
  wishlistIds,
}: CollectiblesMarketProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [activeDetailProduct, setActiveDetailProduct] = useState<Collectible | null>(COLLECTIBLES[0]);
  
  // Custom new review inputs
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const categories = ["All", "Posters", "Figurines", "Action Figures", "Wall Art", "Stickers", "Custom Frames"];

  // Filter items match
  const filteredProducts = COLLECTIBLES.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle fake review submissions dynamically to keep data state fully alive
  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment || !activeDetailProduct) return;

    const newReview: Review = {
      id: `m-rev-${Date.now()}`,
      username: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    // Update active product's reviews in-memory for live display
    activeDetailProduct.reviews = [newReview, ...activeDetailProduct.reviews];
    
    // Recalculate average rating
    const totalScore = activeDetailProduct.reviews.reduce((sum, r) => sum + r.rating, 0);
    activeDetailProduct.rating = Number((totalScore / activeDetailProduct.reviews.length).toFixed(1));
    activeDetailProduct.ratingCount += 1;

    // Reset inputs
    setReviewName("");
    setReviewRating(5);
    setReviewComment("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Marketplace Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#222222] pb-6 mb-8 gap-4">
        <div>
          <span className="text-pixel text-xs text-neon-aqua font-bold tracking-widest block">
            INDEX // 04 RARITIES & GEAR
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-black text-soft-white mt-1 uppercase tracking-tight">
            Collectibles Marketplace
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-lg font-sans font-light leading-relaxed">
            Score limited-edition figurines, Action pack statues, glowing framing options, and high-res posters from authentic sources.
          </p>
        </div>

        {/* Search tool block */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#666]" />
          <input
            type="text"
            placeholder="Search merchandise catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#161616] border border-[#2d2d2d] rounded-lg pl-9 pr-4 py-2.5 text-xs text-soft-white placeholder:text-[#555] focus:outline-none focus:border-neon-aqua font-sans"
          />
        </div>
      </div>

      {/* Categories scroll navigator rails */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs font-pixel tracking-wider border rounded whitespace-nowrap transition-all duration-200 cursor-pointer ${
              selectedCategory === cat
                ? "bg-neon-aqua/15 border-neon-aqua text-neon-aqua font-bold shadow-[0_0_15px_rgba(0,245,212,0.15)] scale-105"
                : "bg-[#141414] border-[#252525] text-gray-500 hover:text-white"
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Split grid catalog & details panel layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column side list: Catalog of products */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isHovered = hoveredProduct === product.id;

            return (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                onClick={() => setActiveDetailProduct(product)}
                className={`relative bg-[#151515] border rounded-xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  activeDetailProduct?.id === product.id
                    ? "border-neon-aqua bg-neon-aqua/[0.02]"
                    : "border-[#242424] hover:border-[#444]"
                }`}
              >
                {/* Media frame block */}
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#181818]">
                    <img
                      src={product.image}
                      alt={product.productName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />

                    {/* Stock Warning details */}
                    {product.stock <= 10 && (
                      <span className="absolute top-3 left-3 bg-amber-500 text-charcoal font-pixel font-bold text-[8px] px-2 py-0.5 rounded leading-tight">
                        ONLY {product.stock} LEFT
                      </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        on_toggle_wishlist(product.id);
                      }}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-charcoal/80 border border-[#2d2d2d] text-gray-400 hover:text-neon-aqua hover:border-neon-aqua transition-colors"
                      aria-label="Toggle Wishlist"
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : "text-gray-400"}`}
                      />
                    </button>
                  </div>

                  {/* Core product title stats block */}
                  <div className="p-4">
                    <span className="text-[9px] font-pixel text-neon-aqua uppercase tracking-widest flex items-center gap-1 mb-1">
                      <Tag className="h-2.5 w-2.5" />
                      <span>{product.category}</span>
                    </span>

                    <h4 className="font-sans font-extrabold text-sm text-soft-white uppercase leading-snug line-clamp-2">
                      {product.productName}
                    </h4>

                    {/* Interactive ratings row */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(product.rating) ? "fill-current" : "opacity-30"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-[#666]">
                        ({product.ratingCount})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer buy actions segments */}
                <div className="p-4 pt-0 border-t border-[#1d1d1d]/40 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] text-[#555] font-mono uppercase block">PRICE</span>
                    <span className="text-neon-aqua font-sans font-black text-base">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Direct Add to Cart trigger */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      on_add_to_cart({
                        id: product.id,
                        productName: product.productName,
                        image: product.image,
                        price: product.price,
                        category: product.category,
                      });
                    }}
                    className="flex items-center gap-1 px-3 py-2 rounded bg-neon-aqua text-[#121212] font-pixel font-bold text-[10px] tracking-wider hover:scale-105 transition-transform"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>ADD TO CART</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right column side panel: Selected Product quickview reviews sheet */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <AnimatePresence mode="wait">
            {activeDetailProduct ? (
              <motion.div
                key={activeDetailProduct.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-[#151515] border border-[#2d2d2d] rounded-xl overflow-hidden p-6 space-y-6 shadow-2xl"
              >
                {/* Visual miniature cover overview */}
                <div className="flex gap-4 items-start pb-4 border-b border-[#2b2b2b]">
                  <img
                    src={activeDetailProduct.image}
                    alt={activeDetailProduct.productName}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover rounded bg-charcoal"
                  />
                  <div>
                    <span className="text-[9px] font-pixel text-neon-aqua uppercase tracking-widest block mb-0.5">
                      {activeDetailProduct.category}
                    </span>
                    <h3 className="font-sans font-black text-sm text-soft-white leading-tight uppercase">
                      {activeDetailProduct.productName}
                    </h3>
                    <span className="text-sm font-sans font-black text-neon-aqua block mt-1">
                      ${activeDetailProduct.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Technical Product description detail narrative */}
                <div>
                  <h4 className="text-[10px] font-pixel text-[#555] uppercase tracking-widest mb-1.5">
                    Product Specification
                  </h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {activeDetailProduct.description}
                  </p>
                </div>

                {/* Reviews showcase register log list */}
                <div>
                  <div className="flex items-center justify-between border-b border-[#222] pb-2 mb-3">
                    <h4 className="text-[10px] font-pixel text-[#555] uppercase tracking-widest">
                      Reviews Feed ({activeDetailProduct.reviews.length})
                    </h4>
                    <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      <span>{activeDetailProduct.rating} / 5.0</span>
                    </span>
                  </div>

                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {activeDetailProduct.reviews.length === 0 ? (
                      <p className="text-xs text-[#555] font-pixel italic py-4">
                        NO USER REVIEWS POSTED. BE THE FIRST!
                      </p>
                    ) : (
                      activeDetailProduct.reviews.map((rev) => (
                        <div key={rev.id} className="bg-[#101010] p-3 rounded border border-[#1f1f1f] space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-pixel text-neon-aqua flex items-center gap-1">
                              <UserCheck className="h-3 w-3" />
                              <span>{rev.username}</span>
                            </span>
                            <span className="text-[#555] font-mono">{rev.date}</span>
                          </div>

                          <div className="flex text-amber-400 scale-75 origin-left">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${i < rev.rating ? "fill-current" : "opacity-20"}`}
                              />
                            ))}
                          </div>

                          <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                            {rev.comment}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Interactive Post Review form */}
                <form onSubmit={handleAddReview} className="border-t border-[#222] pt-4 space-y-3">
                  <h4 className="text-[10px] font-pixel text-neon-aqua uppercase tracking-widest flex items-center gap-1.5">
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>Publish Custom Review</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    {/* Review Username handle */}
                    <div>
                      <input
                        type="text"
                        placeholder="Your Handle..."
                        required
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="w-full bg-[#161616] border border-[#2d2d2d] rounded-md px-2.5 py-1.5 text-[10px] text-soft-white focus:outline-none focus:border-neon-aqua font-pixel"
                      />
                    </div>

                    {/* Numeric rating stars select option */}
                    <div>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-[#161616] border border-[#2d2d2d] rounded-md px-2 py-1.5 text-[10px] text-soft-white focus:outline-none focus:border-neon-aqua font-pixel cursor-pointer"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Star)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Star)</option>
                        <option value={3}>⭐⭐⭐ (3 Star)</option>
                        <option value={2}>⭐⭐ (2 Star)</option>
                        <option value={1}>⭐ (1 Star)</option>
                      </select>
                    </div>
                  </div>

                  {/* Comment message text box */}
                  <div>
                    <textarea
                      placeholder="Share your collectible unpacking opinion..."
                      rows={2}
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full bg-[#161616] border border-[#2d2d2d] rounded-md px-2.5 py-1.5 text-[10px] text-soft-white focus:outline-none focus:border-neon-aqua font-sans"
                    />
                  </div>

                  {/* Trigger submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 rounded bg-transparent border border-neon-aqua/50 hover:bg-neon-aqua/5 text-[9px] font-pixel text-neon-aqua py-2 tracking-widest transition-transform duration-200"
                  >
                    <PlusCircle className="h-3 w-3" />
                    <span>SUBMIT OPINION FEED</span>
                  </button>
                </form>
              </motion.div>
            ) : (
              <div className="bg-[#151515] border border-dashed border-[#222] rounded-xl p-10 text-center text-gray-500 font-pixel">
                TAP ANY ITEM IN MARKET RAILS TO LOAD CORRESPONDING SPECIFICATION SHEET
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
