export type CurrencyCode = 'EUR' | 'INR' | 'USD' | 'GBP' | 'JPY' | 'CAD' | 'AUD' | 'AED' | 'SGD';

export interface CurrencyRate {
  code: CurrencyCode;
  symbol: string;
  name: string;
  flag: string;
  rateToEUR: number; // 1 EUR = rateToEUR
}

export type TravelStyle = 'budget' | 'balanced' | 'comfort' | 'luxury';

export type TransportPreference = 'public' | 'taxi' | 'rental' | 'walking' | 'mixed';

export interface TimelineStop {
  id: string;
  time: string;
  costEUR: number;
  title: string;
  note: string;
  category: 'transit' | 'food' | 'activity' | 'lodging' | 'leisure';
  icon?: string;
  colorClass?: string;
  isFree?: boolean;
}

export interface DayItinerary {
  dayNumber: number;
  theme: string;
  dayBudgetEUR: number;
  stops: TimelineStop[];
}

export interface Accommodation {
  id: string;
  name: string;
  neighborhood: string;
  city: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  nightlyRateEUR: number;
  totalNights: number;
  perks: string;
  badge?: string;
}

export interface HighlightPlace {
  id: string;
  name: string;
  category: string;
  duration: string;
  costEUR: number;
  slotNote: string;
  imageUrl?: string;
  icon?: string;
  inItinerary: boolean;
}

export interface SpotlightDining {
  id: string;
  name: string;
  category: string;
  priceLevel: string;
  rating: number;
  description: string;
  location: string;
  imageUrl: string;
  tag: string;
}

export interface BudgetBreakdown {
  lodgingEUR: number;
  lodgingPercent: number;
  diningEUR: number;
  diningPercent: number;
  activitiesEUR: number;
  activitiesPercent: number;
  transitEUR: number;
  transitPercent: number;
  shoppingBufferEUR: number;
  shoppingBufferPercent: number;
}

export interface TripPlan {
  id: string;
  destination: string;
  country: string;
  region: string;
  departure: string;
  durationDays: number;
  travelers: number;
  style: TravelStyle;
  transportPreference: TransportPreference;
  preferences: string[];
  totalBudgetEUR: number;
  originalTargetBudgetEUR?: number;
  savedEUR?: number;
  status: 'upcoming' | 'completed' | 'draft';
  daysUntil?: number;
  imageUrl: string;
  versionTag: string;
  createdAt: string;
  bookmarked?: boolean;
  tableReserved?: boolean;
  accommodation: Accommodation;
  highlights: HighlightPlace[];
  diningSpotlight: SpotlightDining;
  days: DayItinerary[];
  budgetBreakdown: BudgetBreakdown;
  optimizerAlert?: {
    title: string;
    description: string;
    savingEUR: number;
    applied: boolean;
  };
}

export interface LoggedExpense {
  id: string;
  tripId: string;
  title: string;
  amountEUR: number;
  category: 'lodging' | 'dining' | 'activities' | 'transit' | 'buffer';
  date: string;
  time: string;
}

export type AppTab = 'home' | 'plan-trip' | 'active-itinerary' | 'my-trips' | 'budget-tools';
