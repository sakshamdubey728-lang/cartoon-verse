/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Cartoon {
  id: string;
  title: string;
  slug: string;
  year: number;
  genre: string[];
  rating: number;
  popularity: number; // Score out of 100
  description: string;
  image: string;
  category: "Anime" | "Comedy" | "Adventure" | "Classic";
  silhouetteEmoji: string; // Used to display dynamic silhouette inside custom cards
}

export interface Character {
  id: string;
  cartoonId: string;
  name: string;
  slug: string;
  role: "Main protagonist" | "Supporting" | "Antagonist" | "Tricky Ally";
  description: string;
  image: string;
  firstAppearance: string;
  abilities: string[];
  gadgets: string[];
  origin: string;
  catchphrase: string;
  biography: string;
  friends: string[];
  enemies: string[];
  trivia: string[];
  relatedCharacterIds: string[];
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Collectible {
  id: string;
  productName: string;
  price: number;
  rating: number;
  description: string;
  image: string;
  category: "Posters" | "Figurines" | "Action Figures" | "Wall Art" | "Stickers" | "Custom Frames";
  ratingCount: number;
  stock: number;
  reviews: Review[];
}

export interface CustomPoster {
  id: string;
  cartoonName: string;
  favoriteCharacter: string;
  customText: string;
  backgroundStyle: "Cosmic Glow" | "Retro Distressed" | "Grid Neon" | "Pixel Grid" | "Vaporwave";
  posterType: "vintage" | "minimal" | "anime" | "neon" | "pixel";
  price: number;
}

export interface CartItem {
  id: string;
  productName: string;
  image: string;
  price: number;
  quantity: number;
  category: string;
  isCustom?: boolean;
  customDetails?: CustomPoster;
}
