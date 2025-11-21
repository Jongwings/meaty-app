
import type { Product, Category, LandingPageContent } from './types';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Chicken', imageUrl: 'https://picsum.photos/seed/chicken/400/300' },
  { id: 2, name: 'Mutton', imageUrl: 'https://picsum.photos/seed/mutton/400/300' },
  { id: 3, name: 'Fish & Seafood', imageUrl: 'https://picsum.photos/seed/fish/400/300' },
  { id: 4, name: 'Ready to Cook', imageUrl: 'https://picsum.photos/seed/ready/400/300' },
];

export const PRODUCTS: Product[] = [
  { id: 101, name: 'Chicken Curry Cut', description: 'Perfect for curries and stews.', price: 180, weight: '500g', imageUrl: 'https://picsum.photos/seed/chickencurry/400/400', categoryId: 1 },
  { id: 102, name: 'Boneless Chicken Breast', description: 'Lean and tender chicken breast.', price: 250, weight: '500g', imageUrl: 'https://picsum.photos/seed/chickenbreast/400/400', categoryId: 1 },
  { id: 103, name: 'Chicken Lollipop', description: 'Juicy and ready for your favorite sauce.', price: 220, weight: '10 pieces', imageUrl: 'https://picsum.photos/seed/chickenlollipop/400/400', categoryId: 1 },
  { id: 201, name: 'Goat Curry Cut', description: 'Rich and flavorful goat meat.', price: 550, weight: '500g', imageUrl: 'https://picsum.photos/seed/goatcurry/400/400', categoryId: 2 },
  { id: 202, name: 'Mutton Chops', description: 'Tender chops for grilling or pan-frying.', price: 650, weight: '500g', imageUrl: 'https://picsum.photos/seed/muttonchops/400/400', categoryId: 2 },
  { id: 301, name: 'Rohu Fish', description: 'Freshwater fish, cleaned and cut.', price: 300, weight: '500g', imageUrl: 'https://picsum.photos/seed/rohu/400/400', categoryId: 3 },
  { id: 302, name: 'Prawns', description: 'Medium-sized prawns, deveined.', price: 450, weight: '250g', imageUrl: 'https://picsum.photos/seed/prawns/400/400', categoryId: 3 },
  { id: 401, name: 'Chicken Seekh Kebab', description: 'Spiced minced chicken, ready to grill.', price: 280, weight: '8 pieces', imageUrl: 'https://picsum.photos/seed/kebab/400/400', categoryId: 4 },
  { id: 402, name: 'Tandoori Chicken Tikka', description: 'Marinated chicken chunks for the perfect tikka.', price: 320, weight: '500g', imageUrl: 'https://picsum.photos/seed/tikka/400/400', categoryId: 4 },
];

export const DEFAULT_LANDING_CONTENT: LandingPageContent = {
  heroTitle: "Experience Freshness Like Never Before",
  heroSubtitle: "High-quality, hygienic, and fresh meats delivered to your door.",
  featuredProductIds: [101, 201, 302, 401],
};
