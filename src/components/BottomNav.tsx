import React from 'react';
import { AppTab } from '../types/travel';

interface BottomNavProps {
  currentTab: AppTab;
  onNavigate: (tab: AppTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onNavigate }) => {
  const navItems: { id: AppTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'explore' },
    { id: 'plan-trip', label: 'Plan', icon: 'auto_awesome' },
    { id: 'active-itinerary', label: 'Itinerary', icon: 'map' },
    { id: 'my-trips', label: 'Trips', icon: 'luggage' },
    { id: 'budget-tools', label: 'Budget', icon: 'account_balance_wallet' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-40 pb-safe bg-[#faf8ff]/90 backdrop-blur-xl shadow-[0_-2px_12px_rgba(19,27,46,0.06)] border-t border-[#eaedff]">
      <div className="flex justify-around items-center h-16 px-1 max-w-4xl mx-auto">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-w-[56px] min-h-[48px] gap-1 transition-all cursor-pointer relative ${
                isActive
                  ? 'text-primary font-label-md scale-105'
                  : 'text-[#3d4947] hover:text-primary'
              }`}
              type="button"
            >
              <span className={`material-symbols-outlined text-[24px] ${isActive ? 'material-fill' : ''}`}>
                {item.icon}
              </span>
              <span className={`font-label-sm text-[11px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
              {isActive && <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
