import type { ServiceSlug } from "./site";
import { editorialMedia } from "./media";
import type { Motif } from "@/components/ui/MotifArt";
import type { FrameTone } from "@/components/ui/PhotoFrame";

/**
 * Shared marketing copy for the three services. Descriptions explain the
 * service model only — no statistics, testimonials, awards or partnerships.
 * Process and scope wording is subject to client approval (see README).
 */

export interface ServiceDetail {
  slug: ServiceSlug;
  kicker: string;
  headline: string;
  description: string;
  highlights: string[];
  motif: Motif;
  tone: FrameTone;
  imageSrc: string;
  imageAlt: string;
  imageLabel: string;
}

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "matrimonial-matchmaking": {
    slug: "matrimonial-matchmaking",
    kicker: "For singles & families",
    headline: "A thoughtful start to a lifelong partnership",
    description:
      "Personal matchmaking guidance that begins with understanding you and your family — your values, traditions and hopes for the future — before any introduction is made.",
    highlights: [
      "One-to-one consultation with you and your family",
      "Preferences understood in detail, not just filtered",
      "Introductions shared with discretion and care",
    ],
    motif: "varmala",
    tone: "blush",
    imageSrc: editorialMedia.varmala,
    imageAlt: "A couple exchanging varmala garlands, smiling at each other",
    imageLabel: "Couple exchanging varmala",
  },
  "wedding-planning": {
    slug: "wedding-planning",
    kicker: "For couples & families",
    headline: "Every ritual planned, every detail held",
    description:
      "Wedding planning and management shaped around your customs, guest list and budget — so your family can be present for every ceremony instead of managing it.",
    highlights: [
      "Planning from concept, budget and timeline",
      "Ceremony-by-ceremony coordination",
      "On-the-day management for a calm celebration",
    ],
    motif: "mandap",
    tone: "dusk",
    imageSrc: editorialMedia.mandap,
    imageAlt: "A beautifully decorated mandap with marigold garlands and soft lighting",
    imageLabel: "Decorated wedding mandap",
  },
  "vendor-discovery": {
    slug: "vendor-discovery",
    kicker: "For every celebration",
    headline: "The right people for your wedding",
    description:
      "Guidance in finding wedding vendors who suit your style, location and budget — from photographers and venues to decorators, caterers, makeup and mehendi artists.",
    highlights: [
      "Tell us your requirements once",
      "Vendor categories matched to your celebration",
      "Clear guidance to help you decide with confidence",
    ],
    motif: "toran",
    tone: "champagne",
    imageSrc: editorialMedia.decor,
    imageAlt: "Marigold and rose floral décor prepared for an Indian wedding",
    imageLabel: "Wedding floral décor",
  },
};
