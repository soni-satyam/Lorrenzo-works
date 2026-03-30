// ─── Enums ────────────────────────────────────────────────────────────────────

export type PropertyType = 'RESIDENTIAL' | 'COMMERCIAL' | 'LAND' | 'INDUSTRIAL';
export type ListingType  = 'SALE' | 'RENT' | 'LEASE';
export type PropertyStatus = 'AVAILABLE' | 'SOLD' | 'RENTED' | 'UNDER_NEGOTIATION';

// ─── Sub-types ────────────────────────────────────────────────────────────────

export interface PropertyImage {
  id?: string;
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

/** Amenity can be a plain string or an object with a name field */
export type PropertyAmenity = string | { name: string; icon?: string };

export interface PropertyLocation {
  address:   string;
  city:      string;
  state:     string;
  pincode:   string;
  lat?:      number;
  lng?:      number;
}

export interface Agent {
  id:       string;
  name:        string;
  phone:       string;
  email?:      string;
  avatar?:     string;
  experience:  number;   // years
  rating:      number;   // average rating out of 5
  reviewCount: number;
  bio:         string;
  propertiesListed: number;
  propertiesSold:   number;
  languages:       string[];
  isVerified?: boolean;
  specialty: string[]; // e.g. ["Residential", "Commercial"]
}

/**
 * Investment metrics attached to each property listing.
 *
 * Field names that actually exist on this type:
 *   - roi             (replaces the old "estimatedRoi")
 *   - appreciationRate
 *   - rentalYield     (optional)
 *   - breakEvenYears  (optional)
 *   - investmentTag   (replaces the old "investmentGrade")
 *   - isBestInvestment
 */
export interface InvestmentMetrics {
  roi:               number;          // e.g. 12.5  (percentage)
  appreciationRate:  number;          // % per annum
  rentalYield?:      number;          // % per annum, only for RENT/LEASE
  breakEvenYears?:   number;          // payback period
  investmentTag?:    string;          // e.g. "Grade A", "Top Pick", "High Growth"
  isBestInvestment:  boolean;
}

// ─── Core Property type ───────────────────────────────────────────────────────

export interface Property {
  id:            string;
  title:         string;
  description:   string;
  type:          PropertyType;
  status:        PropertyStatus;
  listingType:   ListingType;

  price:         number;
  pricePerSqft?: number;
  area:          number;              // sq.ft
  bedrooms?:     number;
  bathrooms?:    number;
  floors?:       number;
  yearBuilt?:    number;

  location:      PropertyLocation;
  images:        PropertyImage[];
  amenities:     PropertyAmenity[];

  agent:             Agent;
  investmentMetrics: InvestmentMetrics;

  // Optional enrichment fields (may not be present on all records)
  views?: number;
  isFeatured?: boolean;
  tags?:  string[];

  createdAt: string;                  // ISO date string
  updatedAt?: string;
}

// ─── Filters ─────────────────────────────────────────────────────────────────

export interface PropertyFilters {
  type?:            PropertyType;
  listingType?:     ListingType;
  city?:            string;
  minPrice?:        number;
  maxPrice?:        number;
  isBestInvestment?: boolean;
  sortBy?:          'newest' | 'price_asc' | 'price_desc' | 'roi_desc';
}

// ─── Advisor ─────────────────────────────────────────────────────────────────

export interface Advisor {
  id:           string;
  name:         string;
  avatar?:      string;
  specialty:  string[];
  experience:   number;
  rating:       number;
  reviewCount:  number;
  phone:        string;
  email?:       string;
  bio?:         string;
  isVerified?:  boolean;
  cities:       string[];
}

export interface MarketInsight {
  city: string;
  type: 'RESIDENTIAL' | 'COMMERCIAL' | 'LAND' | 'INDUSTRIAL';
  avgPricePerSqft: number;
  priceGrowth: number;
  demandScore: number;
  supplyScore: number;
  recommendationScore: number;
}