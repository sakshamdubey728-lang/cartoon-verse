/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, CustomPoster, Collectible } from "../types";
import { COLLECTIBLES } from "../data";
import { X, Trash2, ShieldCheck, Truck, ShoppingCart, Sparkles, Send, Gift, PlayCircle } from "lucide-react";

interface CartWishlistModalProps {
  isOpen: boolean;
  type: "cart" | "wishlist";
  onClose: () => void;
  cartItems: CartItem[];
  wishlistIds: string[];
  onRemoveItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  onMoveToCart: (product: { id: string; productName: string; image: string; price: number; category: string }) => void;
  on_remove_wishlist: (id: string) => void;
}

export default function CartWishlistModal({
  isOpen,
  type,
  onClose,
  cartItems,
  wishlistIds,
  onRemoveItem,
  onUpdateQty,
  onClearCart,
  onMoveToCart,
  on_remove_wishlist,
}: CartWishlistModalProps) {
  const [checkoutStep, setCheckoutStep] = useState<"review" | "shipping" | "dispatching" | "ordered">("review");
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [cargoCarrier, setCargoCarrier] = useState("COSMIC STANDARD");
  const [orderProgress, setOrderProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("Initializing Order Proofing");

  if (!isOpen) return null;

  // Calculators
  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Simulated order processing pipeline
  const runSimulatedDispatch = () => {
    if (!customerName || !customerAddress) return;
    setCheckoutStep("dispatching");
    setOrderProgress(5);

    const stages = [
      { pct: 15, msg: "Compiling personalized vector print matrices..." },
      { pct: 40, msg: "Submitting custom files to Giclée printing network..." },
      { pct: 65, msg: "Validating safe transaction with bank secure auth..." },
      { pct: 85, msg: "Generating digital shipment and package tags..." },
      { pct: 100, msg: "Courier cargo carrier assigned!" },
    ];

    stages.forEach((stage, index) => {
      setTimeout(() => {
        setOrderProgress(stage.pct);
        setProgressLabel(stage.msg);
        if (stage.pct === 100) {
          setTimeout(() => {
            setCheckoutStep("ordered");
            onClearCart();
          }, 1200);
        }
      }, (index + 1) * 900);
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-6 sm:px-6">
        {/* Backdrop glass cover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal/95 backdrop-blur-sm"
        />

        {/* Modal Main Board */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          className="relative w-full max-w-2xl rounded-xl border border-[#2d2d2d] bg-[#121212] overflow-hidden shadow-2xl z-10 p-6 max-h-[85vh] overflow-y-auto"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between border-b border-[#222] pb-4 mb-6">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-neon-aqua" />
              <h3 className="font-pixel text-xs text-soft-white uppercase tracking-widest">
                {type === "cart" ? "Shopping Cargo Bag" : "Tracked Wishlist Portal"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-[#666] hover:text-white border border-[#222] bg-[#1a1a1a]"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Type 1: Wishlist panel layout */}
          {type === "wishlist" ? (
            <div className="space-y-4">
              {wishlistIds.length === 0 ? (
                <div className="py-12 text-center text-[#555] font-pixel border border-dashed border-[#222] rounded-xl">
                  WISHLIST MATRIX IS CURRENTLY VACANT
                </div>
              ) : (
                <div className="space-y-3">
                  {wishlistIds.map((id) => {
                    // Try to find if it matches a collectible
                    const matchedCollectible = COLLECTIBLES.find((c) => c.id === id);
                    if (!matchedCollectible) return null;

                    return (
                      <div
                        key={matchedCollectible.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-[#161616] border border-[#222] gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={matchedCollectible.image}
                            alt={matchedCollectible.productName}
                            referrerPolicy="no-referrer"
                            className="h-12 w-12 object-cover rounded bg-charcoal"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-soft-white uppercase truncate max-w-[220px]">
                              {matchedCollectible.productName}
                            </h4>
                            <span className="text-[10px] font-pixel text-neon-aqua">
                              ${matchedCollectible.price.toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              onMoveToCart({
                                id: matchedCollectible.id,
                                productName: matchedCollectible.productName,
                                image: matchedCollectible.image,
                                price: matchedCollectible.price,
                                category: matchedCollectible.category,
                              });
                              on_remove_wishlist(matchedCollectible.id);
                            }}
                            className="px-3 py-1.5 rounded bg-neon-aqua text-[#121212] font-pixel text-[9px] bold hover:scale-105 transition"
                          >
                            MOVE TO BAG
                          </button>
                          <button
                            onClick={() => on_remove_wishlist(matchedCollectible.id)}
                            className="p-1.5 rounded text-rose-400 hover:bg-[#201010] hover:border hover:border-rose-400/20"
                            aria-label="Remove wishlist"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            /* Type 2: Cart & Checkout Steps layouts */
            <div className="space-y-4">
              {checkoutStep === "review" && (
                <div className="space-y-6">
                  {cartItems.length === 0 ? (
                    <div className="py-16 text-center text-[#555] font-pixel border border-dashed border-[#222] rounded-xl flex flex-col items-center">
                      <ShoppingCart className="h-8 w-8 text-neutral-700 mb-3 animate-pulse" />
                      <span>SHOPPING BAG IS VACANT</span>
                    </div>
                  ) : (
                    <>
                      {/* Products scroll block lists */}
                      <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-3 rounded-lg bg-[#161616] border border-[#222] gap-4"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.productName}
                                referrerPolicy="no-referrer"
                                className="h-12 w-12 object-cover rounded bg-[#202020] border border-[#333]"
                              />
                              <div className="overflow-hidden">
                                <h4 className="text-xs font-bold text-soft-white uppercase truncate max-w-[220px]">
                                  {item.productName}
                                </h4>
                                {item.isCustom && item.customDetails && (
                                  <span className="block text-[8px] font-pixel text-[#ff0055] uppercase">
                                    Custom type: {item.customDetails.posterType}
                                  </span>
                                )}
                                <span className="text-[10px] text-neon-aqua font-mono mt-1 block">
                                  ${item.price.toFixed(2)} each
                                </span>
                              </div>
                            </div>

                            {/* Qty and remove controls */}
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-[#333] rounded bg-charcoal overflow-hidden font-mono text-[11px]">
                                <button
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  className="px-2 py-0.5 hover:bg-[#202020] text-[#777] font-extrabold hover:text-white"
                                >
                                  -
                                </button>
                                <span className="px-2 text-soft-white font-bold">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  className="px-2 py-0.5 hover:bg-[#202020] text-[#777] font-extrabold hover:text-white"
                                >
                                  +
                                </button>
                              </div>

                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="p-1.5 rounded text-rose-500 hover:text-rose-400"
                                aria-label="Remove item"
                              >
                                <Trash2 className="h-3.8 w-3.8" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Summary Block */}
                      <div className="bg-[#161616] border border-[#222] rounded-lg p-5 space-y-3.5">
                        <div className="flex justify-between items-center text-xs font-mono border-b border-[#2d2d2d] pb-2">
                          <span className="text-[#646464] uppercase">ESTIMATED CARGO UNITS</span>
                          <span className="text-[#a8a8a8] font-bold">
                            {cartItems.reduce((acc, i) => acc + i.quantity, 0)} UNITS
                          </span>
                        </div>
                        <div className="flex justify-between items-center font-pixel text-xs">
                          <span className="text-neon-aqua uppercase tracking-widest font-bold">NET TOTAL COST</span>
                          <span className="text-neon-aqua text-base font-black">
                            ${totalCost.toFixed(2)}
                          </span>
                        </div>

                        {/* Prompt Proceed to check path */}
                        <button
                          onClick={() => setCheckoutStep("shipping")}
                          className="w-full flex items-center justify-center gap-1.5 rounded bg-neon-aqua text-charcoal font-pixel font-bold text-xs py-3 tracking-widest cursor-pointer mt-4"
                        >
                          <span>PROCEED TO SHIFT DISPATCH</span>
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 2: Shipping billing address profile */}
              {checkoutStep === "shipping" && (
                <div className="space-y-5">
                  <div className="bg-[#161616] border border-[#2d2d2d] rounded-xl p-5 space-y-4">
                    <h4 className="text-xs font-pixel text-neon-aqua uppercase border-b border-[#222] pb-2">
                      Dispatch Coordinates Registry
                    </h4>

                    {/* Inputs */}
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[9px] font-pixel text-[#555] uppercase tracking-wider mb-1.5">
                          Recipient Surnames
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. SAKSHAM DUBEY"
                          className="w-full bg-charcoal border border-[#333] rounded px-3 py-2 text-xs text-soft-white focus:outline-none focus:border-neon-aqua"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-pixel text-[#555] uppercase tracking-wider mb-1.5">
                          Physical Sector Address
                        </label>
                        <input
                          type="text"
                          required
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder="e.g. Sector-92, Neon Cloud Grid, SkyWay 4"
                          className="w-full bg-charcoal border border-[#333] rounded px-3 py-2 text-xs text-soft-white focus:outline-none focus:border-neon-aqua"
                        />
                      </div>

                      {/* Carrier selector */}
                      <div>
                        <label className="block text-[9px] font-pixel text-[#555] uppercase tracking-wider mb-1.5">
                          Delivery Speed Channel
                        </label>
                        <select
                          value={cargoCarrier}
                          onChange={(e) => setCargoCarrier(e.target.value)}
                          className="w-full bg-charcoal border border-[#333] rounded px-2.5 py-2 text-xs text-soft-white focus:outline-none focus:border-neon-aqua cursor-pointer"
                        >
                          <option value="COSMIC STANDARD">COSMIC STANDARD (Est. 4 Earth Days) - FREE</option>
                          <option value="NEON HYPERPLANE">NEON HYPERPLANE (Est. 1 Earth Day) - $9.99</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setCheckoutStep("review")}
                      className="flex-1 border border-[#333] hover:bg-[#1a1a1a] rounded text-xs text-[#777] hover:text-white font-pixel py-3 transition cursor-pointer"
                    >
                      RETURN BAG
                    </button>
                    <button
                      onClick={runSimulatedDispatch}
                      disabled={!customerName || !customerAddress}
                      className="flex-1 bg-neon-aqua text-[#121212] rounded text-xs font-pixel font-bold py-3 hover:scale-105 transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                    >
                      DISPATCH CARGO ORDER
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Loading dispatch pipeline loop */}
              {checkoutStep === "dispatching" && (
                <div className="py-20 text-center space-y-6 flex flex-col items-center">
                  <div className="relative flex h-14 w-14 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-aqua opacity-20" />
                    <PlayCircle className="h-10 w-10 text-neon-aqua animate-spin" />
                  </div>
                  <div>
                    <h4 className="font-pixel text-neon-aqua text-xs uppercase tracking-widest mb-2 animate-pulse">
                      PROCESSING DISPATCH VECTOR SEQUENCE
                    </h4>
                    <p className="text-xs text-gray-500 font-sans max-w-sm mx-auto">
                      {progressLabel}
                    </p>
                  </div>

                  {/* Visual Progress bar container */}
                  <div className="w-full max-w-md bg-[#222] rounded-full h-1 pl-1 pr-1 overflow-hidden">
                    <motion.div
                      className="bg-neon-aqua h-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${orderProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Finished simulation confirmation card */}
              {checkoutStep === "ordered" && (
                <div className="py-16 text-center space-y-6 flex flex-col items-center bg-neon-aqua/[0.02] border border-dashed border-[#222] rounded-xl">
                  <div className="rounded-full bg-neon-aqua/10 p-4 border border-neon-aqua/20">
                    <Gift className="h-8 w-8 text-neon-aqua animate-bounce" />
                  </div>

                  <div className="space-y-2">
                    <span className="font-pixel text-[10px] text-neon-aqua tracking-widest block uppercase">
                      SYSTEM SEQUENCE COMPLETE
                    </span>
                    <h3 className="font-sans font-black text-2xl text-soft-white uppercase">
                      Order Pack Launched!
                    </h3>
                    <p className="text-xs text-[#888] font-sans max-w-md mx-auto leading-relaxed">
                      Thanks <span className="text-soft-white font-bold">{customerName}</span>! Your cartoon collectible cargo is being proofed at our central studio. A shipping code has been registered with carrier <span className="text-neon-aqua font-bold">{cargoCarrier}</span>.
                    </p>
                  </div>

                  <div className="bg-[#101010] p-4 rounded border border-[#222] max-w-xs w-full text-xs font-mono space-y-1.5 text-left">
                    <div className="flex justify-between">
                      <span className="text-[#555]">CARRIED ID</span>
                      <span className="text-neon-aqua">CPU-DISPATCH-92931</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#555]">RECIPIENT</span>
                      <span className="text-soft-white uppercase">{customerName.substring(0, 15)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setCheckoutStep("review");
                      onClose();
                    }}
                    className="px-6 py-2.5 rounded bg-[#1c1c1c] border border-[#333] hover:border-neon-aqua hover:text-neon-aqua text-xs font-pixel text-gray-400 transition cursor-pointer"
                  >
                    CONTINUE EXPLORING
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
