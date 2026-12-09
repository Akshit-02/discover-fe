/**
 * Invented sample creators for landing-page product illustrations.
 * These are NOT real accounts and NOT live data; every mock that uses them carries a visible note saying so.
 */
import { engagementQuality, formatCompact, getTier } from "@/lib/utils/format";

export interface SampleCreator {
  name: string;
  handle: string;
  city: string;
  state: string;
  niche: string;
  language: string;
  followers: number;
  er: number;
  views: number;
  likes: number;
  posts: number;
  email: boolean;
  phone: boolean;
}

export const SAMPLE_CREATORS: SampleCreator[] = [
  { name: "Riya Menon", handle: "riya.wears", city: "Mumbai", state: "Maharashtra", niche: "Fashion & Lifestyle", language: "Marathi", followers: 8400, er: 6.8, views: 5100, likes: 540, posts: 312, email: true, phone: true },
  { name: "Arjun Desai", handle: "arjun.threads", city: "Pune", state: "Maharashtra", niche: "Fashion & Lifestyle", language: "Marathi", followers: 42000, er: 4.1, views: 18000, likes: 1700, posts: 488, email: true, phone: false },
  { name: "Sana Qureshi", handle: "sanastyles", city: "Mumbai", state: "Maharashtra", niche: "Fashion & Lifestyle", language: "Hindi", followers: 6200, er: 5.3, views: 3900, likes: 330, posts: 205, email: true, phone: true },
  { name: "Neel Joshi", handle: "neel.fits", city: "Pune", state: "Maharashtra", niche: "Health & Fitness", language: "Marathi", followers: 17000, er: 3.4, views: 7600, likes: 580, posts: 260, email: false, phone: true },
  { name: "Kavya Rao", handle: "kavya.glow", city: "Bengaluru", state: "Karnataka", niche: "Beauty & Skincare", language: "Kannada", followers: 23000, er: 5.9, views: 12000, likes: 1350, posts: 341, email: true, phone: true },
  { name: "Ishaan Kapoor", handle: "ishaan.eats", city: "Delhi", state: "Delhi", niche: "Food & Beverages", language: "Hindi", followers: 64000, er: 3.1, views: 31000, likes: 2000, posts: 702, email: true, phone: false },
  { name: "Meera Iyer", handle: "meera.bakes", city: "Bengaluru", state: "Karnataka", niche: "Food & Beverages", language: "Kannada", followers: 4800, er: 7.2, views: 2900, likes: 345, posts: 158, email: false, phone: true },
  { name: "Tanvi Shah", handle: "tanvi.skin", city: "Mumbai", state: "Maharashtra", niche: "Beauty & Skincare", language: "Hindi", followers: 88000, er: 2.6, views: 40000, likes: 2300, posts: 615, email: true, phone: true },
  { name: "Rohan Verma", handle: "rohan.lifts", city: "Delhi", state: "Delhi", niche: "Health & Fitness", language: "Hindi", followers: 31000, er: 4.6, views: 15000, likes: 1420, posts: 390, email: true, phone: false },
  { name: "Aditi Kulkarni", handle: "aditi.kitchen", city: "Pune", state: "Maharashtra", niche: "Food & Beverages", language: "Marathi", followers: 9100, er: 6.1, views: 6200, likes: 555, posts: 233, email: true, phone: true },
  { name: "Farah Khan", handle: "farah.mua", city: "Delhi", state: "Delhi", niche: "Beauty & Skincare", language: "Hindi", followers: 7600, er: 6.4, views: 4400, likes: 486, posts: 189, email: false, phone: true },
  { name: "Vikram Hegde", handle: "vik.runs", city: "Bengaluru", state: "Karnataka", niche: "Health & Fitness", language: "Kannada", followers: 12500, er: 3.8, views: 5800, likes: 475, posts: 274, email: true, phone: true },
];

export const tierOf = (c: SampleCreator) => getTier(c.followers) ?? "";
export const qualityOf = (c: SampleCreator) => engagementQuality(c.er);
export const fmt = formatCompact;
export const pct = (n: number) => `${n.toFixed(1)}%`;

/** Tailwind classes for engagement quality, matching the in-app badges. */
export const QUALITY_TONE = {
  great: "bg-emerald-50 text-emerald-700",
  good: "bg-coral-50 text-coral-700",
  ok: "bg-tangerine-50 text-tangerine-600",
  low: "bg-sand-100 text-charcoal-500",
  neutral: "bg-sand-100 text-charcoal-500",
} as const;
