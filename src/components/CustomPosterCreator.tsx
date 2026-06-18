/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { CustomPoster } from "../types";
import { Star, Wand2, ShieldCheck, Heart, Sparkles, FileImage, Layers } from "lucide-react";

interface CustomPosterCreatorProps {
  on_add_custom_to_cart: (customPoster: CustomPoster) => void;
}

export default function CustomPosterCreator({ on_add_custom_to_cart }: CustomPosterCreatorProps) {
  // Creator variables state
  const [cartoonName, setCartoonName] = useState("PEOPLE OF BIKINI BOTTOM");
  const [favoriteCharacter, setFavoriteCharacter] = useState("SPONGEBOB & PATRICK STATE");
  const [customText, setCustomText] = useState("OPTIMISM LEADS SYSTEMIC GLOW");
  const [posterType, setPosterType] = useState<"vintage" | "minimal" | "anime" | "neon" | "pixel">("neon");
  const [backgroundStyle, setBackgroundStyle] = useState<CustomPoster["backgroundStyle"]>("Grid Neon");
  const [primaryColor, setPrimaryColor] = useState("#00F5D4"); // Neon Aqua default
  const [accentColor, setAccentColor] = useState("#ff007f"); // Cool magenta default

  // Display preset helper values
  const backgroundPresets: CustomPoster["backgroundStyle"][] = [
    "Grid Neon",
    "Cosmic Glow",
    "Retro Distressed",
    "Pixel Grid",
    "Vaporwave"
  ];

  const posterTypesList: { id: typeof posterType; label: string; desc: string }[] = [
    { id: "neon", label: "NEON GLOW", desc: "Cybernetic glowing neon outlines and high contrast colors" },
    { id: "vintage", label: "RETRO VINTAGE", desc: "Aged parchment overlays, organic grains, and classics serif" },
    { id: "minimal", label: "ULTRA MINIMAL", desc: "High empty breathing room, tiny layouts and bold frames" },
    { id: "anime", label: "ACTION ANIME", desc: "Action movement lines, katakana elements and dynamic diagonals" },
    { id: "pixel", label: "8-BIT PIXEL", desc: "Chunky grids, arcade indicators, and retro pixelated styles" }
  ];

  // Helper theme render configurations based on selection
  const getPosterStyleClasses = () => {
    switch (posterType) {
      case "vintage":
        return {
          cardBg: "bg-[#f4ebd0] text-[#4a3f35] border-[#cbb391]",
          titleFont: "font-serif tracking-normal font-extrabold capitalize text-3xl text-stone-800",
          descFont: "font-serif text-[11px] text-[#4a3f35]/80 italic",
          overlayClass: "before:absolute before:inset-0 before:bg-[radial-gradient(#000000_1px,transparent_1px)] before:bg-[size:4px_4px] before:opacity-[0.06] before:mix-blend-multiply",
          borderFrame: "border-4 border-[#4a3f35] p-6",
          badgeText: "PREMIUM HISTORIC EDITION"
        };
      case "minimal":
        return {
          cardBg: "bg-white text-gray-900 border-gray-100",
          titleFont: "font-sans tracking-widest uppercase font-light text-2xl text-gray-900",
          descFont: "font-mono text-[9px] uppercase tracking-widest text-gray-400 mt-2",
          overlayClass: "bg-gradient-to-b from-[#fafafa] to-white",
          borderFrame: "border border-gray-200 p-8 flex flex-col justify-between h-full",
          badgeText: "MINIMALIST PLATINUM CARD"
        };
      case "anime":
        return {
          cardBg: "bg-indigo-950 text-indigo-100 border-[#ff0055]/30",
          titleFont: "font-black tracking-tighter uppercase italic text-4xl text-white transform -skew-x-6",
          descFont: "font-sans text-[10px] tracking-wider text-rose-300 font-bold uppercase",
          overlayClass: "bg-[linear-gradient(45deg,rgba(255,0,85,0.1)_25%,transparent_25%,transparent_50%,rgba(255,0,85,0.1)_50%,rgba(255,0,85,0.1)_75%,transparent_75%,transparent)] bg-[size:24px_24px]",
          borderFrame: "border-2 border-dashed border-[#ff0055]/50 p-6 flex flex-col justify-between",
          badgeText: "EXCLUSIVE ANIME CROSSOVER"
        };
      case "pixel":
        return {
          cardBg: "bg-[#0b141a] text-emerald-400 border-emerald-900",
          titleFont: "font-pixel text-[17px] leading-relaxed tracking-wider text-emerald-400",
          descFont: "font-pixel text-[10px] text-emerald-600/90 tracking-wide mt-2 block",
          overlayClass: "bg-[linear-gradient(to_bottom,rgba(16,185,129,0.05)_50%,rgba(0,0,0,0.4)_50%)] bg-[size:100%_4px]",
          borderFrame: "border-4 border-double border-emerald-500/40 p-4",
          badgeText: "8-BIT ARCADE CONSOLE EDITION"
        };
      case "neon":
      default:
        return {
          cardBg: "bg-[#0c0d10] text-[#F5F5F5] border-[#00F5D4]/40 shadow-[0_0_20px_rgba(0,245,212,0.1)]",
          titleFont: "font-sans uppercase tracking-tight font-black text-3xl",
          descFont: "font-pixel text-[10px] tracking-widest",
          overlayClass: "bg-[radial-gradient(#1f1f2e_1px,transparent_1px)] bg-[size:12px_12px]",
          borderFrame: "border-2 border-neon-aqua p-6 shadow-[inset_0_0_20px_rgba(0,245,212,0.15)]",
          badgeText: "CYBERPUNK GLOW COLLECTIBLE"
        };
    }
  };

  const currentTheme = getPosterStyleClasses();

  // Create customized poster order
  const handleCheckoutPoster = () => {
    const customizedPosterItem: CustomPoster = {
      id: `p-cust-${Date.now()}`,
      cartoonName: cartoonName.toUpperCase().trim(),
      favoriteCharacter: favoriteCharacter.toUpperCase().trim(),
      customText: customText.toUpperCase().trim(),
      backgroundStyle,
      posterType,
      price: 24.99 // Custom premium poster tier price
    };

    on_add_custom_to_cart(customizedPosterItem);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Title Header */}
      <div className="border-b border-[#222222] pb-6 mb-8">
        <span className="text-pixel text-xs text-neon-aqua font-bold tracking-widest block">
          INDEX // 05 WORKSPACE STUDIO
        </span>
        <h2 className="font-sans text-3xl sm:text-4xl font-black text-soft-white mt-1 uppercase tracking-tight">
          Custom Poster Creator
        </h2>
        <p className="text-gray-400 text-sm mt-3 max-w-xl font-sans font-light leading-relaxed">
          Incorporate custom titles, selected characters, catchphrases and background structures. Real-time rendering compiler displays edits instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Side elements: Creator Controls console */}
        <div className="lg:col-span-5 bg-[#151515] border border-[#232323] rounded-xl p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-[#222] pb-3 mb-2">
              <Layers className="h-4 w-4 text-neon-aqua" />
              <h3 className="font-pixel text-xs text-soft-white uppercase tracking-widest">
                Design Matrix Inputs
              </h3>
            </div>

            {/* Input fields */}
            <div className="space-y-4">
              {/* Cartoon Series Name input */}
              <div>
                <label className="block text-[10px] font-pixel text-[#888] uppercase tracking-wider mb-2">
                  1. Primary Cartoon Wording
                </label>
                <input
                  type="text"
                  maxLength={36}
                  value={cartoonName}
                  onChange={(e) => setCartoonName(e.target.value)}
                  className="w-full bg-[#1b1b1b] border border-[#333] rounded-lg px-3.5 py-2.5 text-xs text-soft-white focus:outline-none focus:border-neon-aqua font-sans font-bold"
                  placeholder="Enter Show Name e.g. SPEEDY GOLDFISH"
                />
              </div>

              {/* Character naming input */}
              <div>
                <label className="block text-[10px] font-pixel text-[#888] uppercase tracking-wider mb-2">
                  2. Selected Character Focus
                </label>
                <input
                  type="text"
                  maxLength={32}
                  value={favoriteCharacter}
                  onChange={(e) => setFavoriteCharacter(e.target.value)}
                  className="w-full bg-[#1b1b1b] border border-[#333] rounded-lg px-3.5 py-2.5 text-xs text-soft-white focus:outline-none focus:border-neon-aqua font-sans font-medium"
                  placeholder="Enter Character Name e.g. CAPTAIN NEMO"
                />
              </div>

              {/* Sub-header catchphrase text input */}
              <div>
                <label className="block text-[10px] font-pixel text-[#888] uppercase tracking-wider mb-2">
                  3. Dynamic Catchphrase subtitle
                </label>
                <input
                  type="text"
                  maxLength={48}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full bg-[#1b1b1b] border border-[#333] rounded-lg px-3.5 py-2.5 text-xs text-soft-white focus:outline-none focus:border-neon-aqua font-sans"
                  placeholder="Enter custom slogan text..."
                />
              </div>
            </div>

            {/* Layout Preset Theme button choices */}
            <div>
              <label className="block text-[10px] font-pixel text-[#888] uppercase tracking-wider mb-2">
                4. Select Aesthetic Matrix Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {posterTypesList.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setPosterType(preset.id)}
                    className={`p-3 text-left border rounded-lg transition-all cursor-pointer ${
                      posterType === preset.id
                        ? "bg-neon-aqua/5 border-neon-aqua text-neon-aqua"
                        : "bg-[#1b1b1b] border-[#222] text-[#777] hover:border-[#444]"
                    }`}
                  >
                    <span className="block font-pixel text-[10px] font-bold uppercase mb-0.5">
                      {preset.label}
                    </span>
                    <span className="block text-[8px] text-gray-500 leading-tight">
                      {preset.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Background filter selector choices */}
            <div>
              <label className="block text-[10px] font-pixel text-[#888] uppercase tracking-wider mb-2">
                5. Background Texture Pattern
              </label>
              <div className="flex flex-wrap gap-2">
                {backgroundPresets.map((bg) => (
                  <button
                    key={bg}
                    onClick={() => setBackgroundStyle(bg)}
                    className={`px-3 py-1.5 rounded font-pixel text-[9px] uppercase tracking-widest border transition-all cursor-pointer ${
                      backgroundStyle === bg
                        ? "bg-neon-aqua/10 border-neon-aqua text-neon-aqua font-bold"
                        : "border-[#2d2d2d] bg-transparent text-[#555] hover:text-white"
                    }`}
                  >
                    {bg}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Color picking options */}
            <div className="grid grid-cols-2 gap-3 pb-2">
              <div>
                <label className="block text-[9px] font-pixel text-[#555] uppercase tracking-wider mb-1.5">
                  Primary Tone
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="h-8 w-8 rounded border-none bg-transparent cursor-pointer"
                  />
                  <span className="text-[10px] font-mono text-gray-400">{primaryColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-pixel text-[#555] uppercase tracking-wider mb-1.5">
                  Accent Tint
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="h-8 w-8 rounded border-none bg-transparent cursor-pointer"
                  />
                  <span className="text-[10px] font-mono text-gray-400">{accentColor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Add custom creation to order button widget */}
          <div className="pt-6 border-t border-[#222]">
            <div className="flex items-center justify-between text-xs font-pixel mb-4 px-1">
              <span className="text-[#555] uppercase font-bold">COMMERCIAL PRICE</span>
              <span className="text-neon-aqua text-sm font-extrabold">$24.99 PER CARRIER UNIT</span>
            </div>

            <button
              onClick={handleCheckoutPoster}
              className="w-full flex items-center justify-center gap-2 rounded bg-neon-aqua px-4 py-3.5 text-xs font-pixel tracking-widest text-[#121212] font-bold hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(0,245,212,0.3)] hover:shadow-[0_0_25px_rgba(0,245,212,0.6)] cursor-pointer transition-transform"
            >
              <Wand2 className="h-4 w-4" />
              <span>COMPILE DESIGN & ADD TO CARGO BAG</span>
            </button>
          </div>
        </div>

        {/* Right Side elements: Live Preview Frame workspace */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center bg-[#0e0e0e] border border-[#232323] rounded-xl p-8 relative overflow-hidden min-h-[500px]">
          {/* Neon outline border trace absolute layer */}
          <div className="absolute top-4 left-4 text-[9px] font-pixel text-[#444] flex items-center gap-1">
            <FileImage className="h-3 w-3" />
            <span>REAL-TIME COMPILER PREVIEW CANVAS</span>
          </div>

          <div className="absolute top-4 right-4 text-[9px] font-pixel text-[#444] flex items-center gap-1">
            <span>ZOOM RATIO: 1:1 UNIT SCALE</span>
          </div>

          {/* High Fidelity Dynamic Canvas render frame */}
          <div
            id="custom-poster-canvas"
            style={{
              boxShadow: `0 0 35px ${primaryColor}20`,
              borderColor: posterType === "neon" ? primaryColor : undefined
            }}
            className={`relative w-full max-w-[340px] aspect-[1/1.4] overflow-hidden rounded-lg transition-all duration-300 self-center ${currentTheme.cardBg} ${currentTheme.overlayClass}`}
          >
            {/* Interactive Inner Frame borders */}
            <div className={`w-full h-full ${currentTheme.borderFrame} flex flex-col justify-between`}>
              {/* Header category label band */}
              <div className="flex justify-between items-center border-b border-current pb-2 mb-2">
                <span className="font-pixel text-[8px] uppercase tracking-widest">
                  {currentTheme.badgeText}
                </span>
                <span className="font-mono text-[8px] tracking-tight">
                  No. 00-COSMIC
                </span>
              </div>

              {/* Middle core customized graphics layer */}
              <div className="flex-1 flex flex-col justify-center items-center text-center py-6 relative">
                {/* Visual design circles or graphics based on backgroundStyle parameters */}
                {backgroundStyle === "Vaporwave" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div
                      style={{ background: `linear-gradient(${primaryColor}, ${accentColor})` }}
                      className="w-40 h-40 rounded-full animate-pulse filter blur-xl"
                    />
                    <div className="absolute w-24 h-24 border border-current rounded-full" />
                  </div>
                )}

                {backgroundStyle === "Grid Neon" && (
                  <div className="absolute inset-0 bg-[#000]/20 [mask-image:radial-gradient(ellipse,transparent,black)] pointer-events-none">
                    <div
                      style={{
                        backgroundImage: `linear-gradient(to right, ${primaryColor}0f 1px, transparent 1px), linear-gradient(to bottom, ${primaryColor}0f 1px, transparent 1px)`,
                        backgroundSize: "16px 16px"
                      }}
                      className="w-full h-full"
                    />
                  </div>
                )}

                {backgroundStyle === "Cosmic Glow" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                    <div
                      style={{ backgroundColor: primaryColor }}
                      className="w-32 h-32 rounded-full filter blur-3xl opacity-40 animate-pulse"
                    />
                    <div
                      style={{ backgroundColor: accentColor }}
                      className="w-24 h-24 rounded-full filter blur-3xl opacity-30 animate-bounce"
                    />
                  </div>
                )}

                {backgroundStyle === "Pixel Grid" && (
                  <div
                    style={{
                      backgroundImage: `radial-gradient(${primaryColor}30 1px, transparent 1px)`,
                      backgroundSize: "8px 8px"
                    }}
                    className="absolute inset-0 opacity-40 pointer-events-none"
                  />
                )}

                {backgroundStyle === "Retro Distressed" && (
                  <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1.5px)] bg-[size:10px_10px] opacity-10 pointer-events-none" />
                )}

                {/* Main Dynamic Text Renderings */}
                <span
                  style={{ color: posterType === "neon" ? primaryColor : undefined }}
                  className={`${currentTheme.titleFont} mb-2 text-center uppercase break-words leading-tight filter drop-shadow`}
                >
                  {cartoonName ? cartoonName : "CARTOON TITLE"}
                </span>

                <div className="h-0.5 w-16 bg-current my-2 opacity-50" />

                <span
                  style={{ color: posterType === "neon" ? accentColor : undefined }}
                  className="font-pixel text-[12px] uppercase opacity-90 leading-tight block tracking-widest text-center break-words px-2"
                >
                  {favoriteCharacter ? favoriteCharacter : "PORTRAIT CHRONICLE"}
                </span>
              </div>

              {/* Bottom caption band */}
              <div className="border-t border-current pt-2 mt-2 flex flex-col items-center">
                <span className={`${currentTheme.descFont} uppercase tracking-wider text-center break-words leading-relaxed max-w-[240px]`}>
                  {customText ? customText : "AESTHETIC DEVIATION REGISTER SYSTEM"}
                </span>

                {/* Barcode representation */}
                <div className="mt-3 opacity-60 flex gap-0.5 h-3 items-center">
                  <div className="w-0.5 h-full bg-current" />
                  <div className="w-1 h-full bg-current" />
                  <div className="w-0.5 h-full bg-current" />
                  <div className="w-2.5 h-full bg-current" />
                  <div className="w-0.5 h-full bg-current" />
                  <div className="w-1 h-full bg-current" />
                  <div className="w-1.5 h-full bg-current" />
                  <div className="w-0.5 h-full bg-current" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6 text-[10px] font-mono text-[#555]">
            <div className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-neon-aqua/50" />
              <span>Thick Glossy Photo Art Paper</span>
            </div>
            <div className="flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-neon-aqua/50" />
              <span>Full Color Giclée Printing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
