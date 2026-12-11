import React, { useEffect, useState } from 'react';
import { generateAITrip } from '../services/aiTravelService';
import { CURRENCY_RATES, convertToEUR, formatCurrency } from '../services/currencyService';
import { TransportPreference, TravelStyle, TripPlan } from '../types/travel';

interface PlanTripScreenProps {
  initialDestination?: string;
  editingTrip?: TripPlan | null;
  onCancelEdit?: () => void;
  onTripGenerated: (trip: TripPlan) => void;
}

export const PlanTripScreen: React.FC<PlanTripScreenProps> = ({
  initialDestination = '',
  editingTrip = null,
  onCancelEdit,
  onTripGenerated,
}) => {
  const [departure, setDeparture] = useState(editingTrip?.departure || '');
  const [destination, setDestination] = useState(editingTrip?.destination || initialDestination);
  const [travelers, setTravelers] = useState(editingTrip?.travelers || 2);
  const [durationDays, setDurationDays] = useState(editingTrip?.durationDays || 5);
  const [budgetEUR, setBudgetEUR] = useState(editingTrip?.totalBudgetEUR || 1200);
  const [selectedCurrency, setSelectedCurrency] = useState<'EUR' | 'INR' | 'USD' | 'GBP'>('EUR');
  const [budgetInput, setBudgetInput] = useState(
    String(Math.round((editingTrip?.totalBudgetEUR || 1200) * CURRENCY_RATES.EUR.rateToEUR))
  );
  const [style, setStyle] = useState<TravelStyle>(editingTrip?.style || 'balanced');
  const [transportPreference, setTransportPreference] = useState<TransportPreference>(
    editingTrip?.transportPreference || 'public'
  );
  const [preferences, setPreferences] = useState<string[]>(
    editingTrip?.preferences || [
      'History & Culture',
      'Food & Bistros',
      'Budget-friendly',
      'Photography',
    ]
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [destinationTouched, setDestinationTouched] = useState(false);
  const [budgetTouched, setBudgetTouched] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (editingTrip) {
      setDeparture(editingTrip.departure);
      setDestination(editingTrip.destination);
      setTravelers(editingTrip.travelers);
      setDurationDays(editingTrip.durationDays);
      setBudgetEUR(editingTrip.totalBudgetEUR);
      const converted = editingTrip.totalBudgetEUR * CURRENCY_RATES[selectedCurrency].rateToEUR;
      setBudgetInput(String(Math.round(converted)));
      setStyle(editingTrip.style);
      setTransportPreference(editingTrip.transportPreference);
      setPreferences(editingTrip.preferences);
    } else {
      setDeparture('');
      setDestination(initialDestination);
    }
    setDestinationTouched(false);
    setBudgetTouched(false);
    setFormError(null);
  }, [editingTrip, initialDestination]);

  const handleCurrencyChange = (curr: 'EUR' | 'INR' | 'USD' | 'GBP') => {
    setSelectedCurrency(curr);
    const converted = budgetEUR * CURRENCY_RATES[curr].rateToEUR;
    setBudgetInput(converted > 0 ? String(Math.round(converted)) : '');
  };

  const handleBudgetInputChange = (raw: string) => {
    setBudgetInput(raw);
    if (raw.trim() === '') {
      setBudgetEUR(0);
      return;
    }
    const parsed = parseFloat(raw);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      setBudgetEUR(convertToEUR(parsed, selectedCurrency));
    }
  };

  const handleBudgetBlur = () => {
    setBudgetTouched(true);
    const parsed = parseFloat(budgetInput);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setBudgetEUR(0);
      return;
    }
    setBudgetEUR(convertToEUR(parsed, selectedCurrency));
  };

  const allPreferences = [
    { name: 'History & Culture', icon: 'account_balance' },
    { name: 'Food & Bistros', icon: 'restaurant' },
    { name: 'Budget-friendly', icon: 'loyalty' },
    { name: 'Photography', icon: 'photo_camera' },
    { name: 'Adventure', icon: 'hiking' },
    { name: 'Nature', icon: 'park' },
    { name: 'Beaches', icon: 'beach_access' },
    { name: 'Mountains', icon: 'landscape' },
    { name: 'Shopping', icon: 'shopping_bag' },
    { name: 'Nightlife', icon: 'nightlife' },
    { name: 'Family-friendly', icon: 'family_restroom' },
    { name: 'Luxury', icon: 'diamond' },
  ];

  const travelStyles: { id: TravelStyle; title: string; desc: string }[] = [
    { id: 'budget', title: 'Budget', desc: 'Hostels, metro transit, authentic street food' },
    { id: 'balanced', title: 'Balanced', desc: '3-star boutique stays, curated bistros, mixed transit' },
    { id: 'comfort', title: 'Comfort', desc: '4-star hotels, reserved dining, express taxis' },
    { id: 'luxury', title: 'Luxury', desc: '5-star luxury stays, Michelin dining, private chauffeurs' },
  ];

  const transportOptions: { id: TransportPreference; label: string; icon: string }[] = [
    { id: 'public', label: 'Public Transport (Metro/RER)', icon: 'train' },
    { id: 'taxi', label: 'Taxi/Cab', icon: 'local_taxi' },
    { id: 'rental', label: 'Rental Car', icon: 'directions_car' },
    { id: 'walking', label: 'Walking', icon: 'directions_walk' },
    { id: 'mixed', label: 'Mixed', icon: 'shuffle' },
  ];

  const togglePreference = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const perDayPerPersonEUR = budgetEUR / Math.max(1, travelers * durationDays);
  const secondaryCurrency = selectedCurrency === 'INR' ? 'EUR' : 'INR';
  const secondaryEstimate = formatCurrency(budgetEUR, secondaryCurrency);
  const destinationInvalid = destinationTouched && destination.trim().length < 2;
  const budgetInvalid = budgetTouched && budgetEUR <= 0;

  const destinationCity = destination.trim().split(',')[0] || 'your destination';
  const destinationBadge = destination.trim() ? 'Custom Route' : 'Any City or Country';

  const budgetHealthLabel =
    budgetEUR <= 0
      ? 'Enter a trip budget above'
      : perDayPerPersonEUR < 35
      ? 'Lean Budget: Focus on hostels, street food & free sights'
      : perDayPerPersonEUR > 220
      ? 'Generous Budget: Comfort & premium dining ready'
      : 'Budget Health: Realistic & Well-Optimized';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDestinationTouched(true);
    setBudgetTouched(true);
    setFormError(null);

    if (destination.trim().length < 2) {
      setFormError('Please enter any destination city or country (for example: Tokyo, Japan).');
      return;
    }

    if (budgetEUR <= 0) {
      setFormError('Please enter a travel budget greater than 0.');
      return;
    }

    setIsGenerating(true);
    try {
      const generated = await generateAITrip({
        departure: departure.trim() || 'Your City',
        destination: destination.trim(),
        travelers,
        durationDays,
        totalBudgetEUR: budgetEUR,
        style,
        transportPreference,
        preferences,
      });
      onTripGenerated(generated);
    } catch {
      setFormError('Unable to generate itinerary right now. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 pt-4 pb-12 gap-5 animate-fade-in"
    >
      {/* Title Header */}
      <div className="flex flex-col gap-1.5 pt-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#fea619]/20 text-[#684000] font-label-sm">
            <span className="material-symbols-outlined text-[16px] text-[#855300]">smart_toy</span>
            <span>{editingTrip ? 'Editing Saved Plan' : 'Autonomous Trip Architect'}</span>
          </div>
          {editingTrip && onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-3 py-1 rounded-full bg-[#eaedff] text-[#131b2e] font-label-sm hover:bg-[#e2e7ff] cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-[#131b2e]">
          {editingTrip ? `Update ${editingTrip.destination}` : 'Plan Your Trip'}
        </h1>
        <p className="font-body-md text-[#3d4947]">
          Enter any departure city, destination, and custom budget. TripWise builds your day-by-day itinerary.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {/* Origin & Destination Route Card */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xs border border-[#eaedff] flex flex-col gap-4 relative overflow-hidden">
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center pt-2" aria-hidden="true">
              <div className="w-8 h-8 rounded-full bg-[#eaedff] flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
              </div>
              <div className="w-0.5 h-12 bg-[#e2e7ff] my-1" />
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">flight_takeoff</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-4 min-w-0">
              {/* Departure Point */}
              <div className="flex flex-col gap-1">
                <label htmlFor="departure-input" className="font-label-sm text-[#3d4947] flex items-center justify-between">
                  <span>Departure Point</span>
                  <span className="text-tertiary font-label-sm font-semibold">Optional</span>
                </label>
                <div className="bg-[#f2f3ff] rounded-xl px-4 py-2.5 flex items-center justify-between focus-within:ring-2 focus-within:ring-primary/20">
                  <input
                    id="departure-input"
                    className="bg-transparent border-0 outline-none w-full font-headline-sm text-[#131b2e] placeholder:text-[#3d4947]/50"
                    placeholder="e.g. Delhi, India or New York (JFK)"
                    type="text"
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                  />
                  <span className="material-symbols-outlined text-[#bcc9c6] text-[20px]" aria-hidden="true">
                    near_me
                  </span>
                </div>
                <span className="font-body-sm text-[#3d4947] text-[11px]">Type any starting city or airport</span>
              </div>

              {/* Destination */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="destination-input" className="font-label-sm text-[#3d4947]">
                    Destination
                  </label>
                  <span className="bg-[#ffddb8] text-[#2a1700] px-2.5 py-0.5 rounded-full font-label-sm font-semibold">
                    {destinationBadge}
                  </span>
                </div>
                <div
                  className={`bg-[#f2f3ff] rounded-xl px-4 py-2.5 flex items-center justify-between focus-within:ring-2 ${
                    destinationInvalid
                      ? 'ring-2 ring-[#ba1a1a] bg-[#ffdad6]/40'
                      : 'focus-within:ring-primary/20'
                  }`}
                >
                  <input
                    id="destination-input"
                    required
                    aria-invalid={destinationInvalid ? 'true' : 'false'}
                    aria-describedby={destinationInvalid ? 'destination-error' : undefined}
                    className="bg-transparent border-0 outline-none w-full font-headline-sm text-[#131b2e] placeholder:text-[#3d4947]/50"
                    placeholder="e.g. Paris, France or Tokyo, Japan"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    onBlur={() => setDestinationTouched(true)}
                  />
                  <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
                    travel_explore
                  </span>
                </div>
                {destinationInvalid && (
                  <p id="destination-error" className="text-xs font-semibold text-[#ba1a1a]">
                    Error: Enter at least 2 characters for your destination city or region.
                  </p>
                )}
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-tertiary text-[14px]" aria-hidden="true">
                    public
                  </span>
                  <span className="font-body-sm text-tertiary font-semibold text-[11px]">
                    Enter any destination worldwide — itinerary & map adapt automatically
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Travelers & Duration Steppers */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-[#eaedff] flex flex-col justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[#3d4947]">
              <span className="material-symbols-outlined text-[18px]">group</span>
              <span className="font-label-md">Travelers</span>
            </div>

            <div className="flex items-center justify-between bg-[#f2f3ff] rounded-full p-1">
              <button
                aria-label="Decrease travelers"
                onClick={() => setTravelers(Math.max(1, travelers - 1))}
                className="w-8 h-8 rounded-full bg-white text-[#131b2e] flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">remove</span>
              </button>
              <span className="font-headline-sm text-[#131b2e] select-none font-bold">{travelers}</span>
              <button
                aria-label="Increase travelers"
                onClick={() => setTravelers(Math.min(12, travelers + 1))}
                className="w-8 h-8 rounded-full bg-white text-[#131b2e] flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
              </button>
            </div>
            <span className="font-body-sm text-center text-[#3d4947] text-[11px]">
              {travelers === 1 ? 'Solo Adult' : 'Adults'}
            </span>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-xs border border-[#eaedff] flex flex-col justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[#3d4947]">
              <span className="material-symbols-outlined text-[18px]">calendar_today</span>
              <span className="font-label-md">Duration</span>
            </div>

            <div className="flex items-center justify-between bg-[#f2f3ff] rounded-full p-1">
              <button
                aria-label="Decrease days"
                onClick={() => setDurationDays(Math.max(1, durationDays - 1))}
                className="w-8 h-8 rounded-full bg-white text-[#131b2e] flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">remove</span>
              </button>
              <span className="font-headline-sm text-[#131b2e] select-none font-bold">{durationDays}</span>
              <button
                aria-label="Increase days"
                onClick={() => setDurationDays(Math.min(30, durationDays + 1))}
                className="w-8 h-8 rounded-full bg-white text-[#131b2e] flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
              </button>
            </div>
            <span className="font-body-sm text-center text-[#3d4947] text-[11px]">
              {durationDays === 1 ? 'Day' : 'Days'}
            </span>
          </div>
        </div>

        {/* Total Budget & Currency */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xs border border-[#eaedff] flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="budget-input" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">payments</span>
              <span className="font-headline-sm text-[#131b2e]">Total Travel Budget</span>
            </label>

            <div className="flex items-center bg-[#eaedff] p-0.5 rounded-full">
              {(['EUR', 'INR', 'USD', 'GBP'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => handleCurrencyChange(curr)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCurrency === curr
                      ? 'bg-white text-primary shadow-xs'
                      : 'text-[#3d4947] hover:text-[#131b2e]'
                  }`}
                >
                  {curr === 'EUR' ? '€ EUR' : curr === 'INR' ? '₹ INR' : curr === 'USD' ? '$ USD' : '£ GBP'}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#f2f3ff] px-3 py-1.5 rounded-xl flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-tertiary">currency_exchange</span>
            <span className="font-body-sm text-[#3d4947] text-[12px]">
              Entering in {selectedCurrency} ({CURRENCY_RATES[selectedCurrency].symbol}) • Live estimate in{' '}
              {secondaryCurrency} ({CURRENCY_RATES[secondaryCurrency].symbol})
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <div
              className={`relative flex items-center bg-[#f2f3ff] rounded-2xl px-4 py-2.5 gap-2 focus-within:ring-2 ${
                budgetInvalid
                  ? 'ring-2 ring-[#ba1a1a] bg-[#ffdad6]/40'
                  : 'focus-within:ring-primary/20'
              }`}
            >
              <span className="font-headline-lg-mobile text-primary select-none font-bold">
                {CURRENCY_RATES[selectedCurrency].symbol}
              </span>
              <input
                id="budget-input"
                className="w-full bg-transparent border-0 outline-none font-display-mobile text-[#131b2e] tracking-tight font-bold min-w-0"
                type="number"
                min={0.01}
                step="any"
                placeholder="e.g. 500"
                aria-invalid={budgetInvalid ? 'true' : 'false'}
                aria-describedby={budgetInvalid ? 'budget-error' : undefined}
                value={budgetInput}
                onChange={(e) => handleBudgetInputChange(e.target.value)}
                onBlur={handleBudgetBlur}
              />
              <div className="bg-[#85f8c4] text-[#002114] px-3 py-1 rounded-full font-label-sm whitespace-nowrap shadow-xs font-bold shrink-0">
                ≈ {secondaryEstimate} {secondaryCurrency}
              </div>
            </div>

            {budgetInvalid && (
              <p id="budget-error" className="text-xs font-semibold text-[#ba1a1a]">
                Error: Enter a budget amount greater than 0.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-1 pt-1">
              <div className="inline-flex items-center gap-1.5 bg-[#89f5e7] text-[#00201d] px-3 py-1 rounded-full font-label-sm font-bold">
                <span className="material-symbols-outlined text-[16px]">savings</span>
                <span>Target: {formatCurrency(perDayPerPersonEUR, selectedCurrency)}/day per person</span>
              </div>
              <span className="font-body-sm text-[#3d4947] text-[11px]">Any amount allowed • Excl. airfare</span>
            </div>
          </div>
        </div>

        {/* Travel Preferences */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xs border border-[#eaedff] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">interests</span>
              <span className="font-headline-sm text-[#131b2e]">Travel Preferences</span>
            </div>
            <span className="font-label-sm text-primary font-bold">{preferences.length} selected</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {allPreferences.map((pref) => {
              const isSelected = preferences.includes(pref.name);
              return (
                <button
                  key={pref.name}
                  onClick={() => togglePreference(pref.name)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-label-md text-[13px] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-[#eaedff] text-[#3d4947] hover:bg-[#e2e7ff]'
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">{pref.icon}</span>
                  <span>{pref.name}</span>
                  {isSelected && <span className="material-symbols-outlined text-[16px]">check</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Travel Style */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xs border border-[#eaedff] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">hotel_class</span>
              <span className="font-headline-sm text-[#131b2e]">Travel Style</span>
            </div>
            <span className="font-body-sm text-tertiary font-bold text-[12px] capitalize">{style} tier</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {travelStyles.map((item) => {
              const isSelected = style === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setStyle(item.id)}
                  className={`text-left p-3.5 rounded-2xl cursor-pointer transition-all flex flex-col justify-between gap-1 border ${
                    isSelected
                      ? 'bg-[#89f5e7]/30 border-primary shadow-xs'
                      : 'bg-[#f2f3ff] border-transparent hover:bg-[#eaedff]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`font-headline-sm ${isSelected ? 'text-primary font-bold' : 'text-[#131b2e]'}`}>
                      {item.title}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isSelected ? 'text-primary material-fill' : 'text-[#bcc9c6] opacity-30'
                      }`}
                    >
                      check_circle
                    </span>
                  </div>
                  <p className={`font-body-sm text-[12px] leading-snug ${isSelected ? 'text-[#131b2e]' : 'text-[#3d4947]'}`}>
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transportation Preference */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xs border border-[#eaedff] flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">directions_subway</span>
            <span className="font-headline-sm text-[#131b2e]">Primary Transportation</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {transportOptions.map((opt) => {
              const isSelected = transportPreference === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setTransportPreference(opt.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-label-md text-[13px] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-[#eaedff] text-[#3d4947] hover:bg-[#e2e7ff]'
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Summary Banner */}
        <div className="bg-[#e2e7ff] rounded-2xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-[#85f8c4] text-[#002114] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label-md text-[#131b2e] font-bold">{budgetHealthLabel}</span>
            <p className="font-body-sm text-[#3d4947] text-[12px]">
              Estimated coverage: Accommodations + Daily Food + Top Sights in {destinationCity}
            </p>
          </div>
        </div>

        {formError && (
          <div role="alert" className="p-3 rounded-xl bg-[#ffdad6] text-[#93000a] font-label-md text-center">
            {formError}
          </div>
        )}

        {/* Primary CTA Button */}
        <div className="pt-2 pb-6 flex flex-col gap-2.5">
          <button
            disabled={isGenerating}
            className="w-full h-14 rounded-full bg-primary hover:bg-[#005049] disabled:opacity-60 text-white font-headline-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/25 active:scale-[0.98] transition-all cursor-pointer"
            type="submit"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Architecting Custom Itinerary...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px] text-[#89f5e7]">auto_awesome</span>
                <span>{editingTrip ? 'Update My Trip' : 'Generate My Trip'}</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[#3d4947]">
            <span className="material-symbols-outlined text-[14px] text-tertiary">lock</span>
            <span className="font-body-sm text-[12px]">
              Smart allocation balanced across stay, food, transit, and activities
            </span>
          </div>
        </div>
      </div>
    </form>
  );
};
