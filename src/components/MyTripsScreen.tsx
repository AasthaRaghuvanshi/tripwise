import React, { useState } from 'react';
import { CURRENCY_RATES, convertBetweenCurrencies, formatCurrency } from '../services/currencyService';
import { CurrencyCode, TripPlan } from '../types/travel';

interface MyTripsScreenProps {
  trips: TripPlan[];
  onSelectTrip: (trip: TripPlan) => void;
  onEditTrip: (trip: TripPlan) => void;
  onDeleteTrip: (tripId: string) => void;
  onToggleBookmark: (tripId: string) => void;
  onPlanNewTrip: () => void;
  onRestoreDefaults: () => void;
}

export const MyTripsScreen: React.FC<MyTripsScreenProps> = ({
  trips,
  onSelectTrip,
  onEditTrip,
  onDeleteTrip,
  onToggleBookmark,
  onPlanNewTrip,
  onRestoreDefaults,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'upcoming' | 'completed'>('all');

  const [fromAmount, setFromAmount] = useState<number>(1150);
  const [fromCurr, setFromCurr] = useState<CurrencyCode>('EUR');
  const [toCurr, setToCurr] = useState<CurrencyCode>('INR');
  const [swapRotating, setSwapRotating] = useState(false);

  const convertedAmount = convertBetweenCurrencies(fromAmount, fromCurr, toCurr);

  const handleSwap = () => {
    setSwapRotating(true);
    setFromCurr(toCurr);
    setToCurr(fromCurr);
    setTimeout(() => setSwapRotating(false), 300);
  };

  const filteredTrips = trips.filter((trip) => {
    const matchesFilter = activeFilter === 'all' || trip.status === activeFilter;
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !query ||
      trip.destination.toLowerCase().includes(query) ||
      trip.country.toLowerCase().includes(query) ||
      trip.preferences.some((p) => p.toLowerCase().includes(query));
    return matchesFilter && matchesQuery;
  });

  const upcomingCount = trips.filter((t) => t.status === 'upcoming').length;
  const completedCount = trips.filter((t) => t.status === 'completed').length;

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 pt-4 pb-16 gap-6 animate-fade-in">
      {/* Header Title & Subtitle */}
      <div className="flex flex-col gap-1 pt-2">
        <div className="flex items-center justify-between">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-[#131b2e] font-bold">
            My Saved Trips
          </h1>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#e2e7ff] text-primary font-label-sm font-bold">
            {trips.length} {trips.length === 1 ? 'Plan' : 'Plans'}
          </span>
        </div>
        <p className="font-body-md text-[#3d4947]">
          Access your AI-planned trips, monitor real-time currency fluctuations, and edit plans.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-2.5">
        <div className="relative flex items-center w-full">
          <span className="material-symbols-outlined absolute left-4 text-[#3d4947] text-[20px] pointer-events-none">
            search
          </span>
          <input
            aria-label="Search trips"
            className="w-full bg-white text-[#131b2e] placeholder:text-[#3d4947]/60 font-body-md pl-11 pr-4 py-3 rounded-2xl shadow-xs border border-[#eaedff] focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            placeholder="Search trips by destination or tag..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(
            [
              { id: 'all', label: 'All Trips', count: trips.length },
              { id: 'upcoming', label: 'Upcoming', count: upcomingCount },
              { id: 'completed', label: 'Past', count: completedCount },
            ] as const
          ).map((pill) => {
            const isActive = activeFilter === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => setActiveFilter(pill.id)}
                className={`px-4 py-2 rounded-full font-label-md shadow-xs shrink-0 transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#283044] text-white font-bold'
                    : 'bg-white text-[#3d4947] hover:text-[#131b2e] border border-[#eaedff]'
                }`}
                type="button"
              >
                <span>{pill.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#eaedff] text-[#3d4947]'
                  }`}
                >
                  {pill.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Trips List */}
      <div className="flex flex-col gap-4">
        {filteredTrips.map((trip, index) => {
          const isFeatured = index === 0;
          const primaryCurrency: CurrencyCode = trip.destination.toLowerCase().includes('tokyo')
            ? 'JPY'
            : trip.destination.toLowerCase().includes('bali')
            ? 'USD'
            : 'EUR';

          if (isFeatured) {
            return (
              <div
                key={trip.id}
                className="flex flex-col bg-white rounded-3xl shadow-xs border border-[#eaedff] overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative w-full h-48 overflow-hidden">
                  <img
                    alt={trip.destination}
                    className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
                    src={trip.imageUrl}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#283044]/80 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#fea619] text-[#684000] font-label-sm shadow-xs flex items-center gap-1 backdrop-blur-md font-bold">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      <span>
                        {trip.status === 'completed'
                          ? 'Completed'
                          : `Upcoming • In ${trip.daysUntil || 18} Days`}
                      </span>
                    </span>

                    <button
                      type="button"
                      aria-label={trip.bookmarked ? 'Remove bookmark' : 'Bookmark trip'}
                      aria-pressed={Boolean(trip.bookmarked)}
                      onClick={() => onToggleBookmark(trip.id)}
                      className="w-8 h-8 rounded-full bg-[#283044]/60 text-white flex items-center justify-center backdrop-blur-md hover:bg-[#283044]/80 transition-colors cursor-pointer"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          trip.bookmarked ? 'text-[#fea619] material-fill' : 'text-white'
                        }`}
                      >
                        favorite
                      </span>
                    </button>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex flex-col text-white">
                    <div className="flex items-center gap-1 text-[#89f5e7]">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      <span className="font-label-md tracking-wide uppercase font-bold">{trip.country}</span>
                    </div>
                    <h2 className="font-headline-md text-white font-bold leading-tight">{trip.destination}</h2>
                  </div>
                </div>

                <div className="p-4 md:p-5 flex flex-col gap-4">
                  <div className="grid grid-cols-3 gap-1 bg-[#f2f3ff] p-2.5 rounded-2xl">
                    <div className="flex flex-col items-center justify-center py-1">
                      <span className="material-symbols-outlined text-primary text-[20px] mb-0.5">calendar_today</span>
                      <span className="font-label-md text-[#131b2e] font-bold">{trip.durationDays} Days</span>
                      <span className="font-label-sm text-[#3d4947] text-[11px]">Duration</span>
                    </div>

                    <div className="flex flex-col items-center justify-center py-1 border-x border-[#bcc9c6]/30">
                      <span className="material-symbols-outlined text-primary text-[20px] mb-0.5">group</span>
                      <span className="font-label-md text-[#131b2e] font-bold">
                        {trip.travelers} {trip.travelers === 1 ? 'Adult' : 'Adults'}
                      </span>
                      <span className="font-label-sm text-[#3d4947] text-[11px]">Travelers</span>
                    </div>

                    <div className="flex flex-col items-center justify-center py-1">
                      <span className="material-symbols-outlined text-tertiary text-[20px] mb-0.5">
                        account_balance_wallet
                      </span>
                      <span className="font-label-md text-[#131b2e] font-bold truncate">
                        {formatCurrency(trip.totalBudgetEUR, primaryCurrency)}
                      </span>
                      <span className="font-label-sm text-[#3d4947] text-[11px] truncate">
                        {formatCurrency(trip.totalBudgetEUR, 'INR')} INR
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[#3d4947] font-label-sm px-1">
                    <span className="flex items-center gap-1 text-tertiary font-bold">
                      <span className="material-symbols-outlined text-[15px]">verified</span>
                      <span>{trip.versionTag}</span>
                    </span>
                    <span>Created {trip.createdAt}</span>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      onClick={() => onSelectTrip(trip)}
                      className="w-full h-12 px-4 bg-primary hover:bg-[#005049] text-white rounded-xl font-label-lg flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99] cursor-pointer"
                      type="button"
                    >
                      <span>View Full Itinerary</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onEditTrip(trip)}
                        className="h-10 px-3 bg-[#f2f3ff] hover:bg-[#eaedff] text-[#131b2e] rounded-xl font-label-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px] text-[#3d4947]">tune</span>
                        <span>Edit Params</span>
                      </button>

                      <button
                        onClick={() => onDeleteTrip(trip.id)}
                        className="h-10 px-3 bg-[#ffdad6]/40 hover:bg-[#ffdad6] text-[#ba1a1a] rounded-xl font-label-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete_outline</span>
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={trip.id}
              className="flex flex-col bg-white rounded-3xl shadow-xs border border-[#eaedff] p-4 md:p-5 gap-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-xs">
                    <img alt={trip.destination} className="w-full h-full object-cover" src={trip.imageUrl} />
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`font-label-sm flex items-center gap-1 font-bold ${
                        trip.status === 'completed' ? 'text-[#3d4947]' : 'text-tertiary'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      <span>
                        {trip.status === 'completed'
                          ? 'Completed Trip'
                          : `Upcoming • In ${trip.daysUntil || 30} Days`}
                      </span>
                    </span>
                    <h3 className="font-headline-sm text-[#131b2e] font-bold leading-snug">{trip.destination}</h3>
                    <span className="font-body-sm text-[#3d4947] text-[12px] capitalize">
                      {trip.style} Style • {trip.country}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={trip.bookmarked ? 'Remove bookmark' : 'Bookmark trip'}
                    aria-pressed={Boolean(trip.bookmarked)}
                    onClick={() => onToggleBookmark(trip.id)}
                    className="w-8 h-8 rounded-full bg-[#f2f3ff] flex items-center justify-center cursor-pointer hover:bg-[#eaedff]"
                  >
                    <span
                      className={`material-symbols-outlined text-[17px] ${
                        trip.bookmarked ? 'text-[#fea619] material-fill' : 'text-[#3d4947]'
                      }`}
                    >
                      favorite
                    </span>
                  </button>
                  <span className="px-3 py-1 rounded-full bg-[#eaedff] text-primary font-label-sm font-bold">
                    {trip.durationDays} Days
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between bg-[#f2f3ff] px-4 py-2.5 rounded-2xl font-label-sm text-[#3d4947]">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#131b2e]">
                    {trip.travelers === 1 ? 'person' : 'groups'}
                  </span>
                  <span>
                    {trip.travelers} {trip.travelers === 1 ? 'Solo Traveler' : 'Travelers'}
                  </span>
                </div>
                <div className="flex items-center gap-1 font-bold">
                  <span className="text-tertiary">
                    {formatCurrency(trip.totalBudgetEUR, primaryCurrency)} {primaryCurrency}
                  </span>
                  <span className="text-[#3d4947] font-normal text-xs">
                    ({formatCurrency(trip.totalBudgetEUR, 'INR')} INR)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  onClick={() => onSelectTrip(trip)}
                  className="h-10 bg-primary/10 hover:bg-primary/20 text-primary font-bold rounded-xl font-label-md flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  type="button"
                >
                  <span>View</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>

                <button
                  onClick={() => onEditTrip(trip)}
                  className="h-10 bg-[#f2f3ff] hover:bg-[#eaedff] text-[#131b2e] font-semibold rounded-xl font-label-md flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px] text-[#3d4947]">edit</span>
                  <span>Edit</span>
                </button>

                <button
                  onClick={() => onDeleteTrip(trip.id)}
                  className="h-10 bg-[#ffdad6]/40 hover:bg-[#ffdad6] text-[#ba1a1a] font-semibold rounded-xl font-label-md flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">delete_outline</span>
                  <span>Remove</span>
                </button>
              </div>
            </div>
          );
        })}

        {filteredTrips.length === 0 && (
          <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xs border border-[#eaedff] text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#eaedff] flex items-center justify-center text-[#3d4947]">
              <span className="material-symbols-outlined text-[28px]">travel_explore</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline-sm text-[#131b2e] font-bold">
                {trips.length === 0 ? 'No saved trips yet' : 'No matching trips'}
              </h3>
              <p className="font-body-sm text-[#3d4947]">
                {trips.length === 0
                  ? 'Plan a new AI budget itinerary or restore the sample itineraries.'
                  : 'Try searching for a different city or filter.'}
              </p>
            </div>
            {trips.length === 0 && (
              <button
                type="button"
                onClick={onRestoreDefaults}
                className="px-4 py-2 rounded-full bg-[#eaedff] text-primary font-label-md font-bold cursor-pointer hover:bg-[#e2e7ff]"
              >
                Restore Sample Trips
              </button>
            )}
          </div>
        )}
      </div>

      {/* Live Currency Converter Tool Card */}
      <div className="flex flex-col bg-white rounded-3xl shadow-xs border border-[#eaedff] p-4 md:p-5 gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#85f8c4] text-[#002114] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">currency_exchange</span>
            </div>
            <div>
              <h2 className="font-headline-sm text-[#131b2e] font-bold">Live Currency Converter</h2>
              <span className="font-label-sm text-tertiary flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                <span>
                  1 {fromCurr} ={' '}
                  {(CURRENCY_RATES[toCurr].rateToEUR / CURRENCY_RATES[fromCurr].rateToEUR).toFixed(2)} {toCurr}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 bg-[#f2f3ff] p-3 md:p-4 rounded-2xl">
          <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-xs border border-[#eaedff]">
            <div className="flex items-center gap-2">
              <span className="font-headline-sm text-primary font-bold">
                {CURRENCY_RATES[fromCurr]?.symbol || '€'}
              </span>
              <input
                aria-label="Amount to convert"
                className="w-28 bg-transparent font-headline-sm text-[#131b2e] font-bold focus:outline-none"
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(Math.max(0, parseFloat(e.target.value) || 0))}
              />
            </div>

            <div className="relative flex items-center gap-1 bg-[#eaedff] px-3 py-1.5 rounded-full text-[#131b2e] font-label-md font-bold cursor-pointer">
              <span>{fromCurr}</span>
              <select
                aria-label="From Currency"
                value={fromCurr}
                onChange={(e) => setFromCurr(e.target.value as CurrencyCode)}
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
              >
                {Object.keys(CURRENCY_RATES).map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </div>
          </div>

          <div className="flex justify-center -my-2.5 relative z-10">
            <button
              aria-label="Swap currencies"
              onClick={handleSwap}
              className={`w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer ${
                swapRotating ? 'rotate-180' : ''
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">swap_vert</span>
            </button>
          </div>

          <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-xs border border-[#eaedff]">
            <div className="flex items-center gap-2">
              <span className="font-headline-sm text-tertiary font-bold">
                {CURRENCY_RATES[toCurr]?.symbol || '₹'}
              </span>
              <input
                aria-label="Converted amount"
                className="w-32 bg-transparent font-headline-sm text-[#131b2e] font-bold focus:outline-none"
                readOnly
                type="text"
                value={
                  toCurr === 'INR'
                    ? convertedAmount.toLocaleString('en-IN')
                    : convertedAmount.toLocaleString()
                }
              />
            </div>

            <div className="relative flex items-center gap-1 bg-[#eaedff] px-3 py-1.5 rounded-full text-[#131b2e] font-label-md font-bold cursor-pointer">
              <span>{toCurr}</span>
              <select
                aria-label="To Currency"
                value={toCurr}
                onChange={(e) => setToCurr(e.target.value as CurrencyCode)}
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
              >
                {Object.keys(CURRENCY_RATES).map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-label-sm text-[#3d4947] font-semibold">Quick Convert Baseline:</span>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {(['USD', 'GBP', 'JPY', 'CAD', 'AUD', 'AED', 'SGD'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                onClick={() => setToCurr(code)}
                className={`px-3 py-1.5 rounded-full font-label-sm shrink-0 transition-colors cursor-pointer ${
                  toCurr === code
                    ? 'bg-[#89f5e7] text-[#00201d] font-bold'
                    : 'bg-[#e2e7ff] text-[#131b2e] hover:bg-[#89f5e7] hover:text-[#00201d]'
                }`}
                type="button"
              >
                {code} ({CURRENCY_RATES[code]?.symbol})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Plan a New Trip Floating Action Dock */}
      <div className="pt-2 pb-4 flex justify-center w-full">
        <button
          onClick={onPlanNewTrip}
          className="w-full max-w-sm h-14 bg-gradient-to-r from-primary to-[#008378] text-white rounded-full font-headline-sm shadow-xl flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
          type="button"
        >
          <span className="material-symbols-outlined text-[22px]">add</span>
          <span>Plan a New Trip</span>
        </button>
      </div>
    </div>
  );
};
