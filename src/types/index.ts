export type DestinationThemeKey =
  | "kashmir"
  | "kolhapur"
  | "solapur"
  | "goa"
  | "manali"
  | "jaipur"
  | "kerala"
  | "ladakh"
  | "mumbai"
  | "agra";

export interface AttractionItem {
  name: string;
  description: string;
  category: string;
}

export interface ExperienceItem {
  title: string;
  description: string;
  duration: string;
}

export interface SpecialityItem {
  title: string;
  description: string;
}

export interface FamousFoodItem {
  name: string;
  description: string;
  tag: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  region: string;
  theme_key: DestinationThemeKey;
  primary_color: string;
  accent_color: string;
  bg_tint: string;
  overview: string;
  best_time_to_visit: string;
  estimated_duration: string;
  hero_image_url: string;
  gallery_urls: string[];
  popular_attractions: AttractionItem[];
  travel_experiences: ExperienceItem[];
  specialities: SpecialityItem[];
  famous_foods: FamousFoodItem[];
  coordinates: { lat: number; lng: number; mapX: number; mapY: number };
  featured: boolean;
  sort_order: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
  meals: string;
  stay: string;
  highlight?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  destination_slug: string;
  destination_name: string;
  title: string;
  subtitle: string;
  duration_days: number;
  duration_nights: number;
  price_inr: number;
  price_label: string;
  group_size: string;
  difficulty: "Relaxed" | "Moderate" | "Expedition";
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  hero_image_url: string;
  featured: boolean;
}

export type InquiryStatus =
  | "Pending"
  | "Contacted"
  | "Quotation Sent"
  | "Confirmed"
  | "Cancelled";

export interface Inquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  preferred_destination: string;
  travellers_count: number;
  travel_start_date: string;
  travel_duration: string;
  budget: string;
  additional_requirements: string | null;
  status: InquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export type QuotationStatus = "Draft" | "Sent" | "Accepted" | "Declined";

export interface QuotationItem {
  id?: string;
  quotation_id?: string;
  day_number: number;
  title: string;
  description: string;
  accommodation: string;
  meals: string;
  item_cost_inr: number;
  sort_order: number;
}

export interface Quotation {
  id: string;
  inquiry_id: string;
  quotation_number: string;
  customer_name: string;
  customer_email: string;
  destination: string;
  travel_dates: string;
  travellers_count: number;
  hotel_details: string | null;
  travel_details: string | null;
  total_price_inr: number;
  terms_and_conditions: string | null;
  status: QuotationStatus;
  sent_at: string | null;
  created_at: string;
  updated_at: string;
  items?: QuotationItem[];
}
