/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CARTOONS } from "../data";
import { Cartoon } from "../types";
import { Star, Swords, Compass, Library, ArrowUpRight } from "lucide-react";

interface UniverseExplorerProps {
  onSelectCartoon: (cartoon: Cartoon) => void;
}

export default function UniverseExplorer({ onSelectCartoon }: UniverseExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [activeCartoon, setActiveCartoon] = useState<Cartoon | null>(CARTOONS[0]);

  // Categories configuration with icons and colors
  const categories = [
    { id: "All", label: "🪐 OVERVIEW", icon: Compass, accent: "text-neon-aqua" },
    { id: "Anime", label: "🍥 ANIME", icon: Swords, accent: "text-rose-500" },
    { id: "Comedy", label: "🤪 COMEDY", icon: Star, accent: "text-amber-400" },
    { id: "Adventure", label: "🧭 ADVENTURE", icon: Compass, accent: "text-emerald-400" },
    { id: "Classic", label: "📺 CLASSIC", icon: Library, accent: "text-blue-400" },
  ];

  // Map nodes positioned along radial orbits to simulate a galaxy/cosmos map
  const getCoordinates = (index: number, total: number, radius = 170) => {
    // Generate radial coordinates centered around (250, 220)
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
    const x = 250 + Math.cos(angle) * radius;
    const y = 220 + Math.sin(angle) * radius;
    return { x, y };
  };

  const filteredCartoons = selectedCategory === "All" 
    ? CARTOONS 
    : CARTOONS.filter(c => c.category === selectedCategory || c.genre.includes(selectedCategory));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Exploration Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-[#222222] pb-6 mb-10 gap-4">
        <div>
          <span className="text-pixel text-xs text-neon-aqua font-bold tracking-widest block">
            INDEX // 02 MULTIVERSE MAP
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-black text-soft-white mt-1 uppercase tracking-tight">
            Cartoon Universe Explorer
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-lg font-sans font-light leading-relaxed">
            Pan and discover connection flows. Select a thematic portal to highlight specific channels in the temporal cartoon galaxy.
          </p>
        </div>

        {/* Categories Controls Map */}
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const Icon = c.icon;
            const isSelected = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedCategory(c.id);
                  // Auto-focus first of the category
                  const found = CARTOONS.find(item => c.id === "All" || item.category === c.id || item.genre.includes(c.id));
                  if (found) setActiveCartoon(found);
                }}
                className={`flex items-center gap-1.5 rounded px-3.5 py-2 text-xs font-pixel tracking-widest border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-neon-aqua/10 border-neon-aqua text-neon-aqua shadow-[0_0_15px_rgba(0,245,212,0.2)] font-bold scale-105"
                    : "bg-[#181818] border-[#2a2a2a] text-[#777] hover:text-white hover:border-[#444]"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${c.accent}`} />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Map Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: SVG Star Chart Constellation */}
        <div className="lg:col-span-7 bg-[#101010] border border-[#222] rounded-xl p-4 overflow-hidden relative min-h-[460px] flex items-center justify-center">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[#121212] bg-[radial-gradient(#1f1f1f_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)] pointer-events-none" />

          {/* Core Star Map Board */}
          <div className="relative w-full max-w-[500px] aspect-[500/440]">
            <svg viewBox="0 0 500 440" className="absolute inset-0 w-full h-full">
              {/* Define ambient lighting gradients */}
              <defs>
                <linearGradient id="neonGlowLine" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0055ff" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Orbital circles */}
              <circle cx="250" cy="220" r="170" fill="none" stroke="#222" strokeWidth="1" strokeDasharray="5,5" />
              <circle cx="250" cy="220" r="85" fill="none" stroke="#2a2a2a" strokeWidth="1" strokeDasharray="3,3" />

              {/* Constellation Connection Lines */}
              {filteredCartoons.map((cartoon, idx) => {
                const coords = getCoordinates(idx, filteredCartoons.length);
                const isActive = activeCartoon?.id === cartoon.id;
                const isHovered = hoveredNode === cartoon.id;
                const shouldGlow = isActive || isHovered;

                return (
                  <g key={`line-${cartoon.id}`}>
                    {/* SVG Line connected to Central Core hub */}
                    <line
                      x1="250"
                      y1="220"
                      x2={coords.x}
                      y2={coords.y}
                      stroke={shouldGlow ? "url(#neonGlowLine)" : "#1d1d1d"}
                      strokeWidth={shouldGlow ? "2" : "1"}
                      strokeDasharray={shouldGlow ? "none" : "2,2"}
                      className="transition-all duration-500"
                    />
                    {/* Pulsing lightning sparks moving along lines */}
                    {shouldGlow && (
                      <circle r="4" fill="#00F5D4" className="transition-all duration-[3s] animate-ping">
                        <animateMotion
                          path={`M 250 220 L ${coords.x} ${coords.y}`}
                          dur="2.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Central Singularity Node */}
              <g transform="translate(250, 220)">
                <circle r="22" fill="#151515" stroke="#00F5D4" strokeWidth="2" className="animate-pulse" />
                <circle r="15" fill="#00F5D4" fillOpacity="0.1" />
                <text
                  textAnchor="middle"
                  dy=".3em"
                  fill="#00F5D4"
                  className="font-pixel text-[8px] font-bold tracking-tight pointer-events-none"
                >
                  CORE
                </text>
              </g>

              {/* Render Cartoon Node points */}
              {filteredCartoons.map((cartoon, idx) => {
                const coords = getCoordinates(idx, filteredCartoons.length);
                const isActive = activeCartoon?.id === cartoon.id;
                const isHovered = hoveredNode === cartoon.id;
                const matchesSearch = isHovered || isActive;

                return (
                  <g
                    key={`node-${cartoon.id}`}
                    transform={`translate(${coords.x}, ${coords.y})`}
                    className="cursor-pointer"
                    onClick={() => setActiveCartoon(cartoon)}
                    onMouseEnter={() => setHoveredNode(cartoon.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Halo aura background */}
                    <circle
                      r={matchesSearch ? "25" : "18"}
                      fill={matchesSearch ? "#00F5D4" : "#1a1a1a"}
                      fillOpacity={matchesSearch ? "0.15" : "1"}
                      stroke={matchesSearch ? "#00F5D4" : "#2d2d2d"}
                      strokeWidth={matchesSearch ? "2" : "1"}
                      className="transition-all duration-300"
                    />

                    {/* Emoji Silhouette representation */}
                    <text
                      textAnchor="middle"
                      dy=".35em"
                      fontSize={matchesSearch ? "15" : "11"}
                      className="transition-all duration-300 select-none"
                    >
                      {cartoon.silhouetteEmoji}
                    </text>

                    {/* Miniature caption tag */}
                    {matchesSearch && (
                      <g className="pointer-events-none">
                        <rect
                          x="-45"
                          y="-38"
                          width="90"
                          height="16"
                          rx="3"
                          fill="#181818"
                          stroke="#00F5D4"
                          strokeWidth="1"
                        />
                        <text
                          textAnchor="middle"
                          y="-27"
                          fill="#F5F5F5"
                          className="font-pixel text-[8px] font-bold"
                        >
                          {cartoon.title}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Sub-label instructions */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#171717] border border-[#2d2d2d] rounded-full px-4 py-1 text-[9px] font-pixel text-[#666]">
              CLICK ANY SILHOUETTE POINT TO SYNC DETAIL FRAME
            </div>
          </div>
        </div>

        {/* Right Side: Detail Interface Node */}
        <div className="lg:col-span-5 h-full">
          <AnimatePresence mode="wait">
            {activeCartoon ? (
              <motion.div
                key={activeCartoon.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#151515] border border-[#2d2d2d] rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between"
              >
                {/* Immersive Cover Image header */}
                <div className="relative h-44 w-full">
                  <img
                    src={activeCartoon.image}
                    alt={activeCartoon.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/20 to-transparent" />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 rounded bg-neon-aqua/25 text-neon-aqua text-[9px] font-pixel px-2 py-1 tracking-wider border border-neon-aqua/30">
                    {activeCartoon.category}
                  </span>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-charcoal/80 rounded px-2.5 py-1 text-xs font-mono font-bold text-amber-400">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                    <span>{activeCartoon.rating}</span>
                  </div>
                </div>

                {/* Primary Content fields */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[#666666] font-pixel text-xs">{activeCartoon.year}</span>
                    <span className="text-[#333]">/</span>
                    <span className="text-neon-aqua font-pixel text-[10px] tracking-wider uppercase">
                      Sync Code: {activeCartoon.id.toUpperCase()}-09
                    </span>
                  </div>

                  <h3 className="font-sans text-2xl font-black text-soft-white uppercase tracking-tight">
                    {activeCartoon.title}
                  </h3>

                  <p className="mt-4 text-xs text-[#999999] leading-relaxed font-sans">
                    {activeCartoon.description}
                  </p>

                  {/* Quick stats list */}
                  <div className="mt-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono border-b border-[#222] pb-2">
                      <span className="text-[#555]">POPULARITY INDEX</span>
                      <span className="text-soft-white font-bold">{activeCartoon.popularity}% MATCH</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono border-b border-[#222] pb-2">
                      <span className="text-[#555]">TAG GENRES</span>
                      <span className="text-[#00F5D4] font-semibold">{activeCartoon.genre.join(", ")}</span>
                    </div>
                  </div>
                </div>

                {/* Main Action Deep Dive Button */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onSelectCartoon(activeCartoon)}
                    className="w-full flex items-center justify-center gap-2 rounded bg-transparent border border-neon-aqua/50 hover:bg-neon-aqua/10 text-xs text-neon-aqua px-4 py-3 font-pixel tracking-widest transition-all cursor-pointer"
                  >
                    <span>ENTER CHARACTER SHOWCASE</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-[#151515] border border-dashed border-[#333] rounded-xl p-12 text-center text-[#555] font-pixel">
                SELECT A PORTAL NODE TO COMMENCE TELEPORT ENGINE
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
