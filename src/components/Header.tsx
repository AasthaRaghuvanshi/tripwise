import React, { useState } from 'react';
import { AppTab, TripPlan } from '../types/travel';
import { ModalDialog } from './ModalDialog';

interface HeaderProps {
  currentTab: AppTab;
  trips: TripPlan[];
  onNavigate: (tab: AppTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, trips, onNavigate }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const getPageTitle = (tab: AppTab) => {
    switch (tab) {
      case 'home':
        return 'Home';
      case 'plan-trip':
        return 'Plan Trip';
      case 'active-itinerary':
        return 'Active Itinerary';
      case 'my-trips':
        return 'My Trips';
      case 'budget-tools':
        return 'Budget Tools';
    }
  };

  const totalSavedEUR = trips.reduce((acc, trip) => acc + (trip.savedEUR ?? 0), 0);

  return (
    <>
      <header className="fixed top-0 w-full z-40 pt-safe bg-[#faf8ff]/95 backdrop-blur-xl shadow-[0_1px_10px_rgba(19,27,46,0.06)] border-b border-[#d2d9f4]/70">
        <div className="h-16 px-4 md:px-8 max-w-4xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
            aria-label="TripWise Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00685f] to-[#008378] shadow-sm ring-1 ring-black/5 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 36 36"
                className="w-6 h-6"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="24.5" cy="10.5" r="3.5" fill="#fea619" />
                <path d="M6.5 26.5L15.2 12.5L20.5 21L24.2 16.2L29.5 26.5H6.5Z" fill="#89f5e7" />
                <path d="M15.2 12.5L11.5 26.5H20.5L15.2 12.5Z" fill="#ffffff" fillOpacity="0.95" />
                <path
                  d="M5 29.5C11.5 27 24.5 27 31 29.5"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-[18px] text-[#00685f] leading-none font-extrabold tracking-tight">
                  TripWise
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-[#89f5e7]/60 text-[#005049] text-[10px] font-extrabold uppercase tracking-wider leading-none">
                  AI
                </span>
              </div>
              <span className="font-label-sm text-[#3d4947] truncate max-w-[160px] font-semibold mt-0.5">
                {getPageTitle(currentTab)}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1">
            <button
              aria-label="Notifications"
              onClick={() => setShowNotifications(true)}
              className="w-11 h-11 rounded-full relative flex items-center justify-center text-[#3d4947] hover:text-[#131b2e] hover:bg-[#eaedff]/60 transition-colors cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#fea619] ring-2 ring-[#faf8ff]" />
            </button>

            <button
              aria-label="User Profile"
              onClick={() => setShowProfile(true)}
              className="flex items-center justify-center w-11 h-11 cursor-pointer"
              type="button"
            >
              <img
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20 hover:ring-primary/40 transition-all"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAw52qzv8tmCF5yA6eZOvsGmSwzwnCxUaq_b8l2RtGOiOvGCD48FdPjgdnZ7xyN_hF3BiFlzWO9P31Wi8p3WGLQgOc-8MWZBxhrBzhoJLCCpTNiwj_OiNBs678y-b-CpucFmhUAbe7Dw9j_xHQjFmuGSBQdfu0Ukcmz5TU4ybz6H9RZpmuH_swxvxGLGHd2OyuVOwNewwkIG54jjFN292SqC3V3P0lNIIwzw0a4tnvZVLNmc_24ZjRKQ"
              />
            </button>
          </div>
        </div>
      </header>

      <ModalDialog
        open={showNotifications}
        onClose={() => setShowNotifications(false)}
        ariaLabelledBy="notifications-title"
        className="w-full max-w-sm"
      >
        <div className="w-full bg-white rounded-2xl shadow-2xl border border-[#eaedff] p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#eaedff]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">
                notifications_active
              </span>
              <h1 id="notifications-title" className="font-headline-sm text-[#131b2e]">
                Smart Notifications
              </h1>
            </div>
            <button
              type="button"
              aria-label="Close notifications"
              onClick={() => setShowNotifications(false)}
              className="w-8 h-8 rounded-full bg-[#f2f3ff] text-[#3d4947] hover:text-[#131b2e] flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="p-3 rounded-xl bg-[#f2f3ff] flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#fea619]/20 text-[#855300] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">trending_down</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[#131b2e] font-semibold">
                  EUR / INR Rate Drop
                </span>
                <p className="font-body-sm text-[#3d4947] mt-0.5">
                  Euro is at ₹89.39 INR. Great time to lock your European travel funds.
                </p>
                <span className="text-[10px] text-tertiary font-bold mt-1">5m ago</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#f2f3ff] flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#85f8c4]/30 text-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">bolt</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[#131b2e] font-semibold">
                  Optimization Unlocked
                </span>
                <p className="font-body-sm text-[#3d4947] mt-0.5">
                  Save €24 on Paris Day 3 by switching Louvre private cab to Metro Line 1.
                </p>
                <span className="text-[10px] text-primary font-bold mt-1">1h ago</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowNotifications(false);
              onNavigate('active-itinerary');
            }}
            className="w-full py-2.5 rounded-xl bg-primary text-white font-label-md text-center hover:bg-[#005049] transition-colors cursor-pointer"
          >
            View Active Itinerary
          </button>
        </div>
      </ModalDialog>

      <ModalDialog
        open={showProfile}
        onClose={() => setShowProfile(false)}
        ariaLabelledBy="profile-title"
        className="w-full max-w-xs"
      >
        <div className="w-full bg-white rounded-2xl shadow-2xl border border-[#eaedff] p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#eaedff]">
            <div className="flex items-center gap-3">
              <img
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAw52qzv8tmCF5yA6eZOvsGmSwzwnCxUaq_b8l2RtGOiOvGCD48FdPjgdnZ7xyN_hF3BiFlzWO9P31Wi8p3WGLQgOc-8MWZBxhrBzhoJLCCpTNiwj_OiNBs678y-b-CpucFmhUAbe7Dw9j_xHQjFmuGSBQdfu0Ukcmz5TU4ybz6H9RZpmuH_swxvxGLGHd2OyuVOwNewwkIG54jjFN292SqC3V3P0lNIIwzw0a4tnvZVLNmc_24ZjRKQ"
              />
              <div className="flex flex-col">
                <h1 id="profile-title" className="font-headline-sm text-[#131b2e] leading-tight">
                  Traveler Member
                </h1>
                <span className="font-body-sm text-[#3d4947] truncate">Smart Traveler v3.2</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-tertiary mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary" /> Pro Member
                </span>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setShowProfile(false)}
              className="w-8 h-8 rounded-full bg-[#f2f3ff] text-[#3d4947] hover:text-[#131b2e] flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>

          <div className="flex flex-col gap-1 text-[#3d4947]">
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-[#f2f3ff] transition-colors">
              <span className="font-body-sm">Base Currency</span>
              <span className="font-label-sm font-bold text-primary">EUR (€) / INR (₹)</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-[#f2f3ff] transition-colors">
              <span className="font-body-sm">Saved Itineraries</span>
              <span className="font-label-sm font-bold text-primary">{trips.length} Trips</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-[#f2f3ff] transition-colors">
              <span className="font-body-sm">Estimated Savings</span>
              <span className="font-label-sm font-bold text-tertiary">€{totalSavedEUR} Total</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowProfile(false);
              onNavigate('my-trips');
            }}
            className="w-full py-2 rounded-xl bg-[#f2f3ff] text-primary font-label-md hover:bg-[#eaedff] transition-colors cursor-pointer"
          >
            Manage Saved Trips
          </button>
        </div>
      </ModalDialog>
    </>
  );
};
