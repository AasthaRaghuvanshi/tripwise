import React, { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { PlanTripScreen } from './components/PlanTripScreen';
import { ActiveItineraryScreen } from './components/ActiveItineraryScreen';
import { MyTripsScreen } from './components/MyTripsScreen';
import { BudgetToolsScreen } from './components/BudgetToolsScreen';
import { INITIAL_TRIPS } from './data/mockTrips';
import {
  loadActiveTripId,
  loadStoredExpenses,
  loadStoredTrips,
  saveActiveTripId,
  saveStoredExpenses,
  saveStoredTrips,
} from './services/storageService';
import { AppTab, LoggedExpense, TripPlan } from './types/travel';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('home');
  const [trips, setTrips] = useState<TripPlan[]>(() => loadStoredTrips());
  const [activeTripId, setActiveTripId] = useState<string>(() =>
    loadActiveTripId(loadStoredTrips())
  );
  const [expenses, setExpenses] = useState<LoggedExpense[]>(() => loadStoredExpenses());
  const [prefillDestination, setPrefillDestination] = useState<string>('');
  const [editingTrip, setEditingTrip] = useState<TripPlan | null>(null);

  useEffect(() => {
    saveStoredTrips(trips);
  }, [trips]);

  useEffect(() => {
    if (activeTripId) {
      saveActiveTripId(activeTripId);
    }
  }, [activeTripId]);

  useEffect(() => {
    saveStoredExpenses(expenses);
  }, [expenses]);

  const activeTrip = useMemo<TripPlan | null>(() => {
    if (trips.length === 0) return null;
    return trips.find((t) => t.id === activeTripId) ?? trips[0];
  }, [trips, activeTripId]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: AppTab, destination?: string) => {
    if (tab === 'plan-trip') {
      setEditingTrip(null);
      setPrefillDestination(destination ?? '');
    } else if (destination !== undefined) {
      setEditingTrip(null);
      setPrefillDestination(destination);
    }
    setCurrentTab(tab);
    scrollToTop();
  };

  const handleTripGenerated = (newTrip: TripPlan) => {
    setTrips((prev) => {
      if (editingTrip) {
        const updatedTrip: TripPlan = { ...newTrip, id: editingTrip.id };
        const exists = prev.some((t) => t.id === editingTrip.id);
        return exists
          ? prev.map((t) => (t.id === editingTrip.id ? updatedTrip : t))
          : [updatedTrip, ...prev];
      }
      return [newTrip, ...prev];
    });
    const targetId = editingTrip ? editingTrip.id : newTrip.id;
    setEditingTrip(null);
    setActiveTripId(targetId);
    setCurrentTab('active-itinerary');
    scrollToTop();
  };

  const handleUpdateTrip = (updatedTrip: TripPlan) => {
    setTrips((prev) => {
      const exists = prev.some((t) => t.id === updatedTrip.id);
      if (exists) {
        return prev.map((t) => (t.id === updatedTrip.id ? updatedTrip : t));
      }
      return [updatedTrip, ...prev];
    });
    setActiveTripId(updatedTrip.id);
  };

  const handleSelectTrip = (selectedTrip: TripPlan) => {
    setActiveTripId(selectedTrip.id);
    setCurrentTab('active-itinerary');
    scrollToTop();
  };

  const handleEditTrip = (tripToEdit: TripPlan) => {
    setEditingTrip(tripToEdit);
    setPrefillDestination(tripToEdit.destination);
    setCurrentTab('plan-trip');
    scrollToTop();
  };

  const handleDeleteTrip = (tripId: string) => {
    setTrips((prev) => {
      const remaining = prev.filter((t) => t.id !== tripId);
      if (activeTripId === tripId) {
        setActiveTripId(remaining[0]?.id ?? '');
      }
      return remaining;
    });
    setExpenses((prev) => prev.filter((e) => e.tripId !== tripId));
  };

  const handleToggleBookmark = (tripId: string) => {
    setTrips((prev) =>
      prev.map((t) => (t.id === tripId ? { ...t, bookmarked: !t.bookmarked } : t))
    );
  };

  const handleAddExpense = (expense: LoggedExpense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const handleDeleteExpense = (expenseId: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
  };

  const handleRestoreDefaults = () => {
    setTrips(INITIAL_TRIPS);
    setActiveTripId(INITIAL_TRIPS[0].id);
  };

  return (
    <div className="bg-[#faf8ff] font-body-md text-[#131b2e] flex flex-col min-h-screen relative antialiased">
      <Header currentTab={currentTab} trips={trips} onNavigate={handleNavigate} />

      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 bg-[#faf8ff]">
        {currentTab === 'home' && <HomeScreen onNavigate={handleNavigate} />}

        {currentTab === 'plan-trip' && (
          <PlanTripScreen
            initialDestination={prefillDestination}
            editingTrip={editingTrip}
            onCancelEdit={() => {
              setEditingTrip(null);
              handleNavigate('active-itinerary');
            }}
            onTripGenerated={handleTripGenerated}
          />
        )}

        {currentTab === 'active-itinerary' && (
          <ActiveItineraryScreen
            trip={activeTrip}
            onUpdateTrip={handleUpdateTrip}
            onEditParams={() => activeTrip && handleEditTrip(activeTrip)}
            onBackToTrips={() => handleNavigate('my-trips')}
            onPlanNewTrip={() => handleNavigate('plan-trip')}
          />
        )}

        {currentTab === 'my-trips' && (
          <MyTripsScreen
            trips={trips}
            onSelectTrip={handleSelectTrip}
            onEditTrip={handleEditTrip}
            onDeleteTrip={handleDeleteTrip}
            onToggleBookmark={handleToggleBookmark}
            onPlanNewTrip={() => {
              setEditingTrip(null);
              handleNavigate('plan-trip');
            }}
            onRestoreDefaults={handleRestoreDefaults}
          />
        )}

        {currentTab === 'budget-tools' && (
          <BudgetToolsScreen
            activeTrip={activeTrip}
            expenses={expenses.filter((e) => e.tripId === activeTrip?.id)}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
            onNavigateToTrip={() => handleNavigate('active-itinerary')}
            onPlanNewTrip={() => handleNavigate('plan-trip')}
          />
        )}
      </main>

      <BottomNav currentTab={currentTab} onNavigate={handleNavigate} />
    </div>
  );
}
