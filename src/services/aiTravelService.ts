import {
  BudgetBreakdown,
  DayItinerary,
  TransportPreference,
  TravelStyle,
  TripPlan,
} from '../types/travel';
import { INITIAL_TRIPS } from '../data/mockTrips';

export interface PlanParams {
  departure: string;
  destination: string;
  travelers: number;
  durationDays: number;
  totalBudgetEUR: number;
  style: TravelStyle;
  transportPreference: TransportPreference;
  preferences: string[];
}

function computeBudgetBreakdown(totalBudgetEUR: number, style: TravelStyle): BudgetBreakdown {
  const lodgingPercent = style === 'budget' ? 36 : style === 'luxury' ? 52 : style === 'comfort' ? 48 : 45;
  const diningPercent = style === 'budget' ? 26 : style === 'luxury' ? 24 : 25;
  const activitiesPercent = 14;
  const transitPercent = 10;
  const shoppingBufferPercent = 100 - (lodgingPercent + diningPercent + activitiesPercent + transitPercent);

  const lodgingEUR = Math.round((totalBudgetEUR * lodgingPercent) / 100);
  const diningEUR = Math.round((totalBudgetEUR * diningPercent) / 100);
  const activitiesEUR = Math.round((totalBudgetEUR * activitiesPercent) / 100);
  const transitEUR = Math.round((totalBudgetEUR * transitPercent) / 100);
  const shoppingBufferEUR = Math.max(0, totalBudgetEUR - (lodgingEUR + diningEUR + activitiesEUR + transitEUR));

  return {
    lodgingEUR,
    lodgingPercent,
    diningEUR,
    diningPercent,
    activitiesEUR,
    activitiesPercent,
    transitEUR,
    transitPercent,
    shoppingBufferEUR,
    shoppingBufferPercent,
  };
}

function getTransportStopLabel(pref: TransportPreference): { title: string; note: string; cost: number } {
  switch (pref) {
    case 'walking':
      return { title: 'Scenic Footpath & Historic Boulevard Walk', note: 'Zero-emission pedestrian exploration route', cost: 0 };
    case 'taxi':
      return { title: 'Express Curbside Cab Transfer', note: 'Direct door-to-door city center ride', cost: 14.5 };
    case 'rental':
      return { title: 'Compact City Car & Park-and-Ride', note: 'Day parking near central transit ring', cost: 18.0 };
    case 'mixed':
      return { title: 'Smart Metro + Evening Rideshare', note: 'Balances speed and daily transit budget', cost: 6.5 };
    default:
      return { title: 'Morning Metro / City Transit Pass', note: 'Fast eco-friendly connection via local pass', cost: 2.5 };
  }
}

function buildGeneratedDays(
  destCity: string,
  durationDays: number,
  totalBudgetEUR: number,
  transportPreference: TransportPreference,
  preferences: string[]
): DayItinerary[] {
  const transport = getTransportStopLabel(transportPreference);
  const dayBudget = Number((totalBudgetEUR / Math.max(1, durationDays)).toFixed(2));
  const focusTag = preferences[0] || 'Cultural Landmarks';

  return Array.from({ length: durationDays }).map((_, idx) => {
    const dayNum = idx + 1;
    return {
      dayNumber: dayNum,
      theme:
        dayNum === 1
          ? `Arrival & ${destCity} Center Orientation`
          : dayNum === durationDays
          ? `Panoramic Viewpoint & Local Markets`
          : `${focusTag} & Neighborhood Gems`,
      dayBudgetEUR: dayBudget,
      stops: [
        {
          id: `stop-${dayNum}-1`,
          time: '09:00 AM',
          costEUR: transport.cost,
          isFree: transport.cost === 0,
          title: transport.title,
          note: transport.note,
          category: 'transit',
          colorClass: 'bg-primary',
        },
        {
          id: `stop-${dayNum}-2`,
          time: '11:00 AM',
          costEUR: 12.0,
          title: `Local Artisan Bakery & Traditional Brunch`,
          note: `Neighborhood café matched to daily food target`,
          category: 'food',
          colorClass: 'bg-secondary-container',
        },
        {
          id: `stop-${dayNum}-3`,
          time: '02:00 PM',
          costEUR: dayNum % 2 === 0 ? 0 : 15.0,
          isFree: dayNum % 2 === 0,
          title:
            dayNum % 2 === 0
              ? `Free Architectural Walking Loop & Public Gardens`
              : `${destCity} Landmark Entry & ${focusTag}`,
          note: `Pre-timed budget route avoiding peak queues`,
          category: 'activity',
          colorClass: 'bg-tertiary',
        },
        {
          id: `stop-${dayNum}-4`,
          time: '07:30 PM',
          costEUR: 22.0,
          title: `Sunset Vista & Evening Local Bistro`,
          note: `Curated regional table within budget`,
          category: 'food',
          colorClass: 'bg-primary-container',
        },
      ],
    };
  });
}

