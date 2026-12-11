import { INITIAL_TRIPS } from '../data/mockTrips';
import { LoggedExpense, TripPlan } from '../types/travel';

const TRIPS_STORAGE_KEY = 'tripwise.trips.v1';
const ACTIVE_TRIP_STORAGE_KEY = 'tripwise.activeTripId.v1';
const EXPENSES_STORAGE_KEY = 'tripwise.expenses.v1';

export const INITIAL_EXPENSES: LoggedExpense[] = [
  {
    id: 'exp-1',
    tripId: 'paris-france',
    title: 'Morning Bakery & Coffee (Montmartre)',
    amountEUR: 8.5,
    category: 'dining',
    date: 'Today',
    time: '09:15 AM'
  },
  {
    id: 'exp-2',
    tripId: 'paris-france',
    title: 'Paris Navigo Easy 10-T+ Pack',
    amountEUR: 17.3,
    category: 'transit',
    date: 'Today',
    time: '10:05 AM'
  },
  {
    id: 'exp-3',
    tripId: 'paris-france',
    title: 'Tuileries Gardens Gelato',
    amountEUR: 5.0,
    category: 'dining',
    date: 'Yesterday',
    time: '03:40 PM'
  }
];

function safeReadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJSON<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function loadStoredTrips(): TripPlan[] {
  const parsed = safeReadJSON<TripPlan[]>(TRIPS_STORAGE_KEY, INITIAL_TRIPS);
  return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_TRIPS;
}

export function saveStoredTrips(trips: TripPlan[]): void {
  safeWriteJSON(TRIPS_STORAGE_KEY, trips);
}

export function loadActiveTripId(trips: TripPlan[]): string {
  const storedId = safeReadJSON<string | null>(ACTIVE_TRIP_STORAGE_KEY, null);
  if (storedId && trips.some((t) => t.id === storedId)) {
    return storedId;
  }
  return trips[0]?.id ?? '';
}

export function saveActiveTripId(tripId: string): void {
  safeWriteJSON(ACTIVE_TRIP_STORAGE_KEY, tripId);
}

export function loadStoredExpenses(): LoggedExpense[] {
  const parsed = safeReadJSON<LoggedExpense[]>(EXPENSES_STORAGE_KEY, INITIAL_EXPENSES);
  return Array.isArray(parsed) ? parsed : INITIAL_EXPENSES;
}

export function saveStoredExpenses(expenses: LoggedExpense[]): void {
  safeWriteJSON(EXPENSES_STORAGE_KEY, expenses);
}
