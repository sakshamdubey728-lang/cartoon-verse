/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, ArrowRight, ShieldCheck, Stars } from "lucide-react";
// @ts-ignore
import DoraemonArt from "../assets/images/doraemon_bold_poster_1781891166308.jpg";
// @ts-ignore
import NarutoArt from "../assets/images/regenerated_image_1781757770746.jpg";

interface HeroProps {
  onExplore: () => void;
  on_create: () => void;
}

export default function Hero({ onExplore, on_create }: HeroProps) {
  // Collage items definitions
  const collagePosters = [
    {
      title: "Doraemon",
      img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&auto=format&fit=crop&q=80",
      offset: "-y-6 rotate-[-6deg]",
      tag: "Anime Classic",
    },
    {
      title: "Shin Chan",
      img: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300&auto=format&fit=crop&q=80",
      offset: "y-4 rotate-[4deg]",
      tag: "Chaos-Comedy",
    },
    {
      title: "Pokémon",
      img: "https://images.unsplash.com/photo-1613771404721-1f92d799e49f?w=300&auto=format&fit=crop&q=80",
      offset: "-y-2 rotate-[-2deg]",
      tag: "Ultimate Adventure",
    },
    {
      title: "Ben 10",
      img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&auto=format&fit=crop&q=80",
      offset: "y-8 rotate-[8deg]",
      tag: "Sci-Fi Action",
    },
    {
      title: "Tom & Jerry",
      img: "https://images.unsplash.com/photo-1601647998801-b8471e48fd6b?w=300&auto=format&fit=crop&q=80",
      offset: "-y-8 rotate-[5deg]",
      tag: "Slapstick Legend",
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#0d0d0d] py-16 lg:py-24 border-b border-[#1c1c1c]">
      {/* Background neon light grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Radiant Glow Spheres */}
      <div className="absolute top-10 left-1/4 h-[350px] w-[350px] rounded-full bg-neon-aqua/5 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-10 h-[250px] w-[250px] rounded-full bg-neon-aqua/5 blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          
          {/* Action Callouts Section */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left h-full">
            <div className="mt-4">
              <div className="text-pixel text-neon-aqua text-xs mb-4 font-bold">Index: 01 // Discovery</div>
              <h1 className="massive-title text-[#F5F5F5] uppercase">
                EVERY<br/>CARTOON.<br/><span className="text-transparent" style={{ WebkitTextStroke: "2px #F5F5F5" }}>ONE</span> UNIVERSE.
              </h1>
              <p className="mt-8 text-[15px] sm:text-[17px] opacity-65 max-w-md font-light leading-relaxed font-sans text-gray-300">
                The world’s most immersive discovery platform for collectors, fans, and artists. Explore 12,000+ posters and rare character archives.
              </p>
            </div>

            {/* Actions buttons */}
            <div className="flex gap-4 mt-8 flex-col sm:flex-row">
              <button
                onClick={onExplore}
                className="bg-neon-aqua text-charcoal px-8 py-4 font-black uppercase text-xs tracking-wider flex items-center justify-center gap-3 hover:scale-102 active:scale-98 transition-all shadow-[0_0_20px_rgba(0,245,212,0.3)] cursor-pointer hover:shadow-[0_0_35px_rgba(0,245,212,0.6)]"
              >
                <span>EXPLORE GALLERY</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button
                onClick={on_create}
                className="glass px-8 py-4 font-black uppercase text-xs tracking-wider text-soft-white border border-white/10 hover:bg-white/5 active:scale-98 transition-all cursor-pointer"
              >
                CUSTOM CREATOR
              </button>
            </div>

            {/* Bottom Counter Statistics */}
            <div className="mt-12 flex flex-wrap items-end gap-x-12 gap-y-6 border-t border-white/10 pt-8">
              <div>
                <div className="text-[10px] text-pixel opacity-40 mb-1">Total Posters</div>
                <div className="text-3xl font-extrabold font-mono text-soft-white">12,482</div>
              </div>
              <div>
                <div className="text-[10px] text-pixel opacity-40 mb-1">Active Collectors</div>
                <div className="text-3xl font-extrabold font-mono text-soft-white font-sans">84.2K</div>
              </div>
              <div className="neon-text">
                <div className="text-[10px] text-pixel opacity-40 mb-1">Daily Drops</div>
                <div className="text-3xl font-extrabold font-mono text-neon-aqua">+142</div>
              </div>
            </div>
          </div>

          {/* Right Visual Section */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div className="grid grid-cols-2 grid-rows-2 gap-4 min-h-[380px] lg:h-[420px]">
              {/* Featured Card 1 */}
              <div className="relative overflow-hidden group border border-white/5 bg-gradient-to-br from-blue-950 to-indigo-950 rounded-lg">
                <div className="absolute inset-0 bg-[#00F5D4]/5 group-hover:bg-[#00F5D4]/13 transition-colors duration-300 z-10" />
                <div className="absolute bottom-4 left-4 z-20">
                  <div className="text-pixel text-[8px] bg-[#121212] tracking-widest text-[#00F5D4] px-1.5 py-0.5 rounded inline-block mb-1">Doraemon</div>
                  <div className="text-[11px] font-bold text-soft-white">Classic Edition</div>
                </div>
                <div className="w-full h-full flex items-center justify-center p-4">
                  <img 
                    src={DoraemonArt} 
                    alt="Doraemon Art"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded opacity-40 mix-blend-screen group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>
              
              {/* Featured Card 2 */}
              <div className="relative overflow-hidden neon-border rounded-lg bg-[#141414]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10" />
                <div className="absolute bottom-4 left-4 z-20">
                  <div className="text-pixel text-[8px] bg-[#00F5D4] text-black px-1.5 py-0.5 font-bold rounded inline-block mb-1">Hot Drop</div>
                  <div className="text-[11px] font-bold text-soft-white">Naruto: Sage</div>
                </div>
                <div className="w-full h-full flex items-center justify-center p-4">
                  <img 
                    src={NarutoArt} 
                    alt="Naruto Art"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded opacity-40 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>

              {/* Featured Card 3 */}
              <div className="relative col-span-2 overflow-hidden glass rounded-lg">
                <div className="flex h-full min-h-[140px]">
                  <div className="w-1/3 p-4 flex flex-col justify-center">
                    <div className="text-pixel text-neon-aqua text-[8px] mb-1">Weekly Special</div>
                    <h3 className="text-sm font-black uppercase text-soft-white leading-tight mb-1">Evolution of Pokemon</h3>
                    <p className="text-[9px] opacity-50 uppercase tracking-tighter">Limited Run 1/500 prints</p>
                  </div>
                  <div className="flex-1 bg-gradient-to-r from-transparent to-[#1a1a1a] flex items-center justify-around p-4 gap-2">
                    <img 
                      src="https://images.unsplash.com/photo-1613771404721-1f92d799e49f?w=200&auto=format&fit=crop&q=80" 
                      alt="Pokemon"
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover rounded-lg border border-white/10 shadow-lg hover:scale-110 hover:border-neon-aqua transition-all"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=200&auto=format&fit=crop&q=80" 
                      alt="Cosmic"
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover rounded-lg border border-white/10 shadow-lg hover:scale-110 hover:border-neon-aqua transition-all hidden sm:block"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Auction Tracker */}
            <div className="mt-6 p-4 border-l-2 border-[#00F5D4] bg-white/5 rounded-r">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-pixel text-[10px] text-gray-400">Live Bid Portal</h4>
                <span className="text-[9px] font-mono animate-pulse text-neon-aqua flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-aqua inline-block"></span>
                  ONLINE
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 glass flex items-center justify-center font-bold text-xs text-neon-aqua">#042</div>
                <div className="flex-1">
                  <div className="text-xs font-bold uppercase text-soft-white">Rare "Goku Ultra Instinct" Giclée Print</div>
                  <div className="text-neon-aqua font-mono text-xs">Current Bid: 2.15 ETH</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
