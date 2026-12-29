export type GarmentCategory =
  | "all"
  | "wedding-suits"
  | "formal-suits"
  | "blazers"
  | "bandhgalas"
  | "sherwanis"
  | "shirts-kurtas"
  | "trousers";

export type SizeOption = "36" | "38" | "40" | "42" | "44" | "Custom";

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<GarmentCategory, "all">;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  image: string;
  fabric: string;
  lapelOrCollar: string;
  fit: string;
  craftNote: string;
  color: string;
  availability: string;
  leadTime: string;
  isRackItem?: boolean;
  isGroomItem?: boolean;
}

export interface LookPiece {
  id: string;
  role: string;
  name: string;
  price: number;
  image: string;
  productId?: string;
}

export interface StyledLook {
  id: string;
  shortName: string;
  title: string;
  occasion: string;
  description: string;
  image: string;
  pieces: LookPiece[];
}

export interface CutCard {
  id: string;
  titleLines: string[];
  subtitle: string;
  fabric: string;
  price: number;
  image: string;
  bgColor: string;
  textColor: string;
  accentLight?: boolean;
  productId: string;
}

export interface MoodItem {
  id: string;
  label: string;
  tagline: string;
  image: string;
  filterCategory: GarmentCategory;
  targetSection: string;
}

export interface ReelItem {
  id: string;
  number: string;
  duration: string;
  fabricType: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  featuredProductId: string;
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  size: SizeOption | "Standard" | "Bundle";
  quantity: number;
  bundleGroup?: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  size?: SizeOption;
}

export interface GoogleReviewItem {
  id: string;
  author: string;
  rating: 4 | 5;
  time: string;
  roleOrBadge?: string;
  text: string;
}

export interface GoogleStarTier {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
  percentage: number;
}

export interface BrandData {
  name: string;
  wordmarkSubtitle: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  foundedNote: string;
  website: string;
  primaryAddress: string;
  landmark: string;
  secondaryAddress?: string;
  cityStatePin: string;
  phones: string[];
  whatsappNumber: string;
  email: string;
  hours: string;
  rating: string;
  reviewCount: string;
  googleReviewsUrl: string;
  googleBusinessName: string;
  mapsUrl: string;
  socials: { label: string; url: string }[];
  services: { title: string; description: string; startingFrom: string }[];
  processSteps: { step: string; title: string; detail: string }[];
  testimonials: { name: string; role: string; quote: string; rating: number }[];
}
