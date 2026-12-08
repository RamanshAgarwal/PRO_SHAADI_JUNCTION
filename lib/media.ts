/**
 * Centralized editorial wedding photography manifest.
 *
 * IMPORTANT: These images are representative editorial Indian wedding visuals
 * used while genuine client photography is pending. They are NOT presented as
 * actual Shaadi Junction client projects or testimonials.
 *
 * To replace with approved client photographs before launch:
 * 1. Place the approved photos in `public/images/`.
 * 2. Update the `src` paths below (no page component edits required).
 */

export const editorialMedia = {
  mandap: "/images/editorial/mandap-ceremony.jpg",
  bridal: "/images/editorial/bridal-portrait.jpg",
  varmala: "/images/editorial/varmala-couple.jpg",
  venue: "/images/editorial/heritage-venue.jpg",
  mehendi: "/images/editorial/bridal-mehendi.jpg",
  decor: "/images/editorial/floral-decor.jpg",
  diyas: "/images/editorial/evening-diyas.jpg",
  celebration: "/images/editorial/family-celebration.jpg",
} as const;

export type EditorialMediaKey = keyof typeof editorialMedia;
