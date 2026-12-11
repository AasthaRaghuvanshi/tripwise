import React, { useState } from 'react';
import { CURRENCY_RATES, convertToEUR, formatCurrency } from '../services/currencyService';
import { CurrencyCode, LoggedExpense, TripPlan } from '../types/travel';

interface BudgetToolsScreenProps {
  activeTrip: TripPlan | null;
  expenses: LoggedExpense[];
  onAddExpense: (expense: LoggedExpense) => void;
  onDeleteExpense: (expenseId: string) => void;
  onNavigateToTrip: () => void;
  onPlanNewTrip: () => void;
}

export const BudgetToolsScreen: React.FC<BudgetToolsScreenProps> = ({
  activeTrip,
  expenses,
  onAddExpense,
  onDeleteExpense,
  onNavigateToTrip,
  onPlanNewTrip,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('EUR');
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<'lodging' | 'dining' | 'activities' | 'transit' | 'buffer'>('dining');
  const [showAddForm, setShowAddForm] = useState(false);

  if (!activeTrip) {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto px-4 py-16 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#eaedff] flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[32px]">account_balance_wallet</span>
        </div>
        <h1 className="font-headline-md text-[#131b2e]">No Active Trip for Budget Tracking</h1>
        <p className="font-body-md text-[#3d4947]">
          Create or select a trip first to track daily expenses against your target cap.
        </p>
        <button
          type="button"
          onClick={onPlanNewTrip}
          className="px-6 py-3 rounded-full bg-primary text-white font-label-lg cursor-pointer hover:bg-[#005049]"
        >
          Plan a Trip
        </button>
      </div>
    );
  }

  const totalSpentEUR = expenses.reduce((acc, curr) => acc + curr.amountEUR, 0);
  const dailyTargetEUR = Math.round(activeTrip.totalBudgetEUR / Math.max(1, activeTrip.durationDays));
  const deltaEUR = activeTrip.totalBudgetEUR - totalSpentEUR;
  const isOverBudget = deltaEUR < 0;
  const rawPercent = Math.round((totalSpentEUR / Math.max(1, activeTrip.totalBudgetEUR)) * 100);
  const barPercent = Math.min(100, rawPercent);

  const handleAddExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(newAmount);
    if (!newTitle.trim() || Number.isNaN(parsed) || parsed <= 0) return;

    const amountEUR = convertToEUR(parsed, selectedCurrency);

    const newExp: LoggedExpense = {
      id: `exp-${Date.now()}`,
      tripId: activeTrip.id,
      title: newTitle.trim(),
      amountEUR,
      category: newCategory,
      date: 'Just now',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onAddExpense(newExp);
    setNewTitle('');
    setNewAmount('');
    setShowAddForm(false);
  };

  const tippingGuides = [
    { country: 'France (Paris)', tip: '5% - 10%', note: 'Service compris included by law; small change round up standard.' },
    { country: 'Japan (Tokyo)', tip: '0% (No Tipping)', note: 'Tipping can cause confusion or be politely declined.' },
    { country: 'Indonesia (Bali)', tip: '5% - 10%', note: 'Warungs appreciate small tips; restaurants include 10% tax + 5% service.' },
    { country: 'Italy (Rome)', tip: '5% - 10%', note: 'Coperto (bread/cover charge) is normal on the bill.' },
  ];

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 pt-4 pb-16 gap-6 animate-fade-in">
      {/* Title Header */}
      <div className="flex flex-col gap-1 pt-2">
        <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#85f8c4]/30 text-tertiary font-label-sm font-bold">
          <span className="material-symbols-outlined text-[16px]">account_balance_wallet</span>
          <span>Real-Time Travel Wallet</span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-[#131b2e] font-bold">
          Budget & Expense Tracker
        </h1>
        <p className="font-body-md text-[#3d4947]">
          Keep your {activeTrip.destination} trip strictly under limits with live expense logging.
        </p>
      </div>

      {/* Currency Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-2xl shadow-xs border border-[#eaedff]">
        <span className="font-label-md text-[#3d4947] pl-2 font-medium">Display & Log In:</span>
        <div className="flex items-center gap-1 flex-wrap">
          {(['EUR', 'INR', 'USD', 'GBP'] as const).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => setSelectedCurrency(curr)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedCurrency === curr
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-[#f2f3ff] text-[#3d4947] hover:text-[#131b2e]'
              }`}
            >
              {curr} ({CURRENCY_RATES[curr]?.symbol})
            </button>
          ))}
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-1">
          <span className="font-label-sm text-[#3d4947]">Total Trip Budget</span>
          <span className="font-headline-md text-primary font-bold">
            {formatCurrency(activeTrip.totalBudgetEUR, selectedCurrency)}
          </span>
          <span className="text-[11px] text-[#3d4947] mt-0.5">{activeTrip.durationDays} Days Total</span>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-1">
          <span className="font-label-sm text-[#3d4947]">Daily Target Cap</span>
          <span className="font-headline-md text-[#131b2e] font-bold">
            {formatCurrency(dailyTargetEUR, selectedCurrency)}
          </span>
          <span className="text-[11px] text-tertiary font-bold mt-0.5">Recommended max / day</span>
        </div>

        <div className="p-4 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-1 col-span-2 md:col-span-1">
          <span className="font-label-sm text-[#3d4947]">
            {isOverBudget ? 'Over Budget By' : 'Remaining Pool'}
          </span>
          <span className={`font-headline-md font-bold ${isOverBudget ? 'text-[#ba1a1a]' : 'text-tertiary'}`}>
            {formatCurrency(Math.abs(deltaEUR), selectedCurrency)}
          </span>
          <span className={`text-[11px] mt-0.5 ${isOverBudget ? 'text-[#ba1a1a] font-bold' : 'text-[#3d4947]'}`}>
            {isOverBudget ? 'Above planned cap' : `${Math.max(0, 100 - rawPercent)}% left safe`}
          </span>
        </div>
      </div>

      {/* Progress Meter Bar */}
      <div className="p-4 rounded-2xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[#131b2e]">Logged Expenditure ({rawPercent}%)</span>
          <span className={isOverBudget ? 'text-[#ba1a1a]' : 'text-tertiary'}>
            {formatCurrency(totalSpentEUR, selectedCurrency)} spent
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-[#eaedff] overflow-hidden">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              isOverBudget ? 'bg-[#ba1a1a]' : 'bg-gradient-to-r from-primary to-[#00855d]'
            }`}
            style={{ width: `${expenses.length === 0 ? 0 : Math.max(4, barPercent)}%` }}
          />
        </div>
      </div>

      {/* Expense Logger Section */}
      <div className="p-4 md:p-5 rounded-3xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">receipt_long</span>
            <h2 className="font-headline-sm text-[#131b2e] font-bold">Recorded Expenses</h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3 py-1.5 rounded-full bg-primary text-white font-label-sm font-bold flex items-center gap-1 shadow-xs hover:bg-[#005049] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">{showAddForm ? 'close' : 'add'}</span>
            <span>{showAddForm ? 'Cancel' : 'Log Expense'}</span>
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddExpenseSubmit}
            className="p-4 rounded-2xl bg-[#f2f3ff] flex flex-col gap-3 animate-fade-in border border-[#eaedff]"
          >
            <span className="font-label-md text-[#131b2e] font-bold">
              Log New Expense ({selectedCurrency} {CURRENCY_RATES[selectedCurrency].symbol})
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                aria-label="Expense description"
                className="bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#131b2e] border border-[#eaedff] focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="Description (e.g. Louvre Souvenir, Crêpe)"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />

              <div className="flex items-center bg-white rounded-xl px-3.5 py-2.5 border border-[#eaedff]">
                <span className="text-primary font-bold mr-1.5">
                  {CURRENCY_RATES[selectedCurrency].symbol}
                </span>
                <input
                  aria-label={`Amount in ${selectedCurrency}`}
                  className="bg-transparent text-sm text-[#131b2e] w-full focus:outline-none font-bold"
                  placeholder={`Amount in ${selectedCurrency}`}
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {(['dining', 'transit', 'activities', 'lodging', 'buffer'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs capitalize font-semibold transition-all cursor-pointer ${
                    newCategory === cat
                      ? 'bg-primary text-white font-bold'
                      : 'bg-white text-[#3d4947] hover:text-[#131b2e]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-primary text-white font-label-md font-bold shadow-xs hover:bg-[#005049] transition-all cursor-pointer"
            >
              Add to Trip Log
            </button>
          </form>
        )}

        <div className="flex flex-col gap-2.5">
          {expenses.map((exp) => (
            <div
              key={exp.id}
              className="p-3 rounded-2xl bg-[#faf8ff] border border-[#eaedff]/80 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    exp.category === 'dining'
                      ? 'bg-[#fea619]/20 text-[#855300]'
                      : exp.category === 'transit'
                      ? 'bg-[#89f5e7]/30 text-primary'
                      : exp.category === 'activities'
                      ? 'bg-[#85f8c4]/30 text-tertiary'
                      : 'bg-[#eaedff] text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {exp.category === 'dining'
                      ? 'restaurant'
                      : exp.category === 'transit'
                      ? 'train'
                      : exp.category === 'lodging'
                      ? 'hotel'
                      : 'local_see'}
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-[#131b2e] font-semibold truncate">{exp.title}</span>
                  <span className="font-body-sm text-[#3d4947] text-[11px] capitalize">
                    {exp.category} • {exp.date} at {exp.time}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-label-lg text-[#131b2e] font-bold">
                  {formatCurrency(exp.amountEUR, selectedCurrency, true)}
                </span>
                <button
                  type="button"
                  aria-label={`Delete ${exp.title}`}
                  onClick={() => onDeleteExpense(exp.id)}
                  className="w-7 h-7 rounded-full text-[#3d4947] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/50 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">delete_outline</span>
                </button>
              </div>
            </div>
          ))}

          {expenses.length === 0 && (
            <p className="text-center font-body-sm text-[#3d4947] py-4">
              No expenses logged for {activeTrip.destination} yet. Tap &ldquo;Log Expense&rdquo; to track spending.
            </p>
          )}
        </div>
      </div>

      {/* Cultural Tipping & Etiquette Guide */}
      <div className="p-4 md:p-5 rounded-3xl bg-white shadow-xs border border-[#eaedff] flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#855300] text-[22px]">volunteer_activism</span>
          <h2 className="font-headline-sm text-[#131b2e] font-bold">Local Tipping & Etiquette Norms</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {tippingGuides.map((item) => (
            <div key={item.country} className="p-3 rounded-2xl bg-[#f2f3ff] flex flex-col gap-1 border border-[#eaedff]">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-[#131b2e] font-bold">{item.country}</span>
                <span className="px-2 py-0.5 rounded-full bg-white text-primary text-[11px] font-bold shadow-xs">
                  {item.tip}
                </span>
              </div>
              <p className="font-body-sm text-[#3d4947] text-[12px] leading-snug">{item.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Back to Itinerary Link Button */}
      <button
        type="button"
        onClick={onNavigateToTrip}
        className="w-full py-3.5 rounded-2xl bg-[#eaedff] text-primary font-label-lg font-bold flex items-center justify-center gap-2 hover:bg-[#e2e7ff] transition-all cursor-pointer"
      >
        <span>View Full {activeTrip.destination} Schedule</span>
        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
      </button>
    </div>
  );
};