export async function generateAITrip(params: PlanParams): Promise<TripPlan> {
  const destName = params.destination.trim() || 'Paris, France';
  const cleanDest = destName.toLowerCase();
  const destCity = destName.split(',')[0].trim() || destName;
  const durationDays = Math.max(1, Math.min(30, Math.round(params.durationDays)));
  const travelers = Math.max(1, Math.min(12, Math.round(params.travelers)));
  const totalBudgetEUR = Math.max(0.01, Number(params.totalBudgetEUR.toFixed(2)));
  const breakdown = computeBudgetBreakdown(totalBudgetEUR, params.style);
  const originalTargetBudgetEUR = Number((totalBudgetEUR * 1.06).toFixed(2));
  const savedEUR = Number(Math.max(0, originalTargetBudgetEUR - totalBudgetEUR).toFixed(2));

  // Match predefined template only when destination matches one of the built-in template cities
  const templateMatch = INITIAL_TRIPS.find((t) => cleanDest.includes(t.destination.split(',')[0].toLowerCase()));
  if (templateMatch) {
    const base = structuredClone(templateMatch) as TripPlan;
    base.id = `${destCity.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    base.destination = destName;
    base.departure = params.departure.trim() || base.departure;
    base.travelers = travelers;
    base.durationDays = durationDays;
    base.style = params.style;
    base.transportPreference = params.transportPreference;
    base.preferences = params.preferences;
    base.totalBudgetEUR = totalBudgetEUR;
    base.originalTargetBudgetEUR = originalTargetBudgetEUR;
    base.savedEUR = savedEUR;
    base.status = 'upcoming';
    base.createdAt = 'Just now';
    base.versionTag = 'AI Plan v3.2 (Customized)';
    base.bookmarked = false;
    base.tableReserved = false;
    base.budgetBreakdown = breakdown;
    base.accommodation.totalNights = durationDays;
    base.accommodation.nightlyRateEUR = Number((breakdown.lodgingEUR / durationDays).toFixed(2));

    const extraDaysNeeded = Math.max(0, durationDays - base.days.length);
    const trimmedDays = base.days.slice(0, durationDays).map((day) => ({
      ...day,
      dayBudgetEUR: Number((totalBudgetEUR / durationDays).toFixed(2)),
    }));
    const appendedDays =
      extraDaysNeeded > 0
        ? buildGeneratedDays(
            destCity,
            durationDays,
            totalBudgetEUR,
            params.transportPreference,
            params.preferences
          ).slice(trimmedDays.length)
        : [];
    base.days = [...trimmedDays, ...appendedDays];

    if (base.optimizerAlert) {
      base.optimizerAlert.applied = false;
    }
    return base;
  }

  return {
    id: `trip-${Date.now()}`,
    destination: destName,
    country: destName.includes(',') ? destName.split(',')[1].trim() : 'Destination',
    region: 'Popular Travel Corridor',
    departure: params.departure.trim() || 'Local Hub',
    durationDays,
    travelers,
    style: params.style,
    transportPreference: params.transportPreference,
    preferences: params.preferences,
    totalBudgetEUR,
    originalTargetBudgetEUR,
    savedEUR,
    status: 'upcoming',
    daysUntil: 18,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvnemR7rKsRtrywboPuBpS3UjoBldtiABmn61PBpwoa-FGRfSvEfaKVOzaX0Xly40aHDI_lWz9Q5uItcYlC0UBVLR6iF-eCCyGwtYOq17G_4TZd_Pjhfij3cuq7rj1BG7f26Za0gQUz7nzl5K8b0eH-6pyqmph0Ft8oCRBUCnWB-asUOYgrW1mn3yb0Q8cnaiUzLgDeva0mSxQ8cTCBvv5kD6TjxLyOr1OnzuUj1NdIe8AMlYmRGWaZA',
    versionTag: 'AI Plan v3.2 (Smart Match)',
    createdAt: 'Just now',
    bookmarked: false,
    tableReserved: false,
    budgetBreakdown: breakdown,
    optimizerAlert: {
      title: 'AI Budget Optimizer',
      description: `Switching to local tourist transit day-passes saves ~€${Number((breakdown.transitEUR * 0.22).toFixed(2))} across your ${durationDays}-day stay.`,
      savingEUR: Number((breakdown.transitEUR * 0.22).toFixed(2)),
      applied: false,
    },
    accommodation: {
      id: `acc-${Date.now()}`,
      name: `${destCity} Boutique Stay & Heritage Suites`,
      neighborhood: 'Historic District',
      city: destCity,
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCYDtyKY5j8tnwIueyIZYaguXDa-trN5iVHF-ZJP2qfe2xZhhooWMJtkzPKcpO-jA2E1Y_SMURk_J4_plMJQIaL83pMTwxNcttIE_iWWomC9svU15a7wq6QDTA8ha4L2lWe9-O8nYLhDh-XTZtu-4ZFv_ziX8z9F6Nph-TIGC7vOL59CIUyg9Hxybv_LThoLAZpkJRqIh0JX75VTMpmv7zXMfr7RKDf3Bw0pcgIRFVoOqO9PPJRtKJaJQ',
      rating: 4.8,
      reviewsCount: 240,
      nightlyRateEUR: Number((breakdown.lodgingEUR / durationDays).toFixed(2)),
      totalNights: durationDays,
      perks: 'Complimentary morning breakfast & central transit access',
      badge: 'Best Value',
    },
    highlights: [
      {
        id: `hl-1-${Date.now()}`,
        name: `${destCity} Main National Gallery & Plaza`,
        category: 'History & Culture',
        duration: '3.0 hrs duration',
        costEUR: 16,
        slotNote: 'Morning fast-track slot',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuA4AZrcDm4iRsAAuwceRFQRjm1_sGER1qqK43Zxgx5j0dWFOOlfq4iSIXzixYDQpawp7iu90ZIacTB4HFeIwUmYCOTgVlpM4l91vmDqX3pxeeIXwEXgCAI77SiLShIzRs1vR4U8Tt4SHCsqSXqgF9VQtap9bLcwAmJO2TWAx7gc7QhwI6CpGYdlU8XqxO5jA7dkX48-POQhmJTDR7NjoSGAebgSCzjDkNr1ShKz9xYyEYMvJ8Ltmz4DXg',
        inItinerary: true,
      },
      {
        id: `hl-2-${Date.now()}`,
        name: `${destCity} Old Town Panoramic Bell Tower`,
        category: 'Scenic Vista',
        duration: '1.5 hrs',
        costEUR: 8.5,
        slotNote: 'Golden hour viewing ticket',
        icon: 'location_city',
        inItinerary: true,
      },
    ],
    diningSpotlight: {
      id: `ds-1-${Date.now()}`,
      name: `La Terrazza Antica & Bistro`,
      category: 'Local Traditional',
      priceLevel: '€€',
      rating: 4.8,
      description: `Authentic local specialties in ${destCity} with fresh artisan bread and curated seasonal plates.`,
      location: `Piazza Centrale, ${destCity}`,
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBmjjyAzwfqra9QEAahInxeUgygO64wO6p8mwubbbJubjH7fbWoqxuyHiPM13MPyaZhG7-uAj6rtYK1dPXbt0hO5E1EWYKuxA9fHb4_WIrqPlAvDQelws82IPq6b14HUB2-AmSMOg98zh4Ex4rDLgBL2yHqqTMIjFcMb01M3vm_1dNLmsKsEUumjEIz_Wpmr3q0tNTUL2IGwUt4erB5FtW28PxlpFmG5qA9Rog2KWiczZry9ew3WzpMBA',
      tag: 'Chef Pick',
    },
    days: buildGeneratedDays(destCity, durationDays, totalBudgetEUR, params.transportPreference, params.preferences),
  };
}
