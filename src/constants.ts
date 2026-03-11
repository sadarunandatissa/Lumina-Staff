/**
 * EDIT THESE VALUES TO CUSTOMIZE YOUR STORE
 */

export const STORE_CONFIG = {
  STORE_NAME: "Lumina Essentials",
  ADMIN_APP_NAME: "Lumina Admin",
  PRODUCT_NAME: "Lumina Smart Diffuser",
  PRODUCT_DESCRIPTION: "Transform your home with the Lumina Smart Diffuser. Elegant design meets advanced aromatherapy technology for a healthier, more relaxed lifestyle.",
  PRICE_PER_UNIT: 49,
  CURRENCY: "USD",
  CURRENCY_SYMBOL: "$",
  VARIANTS: ["Midnight Black", "Arctic White", "Sage Green"],
  DEFAULT_COUNTRY: "United States",
  
  // Supabase Configuration
  SUPABASE_URL: "https://uzrtsealgctimathxfvb.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_fUAyRYD2RI1bfsJQbGg8ew_bVUYSwOB",
};

export const ORDER_STATUSES = [
  { label: 'Pending', value: 'pending', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { label: 'Confirmed', value: 'confirmed', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { label: 'Shipped', value: 'shipped', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
  { label: 'Delivered', value: 'delivered', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { label: 'Cancelled', value: 'cancelled', color: 'bg-rose-100 text-rose-700 border-rose-200' },
];

export const BENEFITS = [
  {
    title: "Premium Quality",
    description: "Crafted with high-grade materials to ensure durability and long-lasting performance.",
    icon: "ShieldCheck",
  },
  {
    title: "Smart Control",
    description: "Easily control settings via your smartphone or voice assistant for ultimate convenience.",
    icon: "Smartphone",
  },
  {
    title: "Eco-Friendly",
    description: "Sustainable design that uses less energy while providing maximum output.",
    icon: "Leaf",
  },
];

export const FAQ = [
  {
    question: "How does Cash on Delivery work?",
    answer: "It's simple! You place your order now, and you only pay when the delivery person arrives at your doorstep with your product.",
  },
  {
    question: "How long does shipping take?",
    answer: "Typically, orders are processed within 24 hours and delivered within 3-5 business days depending on your location.",
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day money-back guarantee if you're not completely satisfied with your purchase.",
  },
];
