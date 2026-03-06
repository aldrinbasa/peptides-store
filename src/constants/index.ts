export const COURIERS = [
  "J&T Express",
  "JRS Express",
  "LBC Express",
  "2GO Express",
] as const;

export const SHIPPING_FEE = 99;
export const TAX_RATE = 0.08;

export const PRODUCT_CATEGORIES = [
  "Skin",
  "Wellness",
  "Accessories",
  "Weight",
] as const;

export const PRICE_FILTER_MIN = 0;
export const PRICE_FILTER_MAX = 50000;
export const PRICE_FILTER_STEP = 1000;
export const PRICE_FILTER_MIN_DISTANCE = 1000;

export const CAROUSEL_ITEMS_PER_PAGE = 3;
export const CAROUSEL_AUTO_SCROLL_MS = 4000;

export const CLEAR_CATEGORIES_SENTINEL = "CLEAR_ALL";

export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  COA: "/coa",
  FAQ: "/faq",
  CALCULATOR: "/calculator",
  GUIDES: "/guides",
  ARTICLES: "/articles",
  CONTACT: "/contact",
  TRACK: "/track",
} as const;
