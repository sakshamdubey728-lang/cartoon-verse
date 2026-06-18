/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Character } from "../types";
import { CHARACTERS } from "../data";
import { X, Sparkles, User, ShieldAlert, Award, Star, ThumbsUp } from "lucide-react";

interface CharacterDetailModalProps {
  character: Character | null;
  onClose: () => void;
  onSelectCharacter: (character: Character) => void;
}

export default function CharacterDetailModal({
  character,
  onClose,
  onSelectCharacter,
}: CharacterDetailModalProps) {
  if (!character) return null;

  // Resolve related character objects
  const relatedCharacters = CHARACTERS.filter((c) =>
    character.relatedCharacterIds.includes(c.id) || 
    (c.cartoonId === character.cartoonId && c.id !== character.id)
  ).slice(0, 3);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-6 sm:px-6">
        {/* Semi-transparent dark backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal/90 backdrop-blur-sm"
        />

        {/* Modal Sheet body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl rounded-xl border border-[#2d2d2d] bg-[#121212] overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close trigger button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-charcoal/80 border border-[#2d2d2d] text-gray-400 hover:text-neon-aqua hover:border-neon-aqua transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Immersive Hero Header section */}
          <div className="relative h-72 sm:h-96 w-full">
            <img
              src={character.image}
              alt={character.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-50 object-center"
            />
            {/* Dark gradient blur */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />

            {/* Bottom Left character profile info tags */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-2 text-xs text-neon-aqua font-pixel uppercase tracking-widest">
                <Sparkles className="h-3 w-3 animate-pulse" />
                <span>MULTIVERSE HERO DOSSIER ACTIVE</span>
              </div>

              <h2 className="font-sans text-3xl sm:text-5xl font-black text-soft-white uppercase tracking-tight">
                {character.name}
              </h2>

              <p className="mt-2 text-xs font-mono text-gray-400">
                CLASS ORIGIN: <span className="text-soft-white">{character.origin}</span>
              </p>

              {/* Character Catchphrase block */}
              {character.catchphrase && (
                <div className="mt-4 border-l-2 border-neon-aqua pl-3.5 italic font-sans text-xs sm:text-sm text-neon-aqua bg-neon-aqua/5 py-1.5 pr-4 rounded-r inline-block max-w-xl">
                  &ldquo;{character.catchphrase}&rdquo;
                </div>
              )}
            </div>
          </div>

          {/* Primary detailed content sheets grids */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Side elements column: Biography, trivia, facts */}
            <div className="md:col-span-8 space-y-6">
              {/* Detailed Biography narrative block */}
              <div>
                <h3 className="text-xs font-pixel tracking-widest text-[#555] uppercase mb-2">
                  1. Temporal Biography
                </h3>
                <div className="bg-[#161616] border border-[#222] rounded-lg p-5">
                  <p className="text-sm text-gray-300 leading-relaxed font-sans font-normal">
                    {character.biography || character.description}
                  </p>
                </div>
              </div>

              {/* Abilities & Gadget portfolio specs list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Abilities */}
                <div>
                  <h4 className="text-xs font-pixel tracking-widest text-[#555] uppercase mb-2 flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-neon-aqua" />
                    <span>Innate Abilities</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {character.abilities.map((ability) => (
                      <li
                        key={ability}
                        className="text-xs font-sans text-gray-300 bg-[#161616] p-2.5 rounded border border-[#222] flex items-center gap-1.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-neon-aqua" />
                        <span>{ability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gadgets portfolio */}
                <div>
                  <h4 className="text-xs font-pixel tracking-widest text-[#555] uppercase mb-2 flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-neon-aqua" />
                    <span>Signature Gadgetry</span>
                  </h4>
                  {character.gadgets && character.gadgets.length > 0 ? (
                    <ul className="space-y-1.5">
                      {character.gadgets.map((gadget) => (
                        <li
                          key={gadget}
                          className="text-xs font-sans text-gray-300 bg-[#161616] p-2.5 rounded border border-[#222] flex items-center gap-1.5"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-neon-aqua" />
                          <span>{gadget}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#555] italic font-pixel">
                      NO FUTURE GADGET REGISTERED
                    </p>
                  )}
                </div>
              </div>

              {/* Trivia database list */}
              {character.trivia && character.trivia.length > 0 && (
                <div>
                  <h3 className="text-xs font-pixel tracking-widest text-[#555] uppercase mb-2">
                    2. Trivia Records
                  </h3>
                  <ul className="space-y-2 bg-[#161616] border border-[#222] rounded-lg p-5">
                    {character.trivia.map((t, idx) => (
                      <li key={idx} className="text-xs text-gray-400 font-sans leading-relaxed flex items-start gap-2">
                        <span className="text-neon-aqua font-pixel text-[10px] mt-0.5">{`0${idx + 1}.`}</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Side elements column: Relations, Quick stats overview */}
            <div className="md:col-span-4 space-y-6">
              {/* Alliance profile tracker */}
              <div className="bg-[#161616] border border-[#222] rounded-lg p-5 space-y-4">
                <h4 className="text-xs font-pixel tracking-widest text-neon-aqua uppercase border-b border-[#2d2d2d] pb-2">
                  Dossier Relations
                </h4>

                {/* Allies/Friends list */}
                <div>
                  <span className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">
                    ALLIES & CONFIDANTS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {character.friends.map((f) => (
                      <span
                        key={f}
                        className="text-[9px] bg-neon-aqua/5 border border-neon-aqua/20 text-neon-aqua px-2 py-0.5 rounded font-pixel"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Antagonists/Enemies list */}
                <div>
                  <span className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">
                    RIVALS & ADVERSARIES
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {character.enemies.map((e) => (
                      <span
                        key={e}
                        className="text-[9px] bg-rose-500/5 border border-rose-500/20 text-rose-400 px-2 py-0.5 rounded font-pixel"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>

                {/* First Appearance tracking info */}
                <div>
                  <span className="block text-[10px] font-mono text-gray-500 uppercase mb-1">
                    First Appearance
                  </span>
                  <p className="text-xs text-soft-white font-sans font-semibold">
                    {character.firstAppearance}
                  </p>
                </div>
              </div>

              {/* Related characters recommendations cards */}
              {relatedCharacters.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-pixel tracking-widest text-[#555] uppercase">
                    Suggested Dossiers
                  </h4>

                  <div className="space-y-2">
                    {relatedCharacters.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => onSelectCharacter(c)}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-[#161616] border border-[#222] hover:border-neon-aqua cursor-pointer transition-all hover:scale-[1.02]"
                      >
                        <img
                          src={c.image}
                          alt={c.name}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 object-cover rounded-md"
                        />
                        <div className="overflow-hidden">
                          <h5 className="text-xs font-extrabold text-soft-white uppercase tracking-tight truncate">
                            {c.name}
                          </h5>
                          <span className="text-[9px] font-pixel text-[#666] uppercase truncate block">
                            {c.role}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
