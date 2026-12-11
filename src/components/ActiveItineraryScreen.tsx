import React, { useEffect, useState } from 'react';
import { formatCurrency } from '../services/currencyService';
import { CurrencyCode, TripPlan } from '../types/travel';
import { ModalDialog } from './ModalDialog';

interface ActiveItineraryScreenProps {
  trip: TripPlan | null;
  onUpdateTrip: (trip: TripPlan) => void;
  onEditParams: () => void;
  onBackToTrips: () => void;
  onPlanNewTrip: () => void;
}

export const ActiveItineraryScreen: React.FC<ActiveItineraryScreenProps> = ({
  trip,
  onUpdateTrip,
  onEditParams,
  onBackToTrips,
  onPlanNewTrip,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('EUR');
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [optimizerDismissed, setOptimizerDismissed] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showStayModal, setShowStayModal] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    setActiveDayIndex(0);
    setOptimizerDismissed(false);
  }, [trip?.id]);

  if (!trip) {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto px-4 py-16 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#eaedff] flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[32px]">map</span>
        </div>
        <h1 className="font-headline-md text-[#131b2e]">No Active Itinerary Selected</h1>
        <p className="font-body-md text-[#3d4947]">
          Create a custom AI budget trip or select one from your saved trips.
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPlanNewTrip}
            className="px-6 py-3 rounded-full bg-primary text-white font-label-lg cursor-pointer hover:bg-[#005049]"
          >
            Plan a Trip
          </button>
          <button
            type="button"
            onClick={onBackToTrips}
            className="px-6 py-3 rounded-full bg-[#eaedff] text-[#131b2e] font-label-lg cursor-pointer hover:bg-[#e2e7ff]"
          >
            View My Trips
          </button>
        </div>
      </div>
    );
  }

  const activeDay = trip.days[activeDayIndex] || trip.days[0];
  const optimizerApplied = Boolean(trip.optimizerAlert?.applied);

  const handleApplyOptimizer = () => {
    if (!trip.optimizerAlert || optimizerApplied) return;
    const saving = trip.optimizerAlert.savingEUR;
    const updated: TripPlan = {
      ...trip,
      savedEUR: (trip.savedEUR ?? 0) + saving,
      budgetBreakdown: {
        ...trip.budgetBreakdown,
        transitEUR: Math.max(0, trip.budgetBreakdown.transitEUR - saving),
        shoppingBufferEUR: trip.budgetBreakdown.shoppingBufferEUR + saving,
      },
      optimizerAlert: {
        ...trip.optimizerAlert,
        applied: true,
      },
    };
    onUpdateTrip(updated);
  };

  const handleToggleHighlight = (highlightId: string) => {
    const updated: TripPlan = {
      ...trip,
      highlights: trip.highlights.map((h) =>
        h.id === highlightId ? { ...h, inItinerary: !h.inItinerary } : h
      ),
    };
    onUpdateTrip(updated);
  };

  const handleToggleBookmark = () => {
    onUpdateTrip({ ...trip, bookmarked: !trip.bookmarked });
  };

  const handleToggleTableReserved = () => {
    onUpdateTrip({ ...trip, tableReserved: !trip.tableReserved });
  };

  const handleSave = () => {
    onUpdateTrip(trip);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2400);
  };

  const handleShare = async () => {
    const summary = `${trip.destination} (${trip.durationDays} days, ${trip.travelers} travelers) — Budget: ${formatCurrency(trip.totalBudgetEUR, selectedCurrency)}`;
    try {
      await navigator.clipboard?.writeText?.(`${summary}\n${window.location.href}`);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const displayedCost = formatCurrency(trip.totalBudgetEUR, selectedCurrency);
  const secondaryCost =
    selectedCurrency === 'INR'
      ? `(≈ ${formatCurrency(trip.totalBudgetEUR, 'EUR')} EUR)`
      : `(≈ ${formatCurrency(trip.totalBudgetEUR, 'INR')} INR)`;

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 pt-4 pb-16 gap-5 animate-fade-in">
      {/* Sub-Header Status Bar & Destination Summary */}
      <div className="flex flex-col gap-2 pt-1">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToTrips}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/15 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back_ios_new</span>
            <span className="font-label-sm font-semibold tracking-wide uppercase">All Saved Trips</span>
          </button>

          <div className="flex items-center gap-1.5 text-[#3d4947] font-label-sm">
            <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
            <span>{trip.createdAt}</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between mt-1">
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-[#131b2e] tracking-tight font-bold">
              {trip.destination}
            </h1>
            <p className="font-body-sm text-[#3d4947] flex flex-wrap items-center gap-1.5 mt-0.5">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                <span>{trip.durationDays} Days</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">group</span>
                <span>
                  {trip.travelers} {trip.travelers === 1 ? 'Traveler' : 'Travelers'}
                </span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">tune</span>
                <span className="capitalize">{trip.style} Style</span>
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              aria-label="Share Trip"
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-[#eaedff] flex items-center justify-center text-[#131b2e] hover:bg-[#e2e7ff] transition-colors cursor-pointer relative"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
              {copiedShare && (
                <span className="absolute -bottom-7 right-0 bg-[#283044] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
                  Copied!
                </span>
              )}
            </button>

            <button
              aria-label={trip.bookmarked ? 'Remove Bookmark' : 'Bookmark Trip'}
              aria-pressed={Boolean(trip.bookmarked)}
              onClick={handleToggleBookmark}
              className="w-10 h-10 rounded-full bg-[#eaedff] flex items-center justify-center text-[#131b2e] hover:bg-[#e2e7ff] transition-colors cursor-pointer"
              type="button"
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  trip.bookmarked ? 'text-[#fea619] material-fill' : ''
                }`}
              >
                {trip.bookmarked ? 'bookmark' : 'bookmark_border'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Budget Stats Card */}
      <div className="rounded-2xl bg-white p-4 md:p-5 shadow-xs border border-[#eaedff] flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-label-sm text-[#3d4947] uppercase tracking-wider block font-semibold">
              Estimated Total Cost
            </span>
            <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
              <span className="font-currency-stat text-primary font-bold tracking-tight text-2xl md:text-3xl">
                {displayedCost}
              </span>
              <span className="font-body-sm text-[#3d4947]">{secondaryCost}</span>
            </div>
            {trip.originalTargetBudgetEUR && (
              <p className="font-label-sm text-[#3d4947] mt-0.5">
                Original target:{' '}
                <span className="line-through">
                  {formatCurrency(trip.originalTargetBudgetEUR, selectedCurrency)}
                </span>
              </p>
            )}
          </div>

          <div className="px-3 py-1.5 rounded-full bg-[#85f8c4] text-[#002114] flex items-center gap-1 shadow-xs font-bold shrink-0">
            <span className="material-symbols-outlined text-[15px] text-tertiary">verified</span>
            <span className="font-label-sm">{formatCurrency(trip.savedEUR || 50, selectedCurrency)} Saved</span>
          </div>
        </div>

        <div className="p-1 rounded-xl bg-[#f2f3ff] flex items-center justify-between">
          <div className="flex items-center gap-1 flex-wrap">
            {(['EUR', 'INR', 'USD', 'GBP'] as const).map((code) => {
              const isSelected = selectedCurrency === code;
              return (
                <button
                  key={code}
                  onClick={() => setSelectedCurrency(code)}
                  className={`px-3 py-1.5 rounded-lg font-label-sm text-xs transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-primary font-bold shadow-xs'
                      : 'text-[#3d4947] font-medium hover:text-[#131b2e]'
                  }`}
                  type="button"
                >
                  {code === 'EUR' ? 'EUR (€)' : code === 'INR' ? 'INR (₹)' : code === 'USD' ? 'USD ($)' : 'GBP (£)'}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 text-[#3d4947] text-[11px] font-label-sm pr-2">
            <span className="material-symbols-outlined text-[14px]">sync_alt</span>
            <span>Live FX</span>
          </div>
        </div>
      </div>

      {/* Smart Budget Optimizer Alert */}
      {trip.optimizerAlert && !optimizerDismissed && (
        <div className="rounded-2xl p-4 bg-[#ffddb8]/60 border border-[#ffb95f]/50 flex flex-col gap-2.5 transition-all">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#fea619] text-[#684000] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">lightbulb</span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-label-lg text-[#131b2e] font-bold">{trip.optimizerAlert.title}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#fea619]/40 text-[#684000] font-label-sm font-bold shrink-0">
                  Save {formatCurrency(trip.optimizerAlert.savingEUR, selectedCurrency)}
                </span>
              </div>
              <p className="font-body-sm text-[#3d4947] mt-1 text-[13px] leading-relaxed">
                {optimizerApplied ? (
                  <span className="font-semibold text-tertiary flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    Route optimized! {formatCurrency(trip.optimizerAlert.savingEUR, selectedCurrency)} shifted to your buffer budget.
                  </span>
                ) : (
                  trip.optimizerAlert.description
                )}
              </p>
            </div>
          </div>

          {!optimizerApplied && (
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                onClick={() => setOptimizerDismissed(true)}
                className="px-3 py-1.5 rounded-full text-[#3d4947] font-label-sm hover:text-[#131b2e] transition-colors cursor-pointer"
                type="button"
              >
                Dismiss
              </button>
              <button
                onClick={handleApplyOptimizer}
                className="px-4 py-1.5 rounded-full bg-primary text-white font-label-sm font-semibold shadow-xs hover:bg-[#005049] active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">bolt</span>
                <span>Optimize Route</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Budget Visualizer Breakdown */}
      <div className="p-4 md:p-5 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-[#131b2e] font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">pie_chart</span>
            <span>Budget Allocation</span>
          </h2>
          <span className="font-label-sm text-[#3d4947] font-semibold">
            {formatCurrency(trip.totalBudgetEUR, selectedCurrency)} Total
          </span>
        </div>

        <div className="w-full h-3 rounded-full bg-[#eaedff] overflow-hidden flex">
          <div className="bg-primary h-full transition-all" style={{ width: `${trip.budgetBreakdown.lodgingPercent}%` }} title="Accommodation" />
          <div className="bg-[#fea619] h-full transition-all" style={{ width: `${trip.budgetBreakdown.diningPercent}%` }} title="Food" />
          <div className="bg-tertiary h-full transition-all" style={{ width: `${trip.budgetBreakdown.activitiesPercent}%` }} title="Activities" />
          <div className="bg-[#6bd8cb] h-full transition-all" style={{ width: `${trip.budgetBreakdown.transitPercent}%` }} title="Transit" />
          <div className="bg-[#d2d9f4] h-full transition-all" style={{ width: `${trip.budgetBreakdown.shoppingBufferPercent}%` }} title="Buffer" />
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
              <span className="font-body-sm text-[#131b2e]">Lodging</span>
            </div>
            <span className="font-label-sm font-semibold text-[#131b2e]">
              {formatCurrency(trip.budgetBreakdown.lodgingEUR, selectedCurrency)}{' '}
              <span className="text-[#3d4947] font-normal">({trip.budgetBreakdown.lodgingPercent}%)</span>
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fea619] shrink-0" />
              <span className="font-body-sm text-[#131b2e]">Dining</span>
            </div>
            <span className="font-label-sm font-semibold text-[#131b2e]">
              {formatCurrency(trip.budgetBreakdown.diningEUR, selectedCurrency)}{' '}
              <span className="text-[#3d4947] font-normal">({trip.budgetBreakdown.diningPercent}%)</span>
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary shrink-0" />
              <span className="font-body-sm text-[#131b2e]">Activities</span>
            </div>
            <span className="font-label-sm font-semibold text-[#131b2e]">
              {formatCurrency(trip.budgetBreakdown.activitiesEUR, selectedCurrency)}{' '}
              <span className="text-[#3d4947] font-normal">({trip.budgetBreakdown.activitiesPercent}%)</span>
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6bd8cb] shrink-0" />
              <span className="font-body-sm text-[#131b2e]">Transit</span>
            </div>
            <span className="font-label-sm font-semibold text-[#131b2e]">
              {formatCurrency(trip.budgetBreakdown.transitEUR, selectedCurrency)}{' '}
              <span className="text-[#3d4947] font-normal">({trip.budgetBreakdown.transitPercent}%)</span>
            </span>
          </div>

          <div className="flex items-center justify-between col-span-2 pt-1 border-t border-[#eaedff]/60">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d2d9f4] shrink-0" />
              <span className="font-body-sm text-[#131b2e]">Shopping & Buffer</span>
            </div>
            <span className="font-label-sm font-semibold text-[#131b2e]">
              {formatCurrency(trip.budgetBreakdown.shoppingBufferEUR, selectedCurrency)}{' '}
              <span className="text-[#3d4947] font-normal">({trip.budgetBreakdown.shoppingBufferPercent}%)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Selected Stay Card */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-[#131b2e] font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">hotel</span>
            <span>Selected Stay</span>
          </h2>
          <span className="font-label-sm text-primary font-bold">Matched to Budget</span>
        </div>

        <div className="rounded-2xl overflow-hidden bg-white shadow-xs border border-[#eaedff] flex flex-col">
          <div className="relative w-full h-48 overflow-hidden">
            <img
              alt={trip.accommodation.name}
              className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
              src={trip.accommodation.imageUrl}
            />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#131b2e] font-label-sm font-bold shadow-xs flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-[#fea619] material-fill">star</span>
              <span>{trip.accommodation.rating}</span>
              <span className="text-[#3d4947] font-normal">({trip.accommodation.reviewsCount})</span>
            </div>
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-tertiary text-white font-label-sm font-bold shadow-xs">
              {trip.accommodation.badge || 'Top Value'}
            </div>
          </div>

          <div className="p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-headline-sm text-[#131b2e] font-bold leading-snug">
                  {trip.accommodation.name}
                </h3>
                <p className="font-body-sm text-[#3d4947] flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-[14px] text-primary">location_on</span>
                  <span>
                    {trip.accommodation.neighborhood}, {trip.accommodation.city}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <span className="font-headline-sm text-primary font-bold block">
                  {formatCurrency(trip.accommodation.nightlyRateEUR, selectedCurrency)}
                </span>
                <span className="font-label-sm text-[#3d4947]">/ night</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#f2f3ff] text-[#3d4947] font-body-sm">
              <span className="material-symbols-outlined text-[18px] text-tertiary shrink-0">free_breakfast</span>
              <span className="truncate">{trip.accommodation.perks}</span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="font-label-sm text-[#3d4947]">
                Total:{' '}
                <strong className="text-[#131b2e] font-bold">
                  {formatCurrency(trip.accommodation.nightlyRateEUR * trip.durationDays, selectedCurrency)}
                </strong>{' '}
                ({trip.durationDays} nights for {trip.travelers})
              </span>
              <button
                onClick={() => setShowStayModal(true)}
                className="px-4 py-2 rounded-full bg-primary text-white font-label-sm font-semibold hover:bg-[#005049] active:scale-95 transition-all cursor-pointer"
                type="button"
              >
                View Stay Details
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Curated Highlights */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-[#131b2e] font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">local_see</span>
            <span>Curated Highlights</span>
          </h2>
          <span className="font-label-sm text-[#3d4947]">
            {trip.highlights.filter((h) => h.inItinerary).length} of {trip.highlights.length} Included
          </span>
        </div>

        {trip.highlights.map((hl) =>
          hl.imageUrl ? (
            <div key={hl.id} className="rounded-2xl overflow-hidden bg-white shadow-xs border border-[#eaedff] flex flex-col">
              <div className="relative w-full h-40 overflow-hidden">
                <img alt={hl.name} className="w-full h-full object-cover" src={hl.imageUrl} />
                <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#131b2e] font-label-sm font-medium">
                  {hl.category}
                </div>
                <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md font-label-sm font-bold text-primary shadow-xs">
                  {formatCurrency(hl.costEUR, selectedCurrency)} / person
                </div>
              </div>
              <div className="p-4 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-headline-sm text-[#131b2e] font-semibold">{hl.name}</h3>
                  <p className="font-body-sm text-[#3d4947] flex items-center gap-1.5 mt-0.5">
                    <span className="material-symbols-outlined text-[15px]">schedule</span>
                    <span>{hl.duration}</span>
                    <span>•</span>
                    <span className="text-tertiary font-semibold">{hl.slotNote}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleHighlight(hl.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-full font-label-sm font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                    hl.inItinerary
                      ? 'bg-[#85f8c4] text-[#002114]'
                      : 'bg-[#eaedff] text-[#3d4947] hover:bg-[#e2e7ff]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {hl.inItinerary ? 'check' : 'add'}
                  </span>
                  <span>{hl.inItinerary ? 'In Itinerary' : 'Add'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div key={hl.id} className="p-4 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex items-center justify-between gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#eaedff] flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-[24px]">{hl.icon || 'temple_buddhist'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-label-lg text-[#131b2e] font-semibold truncate">{hl.name}</h3>
                <p className="font-body-sm text-[#3d4947] flex items-center gap-2 mt-0.5">
                  <span>{hl.category}</span>
                  <span>•</span>
                  <span>{hl.duration}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleHighlight(hl.id)}
                className="text-right shrink-0 cursor-pointer"
              >
                <span className="font-label-lg font-bold text-[#131b2e] block">
                  {formatCurrency(hl.costEUR, selectedCurrency)}
                </span>
                <span className={`font-label-sm font-bold ${hl.inItinerary ? 'text-primary' : 'text-[#3d4947]'}`}>
                  {hl.inItinerary ? 'Included' : 'Tap to Add'}
                </span>
              </button>
            </div>
          )
        )}
      </div>

      {/* Dining Spotlight */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-[#131b2e] font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">restaurant</span>
            <span>Dining Spotlight</span>
          </h2>
          <span className="font-label-sm text-[#3d4947]">Recommended Day 1</span>
        </div>

        <div className="rounded-2xl overflow-hidden bg-white shadow-xs border border-[#eaedff] flex flex-col">
          <div className="relative w-full h-44 overflow-hidden">
            <img alt={trip.diningSpotlight.name} className="w-full h-full object-cover" src={trip.diningSpotlight.imageUrl} />
            <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#131b2e] font-label-sm font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-[#fea619] material-fill">star</span>
              <span>{trip.diningSpotlight.rating}</span>
            </div>
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md font-label-sm font-bold text-[#131b2e]">
              {trip.diningSpotlight.priceLevel} • {trip.diningSpotlight.category}
            </div>
          </div>

          <div className="p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-[#131b2e] font-bold">{trip.diningSpotlight.name}</h3>
              <span className="font-label-sm px-2.5 py-0.5 rounded-full bg-[#85f8c4]/40 text-tertiary font-bold">
                {trip.diningSpotlight.tag}
              </span>
            </div>
            <p className="font-body-sm text-[#3d4947] text-[13px] leading-relaxed">
              {trip.diningSpotlight.description}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-[#eaedff]/60">
              <span className="font-label-sm text-[#3d4947] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">map</span>
                <span>{trip.diningSpotlight.location}</span>
              </span>
              <button
                onClick={handleToggleTableReserved}
                className={`px-4 py-1.5 rounded-full font-label-sm font-semibold transition-all cursor-pointer ${
                  trip.tableReserved
                    ? 'bg-tertiary text-white shadow-xs'
                    : 'bg-[#eaedff] text-[#131b2e] hover:bg-[#e2e7ff]'
                }`}
                type="button"
              >
                {trip.tableReserved ? '✓ Table Reserved' : 'Reserve Table'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Day-by-Day Timeline Itinerary */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-[#131b2e] font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">view_timeline</span>
            <span>Day Schedule</span>
          </h2>
          <span className="font-label-sm text-primary font-bold">Tap to switch</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar">
          {trip.days.map((day, idx) => {
            const isCurrent = activeDayIndex === idx;
            return (
              <button
                key={day.dayNumber}
                onClick={() => setActiveDayIndex(idx)}
                className={`px-4 py-2 rounded-full font-label-sm font-bold shadow-xs shrink-0 transition-all cursor-pointer ${
                  isCurrent ? 'bg-primary text-white' : 'bg-[#f2f3ff] text-[#3d4947] hover:bg-[#eaedff]'
                }`}
                type="button"
              >
                Day {day.dayNumber}
              </button>
            );
          })}
        </div>

        {activeDay && (
          <div className="p-4 md:p-5 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-4">
            <div className="flex items-start justify-between pb-2 border-b border-[#eaedff]/70">
              <div>
                <span className="font-label-sm text-primary font-bold uppercase tracking-wider">
                  Day {activeDay.dayNumber} Theme
                </span>
                <h3 className="font-headline-sm text-[#131b2e] font-bold mt-0.5">{activeDay.theme}</h3>
              </div>
              <div className="text-right">
                <span className="font-label-sm text-[#3d4947] block font-medium">Day Budget</span>
                <span className="font-label-lg font-bold text-[#131b2e]">
                  {formatCurrency(activeDay.dayBudgetEUR, selectedCurrency)}
                </span>
              </div>
            </div>

            <div className="relative flex flex-col gap-5 pl-6">
              <div className="absolute left-2.5 top-2 bottom-4 w-0.5 bg-[#e2e7ff] rounded-full" />

              {activeDay.stops.map((stop) => (
                <div key={stop.id} className="relative flex flex-col gap-1">
                  <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-xs ring-2 ring-[#eaedff]">
                    <span className={`w-2.5 h-2.5 rounded-full ${stop.colorClass || 'bg-primary'}`} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-label-sm font-bold text-[#131b2e]">{stop.time}</span>
                    <span className="font-label-sm text-primary font-bold">
                      {stop.isFree || stop.costEUR === 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#85f8c4] text-[#002114] font-bold">Free</span>
                      ) : (
                        formatCurrency(stop.costEUR, selectedCurrency, true)
                      )}
                    </span>
                  </div>

                  <p className="font-label-lg text-[#131b2e] font-semibold">{stop.title}</p>
                  <span className="font-body-sm text-[#3d4947] text-[13px]">{stop.note}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Map Preview Card */}
      <div className="p-4 md:p-5 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-[#131b2e] font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">pin_drop</span>
            <span>Route & Geospatial View — {trip.destination}</span>
          </h2>
          <span className="font-label-sm text-[#3d4947]">{activeDay?.stops.length || 0} stops plotted</span>
        </div>

        <div className="relative w-full h-56 rounded-xl overflow-hidden shadow-inner bg-[#eaedff] border border-[#d2d9f4]">
          <iframe
            key={trip.destination}
            title={`Map of ${trip.destination}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(trip.destination)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#131b2e] font-label-sm font-bold shadow-md flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary" /> {trip.accommodation.city} Stay
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#131b2e] font-label-sm font-bold shadow-md flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#fea619]" /> {trip.diningSpotlight.name.split('&')[0]}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#131b2e] font-label-sm font-bold shadow-md flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-tertiary" /> {trip.destination}
            </span>
          </div>
        </div>

        <a
          className="w-full py-2.5 rounded-xl bg-[#eaedff] flex items-center justify-center gap-1.5 text-primary font-label-sm font-bold hover:bg-[#e2e7ff] transition-colors"
          href={`https://maps.google.com?q=${encodeURIComponent(trip.destination)}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span>Open {trip.destination} Route in Google Maps</span>
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      </div>

      {/* Primary Action Bottom Bar */}
      <div className="flex flex-col gap-2.5 pt-2">
        <button
          onClick={handleSave}
          className={`w-full h-12 rounded-full text-white font-label-lg font-semibold shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer ${
            saveSuccess ? 'bg-tertiary' : 'bg-primary hover:bg-[#005049]'
          }`}
          type="button"
        >
          <span className="material-symbols-outlined text-[20px]">
            {saveSuccess ? 'check' : 'bookmark_add'}
          </span>
          <span>{saveSuccess ? 'Saved to My Trips!' : 'Save Changes to My Trips'}</span>
        </button>

        <button
          onClick={onEditParams}
          className="w-full h-11 rounded-full bg-[#f2f3ff] text-[#131b2e] font-label-sm font-semibold hover:bg-[#eaedff] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">tune</span>
          <span>Edit Trip Parameters</span>
        </button>
      </div>

      {/* Stay Details Native Modal Dialog */}
      <ModalDialog
        open={showStayModal}
        onClose={() => setShowStayModal(false)}
        ariaLabelledBy="stay-modal-title"
        className="w-full max-w-lg"
      >
        <div className="w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col gap-4 border border-[#eaedff]">
          <div className="relative h-56 w-full">
            <img alt={trip.accommodation.name} className="w-full h-full object-cover" src={trip.accommodation.imageUrl} />
            <button
              type="button"
              aria-label="Close stay details"
              onClick={() => setShowStayModal(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
            <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#131b2e] font-label-sm font-bold">
              {trip.accommodation.neighborhood}
            </div>
          </div>

          <div className="p-5 flex flex-col gap-4 pt-0">
            <div className="flex items-start justify-between">
              <div>
                <h1 id="stay-modal-title" className="font-headline-md text-[#131b2e] font-bold">
                  {trip.accommodation.name}
                </h1>
                <p className="font-body-sm text-[#3d4947] mt-0.5">
                  {trip.accommodation.neighborhood}, {trip.accommodation.city}
                </p>
              </div>
              <div className="text-right">
                <span className="font-headline-sm text-primary font-bold">
                  {formatCurrency(trip.accommodation.nightlyRateEUR, selectedCurrency)}
                </span>
                <span className="font-label-sm text-[#3d4947] block">/ night</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[#131b2e] text-xs">
              <div className="p-2.5 rounded-xl bg-[#f2f3ff] flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">wifi</span>
                <span>Ultra-fast Wi-Fi</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#f2f3ff] flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary text-[18px]">free_breakfast</span>
                <span>Breakfast Included</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#f2f3ff] flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">subway</span>
                <span>100m to Metro Line</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#f2f3ff] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#fea619] text-[18px]">verified</span>
                <span>Zero Booking Fees</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#eaedff]">
              <span className="font-label-md text-[#3d4947]">
                Total {trip.durationDays} nights:{' '}
                <strong className="text-[#131b2e]">
                  {formatCurrency(trip.accommodation.nightlyRateEUR * trip.durationDays, selectedCurrency)}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setShowStayModal(false)}
                className="px-5 py-2.5 rounded-full bg-primary text-white font-label-md font-bold cursor-pointer hover:bg-[#005049]"
              >
                Confirm Stay in Budget
              </button>
            </div>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
};
