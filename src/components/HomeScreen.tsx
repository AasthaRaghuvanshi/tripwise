import React from 'react';
import { AppTab } from '../types/travel';

interface HomeScreenProps {
  onNavigate: (tab: AppTab, prefillDestination?: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const popularEscapes = [
    { city: 'Paris', cost: '€75/day', dotColor: 'bg-primary', country: 'Paris, France' },
    { city: 'Bali', cost: '$42/day', dotColor: 'bg-tertiary', country: 'Bali, Indonesia' },
    { city: 'Tokyo', cost: '¥9,800/d', dotColor: 'bg-[#855300]', country: 'Tokyo & Kyoto, Japan' },
    { city: 'Rome', cost: '€68/day', dotColor: 'bg-primary', country: 'Rome, Italy' },
    { city: 'Barcelona', cost: '€62/day', dotColor: 'bg-tertiary', country: 'Barcelona, Spain' },
  ];

  const capabilities = [
    {
      icon: 'psychology',
      bgClass: 'bg-primary/10 text-primary',
      title: 'AI-Powered Itineraries',
      desc: 'Dynamic scheduling optimized proactively to avoid seasonal surges.',
    },
    {
      icon: 'query_stats',
      bgClass: 'bg-[#fea619]/20 text-[#855300]',
      title: 'Smart Budget Planning',
      desc: 'Real-time category spending caps and instant cost overrun warnings.',
    },
    {
      icon: 'restaurant',
      bgClass: 'bg-tertiary/10 text-tertiary',
      title: 'Places & Food',
      desc: 'Authentic local neighborhood gems matched to your wallet limits.',
    },
    {
      icon: 'timeline',
      bgClass: 'bg-primary/10 text-primary',
      title: 'Day-by-Day Plans',
      desc: 'Synchronized morning-to-night timeline with transit routing.',
    },
    {
      icon: 'currency_exchange',
      bgClass: 'bg-[#e2e7ff] text-[#131b2e]',
      title: 'Dual Currency',
      desc: 'Instant conversion estimates for USD, EUR, INR, and 9 supported pairs.',
    },
    {
      icon: 'cloud_sync',
      bgClass: 'bg-tertiary/10 text-tertiary',
      title: 'Save Your Trips',
      desc: 'Persistent local trip plans and instantaneous re-budgeting triggers.',
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 pt-4 pb-12 gap-6 animate-fade-in">
      {/* Hero Section Card */}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-lg bg-white">
        <div
          className="bg-cover bg-center w-full min-h-[380px] md:min-h-[420px] relative flex flex-col justify-end p-4 md:p-6"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA07mCchyOQeTPNy1yojcKRbvq2SXNrr2V1d_P6WcN8-q7R8PEtqz9WWP6wTX6asNOnG7lWoCPYjEXsllnQhQDAfsoyUnJfkbVCl0KDZXi2rJUIJaIOKGC-dVQ-0chJHmpCgTUJvtZckA5I_wiSBRVfDlURlqzy1pclJnwN63ENHE-2VHrzTNJXbYi4gtCAY96YiaxCiIWajayAoD0byzIPk9GlhA9Y2jA87sk4H0f9HNQ1Zr3ZONlYSw')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/95 via-[#131b2e]/70 to-[#131b2e]/15" />

          <div className="relative z-10 flex flex-col gap-2.5 text-white">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#131b2e]/55 border border-white/20 backdrop-blur-md self-start text-[#89f5e7]">
              <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
              <span className="font-label-sm tracking-wide font-bold">AI Budget Travel Engine 3.2</span>
            </div>

            <h1 className="font-headline-lg-mobile md:font-headline-lg text-white leading-tight mt-0.5 drop-shadow-sm">
              Plan Smarter. Travel Better. Spend Wisely.
            </h1>

            <p className="font-body-md text-white/90 max-w-xl leading-relaxed">
              TripWise creates custom, day-by-day travel itineraries tuned strictly to your budget and preferred currency — from stays to local cafés.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('plan-trip')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#008378] text-white font-label-lg shadow-lg hover:bg-primary active:scale-95 transition-all cursor-pointer ring-1 ring-white/20"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                <span>Plan My Trip</span>
              </button>

              <a
                href="#features"
                className="inline-flex items-center justify-center h-12 px-5 rounded-full bg-[#131b2e]/50 hover:bg-[#131b2e]/70 border border-white/30 backdrop-blur-md text-white font-label-md active:scale-95 transition-all cursor-pointer"
              >
                Explore Features
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof Bar */}
      <div className="flex items-center justify-between p-4 bg-[#f2f3ff] rounded-2xl shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-[11px] font-bold ring-2 ring-white shadow-xs">JD</div>
            <div className="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center text-white text-[11px] font-bold ring-2 ring-white shadow-xs">ML</div>
            <div className="w-8 h-8 rounded-full bg-[#fea619] flex items-center justify-center text-[#684000] text-[11px] font-bold ring-2 ring-white shadow-xs">SK</div>
          </div>
          <div className="flex flex-col ml-1">
            <span className="font-label-sm text-[#131b2e] leading-tight font-bold">140,000+ travelers</span>
            <span className="font-body-sm text-[#3d4947] text-[11px]">across 64 countries</span>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-xs">
          <span className="material-symbols-outlined text-[18px] text-[#fea619] material-fill">star</span>
          <span className="font-label-sm text-[#131b2e] font-bold">4.9 / 5</span>
        </div>
      </div>

      {/* Quick Destination Inspiration Chips */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-headline-sm text-[#131b2e]">Popular Budget Escapes</span>
          <span className="font-label-sm text-primary font-bold">Live Fares</span>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 -mx-4 px-4 no-scrollbar">
          {popularEscapes.map((item) => (
            <button
              key={item.city}
              onClick={() => onNavigate('plan-trip', item.country)}
              className="flex-shrink-0 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white shadow-xs border border-[#eaedff] hover:border-primary active:bg-[#f2f3ff] transition-all cursor-pointer group"
              type="button"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${item.dotColor}`} />
              <span className="font-label-md text-[#131b2e] group-hover:text-primary">{item.city}</span>
              <span className="font-label-sm px-2 py-0.5 rounded-full bg-[#eaedff] text-primary font-bold">
                {item.cost}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Feature Showcase Grid */}
      <div className="flex flex-col gap-3 pt-2" id="features">
        <div className="flex flex-col">
          <span className="font-label-sm text-primary uppercase tracking-wider font-bold">Engine Capabilities</span>
          <h2 className="font-headline-md text-[#131b2e]">Precision Travel, Zero Friction</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="flex flex-col p-4 rounded-2xl bg-white shadow-xs border border-[#eaedff]/60 hover:shadow-md transition-shadow gap-1"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1 ${cap.bgClass}`}>
                <span className="material-symbols-outlined text-[22px]">{cap.icon}</span>
              </div>
              <span className="font-headline-sm text-[#131b2e] leading-tight">{cap.title}</span>
              <p className="font-body-sm text-[#3d4947] mt-1 text-[13px] leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Featured Paris Planner Prompt Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#008378] to-primary text-white p-6 shadow-xl flex flex-col gap-4 mt-2">
        <div className="absolute -right-6 -bottom-6 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px] text-[#89f5e7]">flight_takeoff</span>
          <span className="font-label-sm uppercase tracking-wider text-[#89f5e7] font-bold">
            Featured Destination
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-headline-md text-white">Ready for Paris, France?</h3>
          <p className="font-body-sm text-[#f4fffc]/90">
            Explore our curated 5-day Paris itinerary with bakery routes, Louvre slots, and Navigo metro estimates.
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className="font-label-sm text-[#89f5e7] opacity-90">Estimated Total Budget</span>
            <span className="font-currency-stat text-white">
              €1,150 <span className="font-body-sm opacity-80">/ 5 days</span>
            </span>
          </div>

          <button
            onClick={() => onNavigate('active-itinerary')}
            className="inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-full bg-white text-primary font-label-lg shadow-md hover:bg-[#f4fffc] active:scale-95 transition-all cursor-pointer"
            type="button"
          >
            <span>Open Itinerary</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
