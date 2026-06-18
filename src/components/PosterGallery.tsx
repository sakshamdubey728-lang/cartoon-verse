/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { CARTOONS, CHARACTERS } from "../data";
import { Cartoon } from "../types";
import { Search, SlidersHorizontal, Heart, ShieldAlert, Sparkles } from "lucide-react";

interface PosterGalleryProps {
  onSelectCartoon: (cartoon: Cartoon) => void;
  on_toggle_wishlist: (id: string) => void;
  wishlistIds: string[];
}

export default function PosterGallery({
  onSelectCartoon,
  on_toggle_wishlist,
  wishlistIds,
}: PosterGalleryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [minYear, setMinYear] = useState<number>(1930);
  const [showFilters, setShowFilters] = useState(false);

  // Extract all distinct genres across the show collection
  const allGenres = ["All", ...Array.from(new Set(CARTOONS.flatMap((c) => c.genre)))];

  // Smart Filtering Logic matching cartoons or connected character names
  const filteredCartoons = CARTOONS.filter((cartoon) => {
    // 1. Match queries against title, description, category, or genres
    const matchBasicInfo =
      cartoon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cartoon.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cartoon.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cartoon.genre.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase()));

    // 2. Match queries against characters residing in this cartoon
    const linkedCharacters = CHARACTERS.filter((char) => char.cartoonId === cartoon.id);
    const matchCharacterInfo = linkedCharacters.some(
      (char) =>
        char.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        char.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        char.abilities.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const matchesSearch = matchBasicInfo || matchCharacterInfo;

    // Genre filter
    const matchesGenre = selectedGenre === "All" || cartoon.genre.includes(selectedGenre);

    // Year filter
    const matchesYear = cartoon.year >= minYear;

    return matchesSearch && matchesGenre && matchesYear;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Gallery Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#222222] pb-6 mb-8 gap-4">
        <div>
          <span className="text-pixel text-xs text-neon-aqua font-bold tracking-widest block">
            INDEX // 03 MOUNTED ARCHIVES
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-black text-soft-white mt-1 uppercase tracking-tight">
            Cartoon Poster Gallery
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-lg font-sans font-light leading-relaxed">
            Browse through the high-contrast museum grid. Search by cartoon series, sub-character, or golden year.
          </p>
        </div>

        {/* Quick Search and Filter Buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#666]" />
            <input
              type="text"
              placeholder="Search e.g. Nobita, Pikachu, Sci-Fi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161616] border border-[#2d2d2d] rounded-lg pl-10 pr-4 py-2.5 text-xs text-soft-white placeholder:text-[#555] focus:outline-none focus:border-neon-aqua transition-colors font-sans"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-pixel border transition-all ${
              showFilters
                ? "bg-neon-aqua/10 border-neon-aqua text-neon-aqua"
                : "bg-[#161616] border-[#2d2d2d] text-gray-400 hover:text-white"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>FILTERS</span>
          </button>
        </div>
      </div>

      {/* Advanced Drawer Filter system */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-[#151515] border border-[#262626] rounded-xl p-5 mb-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Genre Category badges */}
          <div>
            <label className="block text-xs font-pixel text-[#888] mb-3 uppercase tracking-wider">
              Filter by Genre
            </label>
            <div className="flex flex-wrap gap-2">
              {allGenres.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGenre(g)}
                  className={`px-3 py-1.5 rounded text-[10px] uppercase font-pixel tracking-wider border transition-all ${
                    selectedGenre === g
                      ? "border-neon-aqua bg-neon-aqua/5 text-neon-aqua font-bold"
                      : "border-[#2d2d2d] bg-[#1a1a1a] text-[#666] hover:text-white"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Golden Era Years Sliders */}
          <div>
            <div className="flex items-center justify-between mb-3 text-xs font-pixel text-[#888]">
              <span className="uppercase tracking-wider">Show Release Year</span>
              <span className="text-neon-aqua font-sans font-bold">&gt;= {minYear}</span>
            </div>
            <input
              type="range"
              min="1940"
              max="2020"
              step="5"
              value={minYear}
              onChange={(e) => setMinYear(Number(e.target.value))}
              className="w-full accent-neon-aqua h-1 bg-[#222] rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#555] mt-2">
              <span>1940 Classic Era</span>
              <span>2020 Cosmic Era</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Grid Empty Fallback */}
      {filteredCartoons.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-[#151515] border border-dashed border-[#2d2d2d] rounded-2xl">
          <ShieldAlert className="h-10 w-10 text-rose-500 mb-4 animate-bounce" />
          <p className="font-pixel text-[#888] uppercase tracking-widest text-sm">
            NO PORTAL SHIELD MATCHED YOUR SIGNAL
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedGenre("All");
              setMinYear(1930);
            }}
            className="mt-4 px-4 py-2 border border-neon-aqua/55 text-xs text-neon-aqua font-pixel tracking-widest bg-transparent hover:bg-neon-aqua/5 rounded"
          >
            RESET PARAMS
          </button>
        </div>
      )}

      {/* Massive Responsive Masonry-Inspired Multi-Column Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
        {filteredCartoons.map((cartoon, index) => {
          const isWishlisted = wishlistIds.includes(cartoon.id);
          return (
            <motion.div
              key={cartoon.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
              className="break-inside-avoid relative rounded-xl overflow-hidden bg-[#151515] border border-[#232323] transition-all hover:border-neon-aqua group"
            >
              {/* Media Container block */}
              <div
                onClick={() => onSelectCartoon(cartoon)}
                className="relative overflow-hidden aspect-[3/4.2] cursor-pointer"
              >
                <img
                  src={cartoon.image}
                  alt={cartoon.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Cyberpunk Neon glow and character silhouette hint representation overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-all duration-300" />
                <div className="absolute inset-0 bg-neon-aqua/0 group-hover:bg-neon-aqua/5 transition-all duration-300 mix-blend-color-dodge" />

                {/* Character Silhouette Emerges representation overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-charcoal/80">
                  <div className="text-center p-4">
                    <span className="text-3xl block font-bold mb-2 animate-pulse">{cartoon.silhouetteEmoji}</span>
                    <span className="font-pixel text-[10px] text-neon-aqua tracking-widest uppercase block mb-1">
                      DISCOVER CAST
                    </span>
                    <span className="text-xs text-[#999] leading-tight block">
                      Explore characters, gadgets & abilities
                    </span>
                  </div>
                </div>

                {/* Top Action Items inside thumbnail (Wishlist icon) */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="rounded bg-charcoal/90 text-[#888] font-pixel text-[9px] px-2 py-0.5 border border-[#333]">
                    {cartoon.year}
                  </span>
                </div>
              </div>

              {/* Wishlist Heart Icon Toggle Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  on_toggle_wishlist(cartoon.id);
                }}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-charcoal/80 border border-[#2d2d2d] hover:bg-[#1a1a1a] transition hover:border-neon-aqua"
                aria-label="Wishlist Poster"
              >
                <Heart
                  className={`h-4 w-4 transition-all ${
                    isWishlisted ? "fill-rose-500 text-rose-500" : "text-gray-400"
                  }`}
                />
              </button>

              {/* Footer details info block */}
              <div className="p-4 border-t border-[#1f1f1f]">
                <div className="flex items-center justify-between mb-1">
                  <h4
                    onClick={() => onSelectCartoon(cartoon)}
                    className="font-sans font-extrabold text-sm text-soft-white group-hover:text-neon-aqua transition-colors cursor-pointer uppercase tracking-tight"
                  >
                    {cartoon.title}
                  </h4>
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-neon-aqua" />
                    <span className="font-pixel text-[10px] text-neon-aqua">{cartoon.popularity}%</span>
                  </div>
                </div>

                {/* Genre badges */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {cartoon.genre.slice(0, 3).map((g) => (
                    <span
                      key={g}
                      className="text-[8px] bg-[#1a1a1a] border border-[#2d2d2d] px-1.5 py-0.5 text-gray-500 font-pixel rounded uppercase tracking-wider"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
