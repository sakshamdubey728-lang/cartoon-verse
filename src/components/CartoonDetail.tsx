/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Character, Cartoon } from "../types";
import { CHARACTERS } from "../data";
import { ArrowLeft, Sparkles, AlertCircle, Wrench, Globe, BookOpen } from "lucide-react";

interface CartoonDetailProps {
  cartoon: Cartoon;
  onBack: () => void;
  onSelectCharacter: (character: Character) => void;
}

export default function CartoonDetail({
  cartoon,
  onBack,
  onSelectCharacter,
}: CartoonDetailProps) {
  // Filter characters specific to this cartoon series
  const linkedCharacters = CHARACTERS.filter((char) => char.cartoonId === cartoon.id);

  // Stagger wrapper options
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Return Navigation Block */}
      <button
        onClick={onBack}
        className="group mb-8 inline-flex items-center gap-2 text-xs font-pixel text-gray-500 hover:text-neon-aqua transition-colors cursor-pointer"
        aria-label="Back to universes"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        <span>BACK TO COSMOS PORTALS</span>
      </button>

      {/* Hero Series Presentation Card Header */}
      <div className="relative mb-12 rounded-xl border border-[#232323] overflow-hidden bg-[#121212]">
        <div className="relative h-60 md:h-72 w-full">
          {/* Cover background */}
          <img
            src={cartoon.image}
            alt={cartoon.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent" />

          {/* Quick Stats info absolute absolute layer */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-neon-aqua font-pixel mb-1.5 uppercase tracking-widest">
                <Sparkles className="h-3 w-3 animate-spin" />
                <span>CHRONICLE PORTAL SYNCHRONIZED</span>
              </div>
              <h1 className="font-sans text-3xl md:text-5xl font-black text-soft-white uppercase tracking-tight">
                {cartoon.title}
              </h1>
            </div>

            <div className="flex gap-4 col-span-2">
              <div className="bg-[#1a1a1a]/95 border border-[#2a2a2a] rounded px-4 py-2 text-center backdrop-blur">
                <span className="block text-[8px] text-gray-500 font-pixel uppercase tracking-widest">
                  DEBUT YEAR
                </span>
                <span className="font-sans font-extrabold text-base text-neon-aqua">
                  {cartoon.year}
                </span>
              </div>
              <div className="bg-[#1a1a1a]/95 border border-[#2a2a2a] rounded px-4 py-2 text-center backdrop-blur">
                <span className="block text-[8px] text-gray-500 font-pixel uppercase tracking-widest">
                  POPULARITY
                </span>
                <span className="font-sans font-extrabold text-base text-soft-white">
                  {cartoon.popularity}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Description segment */}
        <div className="px-6 py-6 border-t border-[#1e1e1e] bg-[#151515]">
          <p className="text-gray-400 text-sm leading-relaxed max-w-4xl font-sans">
            {cartoon.description}
          </p>
        </div>
      </div>

      {/* Featured Cast title block */}
      <div className="mb-8">
        <span className="font-pixel text-xs text-[#555] tracking-widest block uppercase">
          TEMPORAL ARCHIVE NODES
        </span>
        <h2 className="font-sans text-2xl font-black text-soft-white mt-1 uppercase">
          Character Discovery Hub
        </h2>
      </div>

      {/* Linked Character cards list with staggered animations */}
      {linkedCharacters.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-[#151515] border border-dashed border-[#2d2d2d] rounded-xl text-center">
          <AlertCircle className="h-8 w-8 text-neon-aqua opacity-50 mb-3" />
          <p className="font-pixel text-[11px] text-[#666] uppercase">
            CHARACTER SELECTION REGISTER OFFLINE. BACKUP IN PROGRESS.
          </p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {linkedCharacters.map((character) => (
            <motion.div
              key={character.id}
              variants={itemVariants}
              onClick={() => onSelectCharacter(character)}
              className="group bg-[#151515] border border-[#222] rounded-xl overflow-hidden transition-all duration-300 hover:border-neon-aqua hover:shadow-[0_0_20px_rgba(0,245,212,0.15)] flex flex-col justify-between cursor-pointer"
            >
              {/* Profile Image card block */}
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={character.image}
                    alt={character.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle lighting mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/10 to-transparent" />

                  {/* Character Role Pill overlay */}
                  <span className="absolute bottom-4 left-4 rounded bg-[#1c1c1c]/90 border border-neon-aqua/20 px-2.5 py-1 text-[9px] font-pixel text-neon-aqua uppercase tracking-widest">
                    {character.role}
                  </span>
                </div>

                {/* Info Text wrapper */}
                <div className="p-5">
                  <span className="text-[9px] font-mono text-gray-500 uppercase block mb-1">
                    PORTRAIT ID: {character.id.substring(0, 8).toUpperCase()}
                  </span>
                  <h3 className="font-sans font-extrabold text-xl text-soft-white group-hover:text-neon-aqua transition-colors uppercase tracking-tight">
                    {character.name}
                  </h3>
                  <p className="mt-3 text-xs text-gray-400 font-sans leading-relaxed line-clamp-2">
                    {character.description}
                  </p>
                </div>
              </div>

              {/* Abilities/Gadget shortcuts footer */}
              <div className="px-5 pb-5 pt-2 border-t border-[#1e1e1e]/60 bg-[#171717] flex flex-col gap-3">
                {/* Abilities inline display */}
                <div className="flex items-center gap-2">
                  <Wrench className="h-3.5 w-3.5 text-neon-aqua/70 shrink-0" />
                  <span className="text-[10px] font-pixel text-[#888] uppercase tracking-wider">
                    Powers/Tools:
                  </span>
                  <div className="flex flex-wrap gap-1 items-center">
                    {(character.gadgets.length > 0 ? character.gadgets : character.abilities)
                      .slice(0, 2)
                      .map((item) => (
                        <span
                          key={item}
                          className="text-[8px] bg-[#1c1c1c] border border-[#2d2d2d] px-1.5 py-0.5 rounded text-gray-400 font-mono"
                        >
                          {item}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Open details CTA bar */}
                <div className="flex items-center justify-between text-[10px] font-pixel text-neon-aqua pt-1.5 border-t border-[#222] group-hover:underline">
                  <span>DISCOVER DETAILED BIOGRAPHY</span>
                  <BookOpen className="h-3 w-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
