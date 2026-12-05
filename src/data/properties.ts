import { Property } from "@/types/property";
import rawData from "./properties.json";

export const SAMPLE_PROPERTIES: Property[] = rawData as Property[];

export const PROPERTY_LOCATIONS = [
  "All Locations",
  "Nanakheda",
  "Indore Road",
  "Dewas Road",
  "Freeganj",
  "Mahakal Corridor Area",
  "Ved Nagar",
  "Agar Road",
  "Maksi Road"
];

export const PROPERTY_TYPES = ["All Types", "Residential", "Commercial"];

export const BUDGET_RANGES = [
  { label: "All Budgets", value: 0 },
  { label: "Up to ₹20 Lakhs", value: 2000000 },
  { label: "Up to ₹30 Lakhs", value: 3000000 },
  { label: "Up to ₹40 Lakhs", value: 4000000 },
  { label: "Up to ₹60 Lakhs", value: 6000000 }
];

export const AREA_RANGES = [
  { label: "All Sizes", value: 0 },
  { label: "800+ Sq. Ft.", value: 800 },
  { label: "1,000+ Sq. Ft.", value: 1000 },
  { label: "1,200+ Sq. Ft.", value: 1200 },
  { label: "1,500+ Sq. Ft.", value: 1500 }
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return SAMPLE_PROPERTIES.find((p) => p.slug === slug);
}

export function getRelatedProperties(currentId: string, limit: number = 3): Property[] {
  return SAMPLE_PROPERTIES.filter((p) => p.id !== currentId).slice(0, limit);
}
