import { TripPlan } from '../types/travel';

export const INITIAL_TRIPS: TripPlan[] = [
  {
    id: 'paris-france',
    destination: 'Paris, France',
    country: 'France',
    region: 'Western Europe',
    departure: 'Meerut, India',
    durationDays: 5,
    travelers: 2,
    style: 'balanced',
    transportPreference: 'public',
    preferences: ['History & Culture', 'Food & Bistros', 'Budget-friendly', 'Photography'],
    totalBudgetEUR: 1150,
    originalTargetBudgetEUR: 1200,
    savedEUR: 50,
    status: 'upcoming',
    daysUntil: 18,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvnemR7rKsRtrywboPuBpS3UjoBldtiABmn61PBpwoa-FGRfSvEfaKVOzaX0Xly40aHDI_lWz9Q5uItcYlC0UBVLR6iF-eCCyGwtYOq17G_4TZd_Pjhfij3cuq7rj1BG7f26Za0gQUz7nzl5K8b0eH-6pyqmph0Ft8oCRBUCnWB-asUOYgrW1mn3yb0Q8cnaiUzLgDeva0mSxQ8cTCBvv5kD6TjxLyOr1OnzuUj1NdIe8AMlYmRGWaZA',
    versionTag: 'AI Plan v3.2 (Optimized)',
    createdAt: 'Oct 14, 2024',
    budgetBreakdown: {
      lodgingEUR: 540,
      lodgingPercent: 47,
      diningEUR: 270,
      diningPercent: 23,
      activitiesEUR: 160,
      activitiesPercent: 14,
      transitEUR: 110,
      transitPercent: 10,
      shoppingBufferEUR: 70,
      shoppingBufferPercent: 6
    },
    optimizerAlert: {
      title: 'AI Budget Optimizer',
      description: 'Day 3 Louvre + Seine Cruise is near daily cap. Swapping private cab for Metro Line 1 saves €24 with identical transit time.',
      savingEUR: 24,
      applied: false
    },
    accommodation: {
      id: 'hotel-st-germain',
      name: 'Hôtel Saint-Germain Bohème',
      neighborhood: '6th Arrondissement • Latin Quarter',
      city: 'Paris',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYDtyKY5j8tnwIueyIZYaguXDa-trN5iVHF-ZJP2qfe2xZhhooWMJtkzPKcpO-jA2E1Y_SMURk_J4_plMJQIaL83pMTwxNcttIE_iWWomC9svU15a7wq6QDTA8ha4L2lWe9-O8nYLhDh-XTZtu-4ZFv_ziX8z9F6Nph-TIGC7vOL59CIUyg9Hxybv_LThoLAZpkJRqIh0JX75VTMpmv7zXMfr7RKDf3Bw0pcgIRFVoOqO9PPJRtKJaJQ',
      rating: 4.8,
      reviewsCount: 320,
      nightlyRateEUR: 108,
      totalNights: 5,
      perks: 'Includes artisan breakfast & free metro access',
      badge: 'Top Value'
    },
    highlights: [
      {
        id: 'louvre',
        name: 'The Louvre & Tuileries Garden',
        category: 'Culture & History',
        duration: '3.5 hrs duration',
        costEUR: 17,
        slotNote: 'Pre-booked morning slot',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4AZrcDm4iRsAAuwceRFQRjm1_sGER1qqK43Zxgx5j0dWFOOlfq4iSIXzixYDQpawp7iu90ZIacTB4HFeIwUmYCOTgVlpM4l91vmDqX3pxeeIXwEXgCAI77SiLShIzRs1vR4U8Tt4SHCsqSXqgF9VQtap9bLcwAmJO2TWAx7gc7QhwI6CpGYdlU8XqxO5jA7dkX48-POQhmJTDR7NjoSGAebgSCzjDkNr1ShKz9xYyEYMvJ8Ltmz4DXg',
        inItinerary: true
      },
      {
        id: 'sainte-chapelle',
        name: 'Sainte-Chapelle & Île de la Cité',
        category: 'Gothic Architecture',
        duration: '1.5 hrs',
        costEUR: 11.5,
        slotNote: 'Stained glass afternoon light',
        icon: 'church',
        inItinerary: true
      }
    ],
    diningSpotlight: {
      id: 'le-consulat',
      name: 'Le Consulat & Montmartre Bistro',
      category: 'French Classics',
      priceLevel: '€€',
      rating: 4.7,
      description: 'Famous rustic onion soup, fresh butter croissants, and authentic café au lait under €18 per couple.',
      location: 'Rue Norvins, 18th Arr.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmjjyAzwfqra9QEAahInxeUgygO64wO6p8mwubbbJubjH7fbWoqxuyHiPM13MPyaZhG7-uAj6rtYK1dPXbt0hO5E1EWYKuxA9fHb4_WIrqPlAvDQelws82IPq6b14HUB2-AmSMOg98zh4Ex4rDLgBL2yHqqTMIjFcMb01M3vm_1dNLmsKsEUumjEIz_Wpmr3q0tNTUL2IGwUt4erB5FtW28PxlpFmG5qA9Rog2KWiczZry9ew3WzpMBA',
      tag: 'Historic Spot'
    },
    days: [
      {
        dayNumber: 1,
        theme: 'Arrival, Montmartre & Sunset Vista',
        dayBudgetEUR: 184,
        stops: [
          {
            id: 'p1-1',
            time: '09:30 AM',
            costEUR: 2.1,
            title: 'Gare du Nord Arrival & Metro 4 to Montmartre',
            note: 'Fast transit with Paris Navigo Easy card',
            category: 'transit',
            colorClass: 'bg-primary'
          },
          {
            id: 'p1-2',
            time: '11:30 AM',
            costEUR: 22.0,
            title: 'Check-in & Café Lunch at Le Consulat',
            note: 'Outdoor terrace seating with artisanal pastries',
            category: 'food',
            colorClass: 'bg-secondary-container'
          },
          {
            id: 'p1-3',
            time: '02:00 PM',
            costEUR: 0,
            isFree: true,
            title: 'Basilique du Sacré-Cœur & Artists Square',
            note: 'Panoramic view of Paris skyline from dome terrace',
            category: 'activity',
            colorClass: 'bg-tertiary'
          },
          {
            id: 'p1-4',
            time: '06:30 PM',
            costEUR: 12.0,
            title: 'Golden Hour Seine Promenade & Crêpe Tasting',
            note: 'Walk from Pont des Arts towards Île Saint-Louis',
            category: 'leisure',
            colorClass: 'bg-primary-container'
          }
        ]
      },
      {
        dayNumber: 2,
        theme: 'Latin Quarter, Sorbonne & Luxembourg Gardens',
        dayBudgetEUR: 195,
        stops: [
          {
            id: 'p2-1',
            time: '09:00 AM',
            costEUR: 4.5,
            title: 'Café & Pain au Chocolat on Rue Mouffetard',
            note: 'Local morning market atmosphere with warm baguettes',
            category: 'food',
            colorClass: 'bg-secondary-container'
          },
          {
            id: 'p2-2',
            time: '10:30 AM',
            costEUR: 11.5,
            title: 'Panthéon Tour & Crypt of Luminaries',
            note: 'Foucault pendulum demonstration & quiet crypt walks',
            category: 'activity',
            colorClass: 'bg-tertiary'
          },
          {
            id: 'p2-3',
            time: '01:30 PM',
            costEUR: 0,
            isFree: true,
            title: 'Picnic in Jardin du Luxembourg & Medici Fountain',
            note: 'Iconic green metal chairs under chestnut trees',
            category: 'leisure',
            colorClass: 'bg-tertiary-fixed-dim'
          },
          {
            id: 'p2-4',
            time: '07:00 PM',
            costEUR: 32.0,
            title: 'Bouillon Chartier Saint-Germain Dinner',
            note: 'Classic duck confit and profiteroles at historic prices',
            category: 'food',
            colorClass: 'bg-secondary-container'
          }
        ]
      },
      {
        dayNumber: 3,
        theme: 'Louvre Art Masterpieces & Seine River Sunset',
        dayBudgetEUR: 215,
        stops: [
          {
            id: 'p3-1',
            time: '09:00 AM',
            costEUR: 17.0,
            title: 'Louvre Museum Priority Morning Entry',
            note: 'Mona Lisa, Winged Victory & Venus de Milo tour',
            category: 'activity',
            colorClass: 'bg-primary'
          },
          {
            id: 'p3-2',
            time: '01:00 PM',
            costEUR: 14.5,
            title: 'Tuileries Gardens Bakery Lunch',
            note: 'Gourmet jambon-beurre sandwich and lemon tart',
            category: 'food',
            colorClass: 'bg-secondary-container'
          },
          {
            id: 'p3-3',
            time: '03:30 PM',
            costEUR: 2.1,
            title: 'Metro 1 to Palais Garnier & Haussmann Walk',
            note: 'Architectural stroll past Galeries Lafayette rooftop',
            category: 'transit',
            colorClass: 'bg-primary'
          },
          {
            id: 'p3-4',
            time: '07:30 PM',
            costEUR: 16.0,
            title: 'Vedettes du Pont Neuf Twilight Cruise',
            note: 'Illuminated Eiffel Tower sparkle from the water',
            category: 'leisure',
            colorClass: 'bg-tertiary'
          }
        ]
      },
      {
        dayNumber: 4,
        theme: 'Le Marais, Place des Vosges & Vintage Thrift',
        dayBudgetEUR: 180,
        stops: [
          {
            id: 'p4-1',
            time: '10:00 AM',
            costEUR: 0,
            isFree: true,
            title: 'Historic Courtyards of Le Marais Stroll',
            note: 'Hôtel de Sully secret portal to Place des Vosges',
            category: 'leisure',
            colorClass: 'bg-tertiary'
          },
          {
            id: 'p4-2',
            time: '12:30 PM',
            costEUR: 9.5,
            title: 'L’As du Fallafel on Rue des Rosiers',
            note: 'World-famous special pita sandwich with roasted eggplant',
            category: 'food',
            colorClass: 'bg-secondary-container'
          },
          {
            id: 'p4-3',
            time: '03:00 PM',
            costEUR: 14.0,
            title: 'Picasso National Museum & Marais Boutiques',
            note: 'Grand 17th-century mansion gallery',
            category: 'activity',
            colorClass: 'bg-primary'
          },
          {
            id: 'p4-4',
            time: '08:00 PM',
            costEUR: 26.0,
            title: 'Bistro Wine & Cheese Board near Canal Saint-Martin',
            note: 'Relaxed riverside ambiance with local Parisian youth',
            category: 'food',
            colorClass: 'bg-secondary-container'
          }
        ]
      },
      {
        dayNumber: 5,
        theme: 'Eiffel Tower Trocadéro & Farewell Café',
        dayBudgetEUR: 160,
        stops: [
          {
            id: 'p5-1',
            time: '08:30 AM',
            costEUR: 0,
            isFree: true,
            title: 'Trocadéro Sunrise Eiffel Tower Photoshoot',
            note: 'Crowd-free morning vantage with soft golden glow',
            category: 'activity',
            colorClass: 'bg-primary'
          },
          {
            id: 'p5-2',
            time: '11:00 AM',
            costEUR: 18.0,
            title: 'Champ de Mars Brunch & Souvenir Selection',
            note: 'Artisanal macarons and commemorative print postcards',
            category: 'food',
            colorClass: 'bg-secondary-container'
          },
          {
            id: 'p5-3',
            time: '02:30 PM',
            costEUR: 11.4,
            title: 'RER B Express Transit to Airport / Hub',
            note: 'Direct rail link avoiding highway traffic congestion',
            category: 'transit',
            colorClass: 'bg-primary'
          }
        ]
      }
    ]
  },
  {
    id: 'bali-indonesia',
    destination: 'Bali, Indonesia',
    country: 'Indonesia',
    region: 'Southeast Asia',
    departure: 'Delhi, India',
    durationDays: 7,
    travelers: 1,
    style: 'budget',
    transportPreference: 'mixed',
    preferences: ['Nature', 'Beaches', 'Budget-friendly', 'Adventure'],
    totalBudgetEUR: 627,
    originalTargetBudgetEUR: 680,
    savedEUR: 53,
    status: 'upcoming',
    daysUntil: 42,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsh-oDKCbGlCvTjwL40tAbVHKZN9VYF7_Erm-Jy2ZXYAxXuN0Jfi4-yRn3dnDjD5e1sKljHHN_pXduit64dCxMEv7qAU066iVe6dXpPPofxzwZPJDvYzPCUK0efC53Qq7fHCh4PsIYp4b_skoWMyaeH_yjcF-JcFlEGsbntogQViRW-qG4Sb4Ajvj8gMPwJaN_uqNthzuU7rlhQ-UdO3EbAoNhdsApjaHhnO8Xo-lUbkfCqxaE-tXHmA',
    versionTag: 'AI Plan v2.1',
    createdAt: 'Sep 28, 2024',
    budgetBreakdown: {
      lodgingEUR: 210,
      lodgingPercent: 33,
      diningEUR: 155,
      diningPercent: 25,
      activitiesEUR: 130,
      activitiesPercent: 21,
      transitEUR: 82,
      transitPercent: 13,
      shoppingBufferEUR: 50,
      shoppingBufferPercent: 8
    },
    accommodation: {
      id: 'ubud-sanctuary',
      name: 'Ubud Rice Field Villa & Spa',
      neighborhood: 'Jalan Hanoman • Ubud',
      city: 'Bali',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsh-oDKCbGlCvTjwL40tAbVHKZN9VYF7_Erm-Jy2ZXYAxXuN0Jfi4-yRn3dnDjD5e1sKljHHN_pXduit64dCxMEv7qAU066iVe6dXpPPofxzwZPJDvYzPCUK0efC53Qq7fHCh4PsIYp4b_skoWMyaeH_yjcF-JcFlEGsbntogQViRW-qG4Sb4Ajvj8gMPwJaN_uqNthzuU7rlhQ-UdO3EbAoNhdsApjaHhnO8Xo-lUbkfCqxaE-tXHmA',
      rating: 4.9,
      reviewsCount: 198,
      nightlyRateEUR: 30,
      totalNights: 7,
      perks: 'Infinity pool over jungle valley, fresh smoothie bowls',
      badge: 'Eco Retreat'
    },
    highlights: [
      {
        id: 'tegallalang',
        name: 'Tegallalang Rice Terraces Trek',
        category: 'Eco & Adventure',
        duration: '2.5 hrs',
        costEUR: 4,
        slotNote: 'Morning fog sunrise trail',
        inItinerary: true
      },
      {
        id: 'tirta-empul',
        name: 'Tirta Empul Holy Water Temple',
        category: 'Cultural Blessing',
        duration: '2.0 hrs',
        costEUR: 3.5,
        slotNote: 'Traditional sarong provided',
        icon: 'temple_buddhist',
        inItinerary: true
      }
    ],
    diningSpotlight: {
      id: 'warung-biah-biah',
      name: 'Warung Biah Biah Ubud',
      category: 'Balinese Tapas',
      priceLevel: '€',
      rating: 4.8,
      description: 'Authentic nasi campur, banana leaf steamed fish, and iced ginger lemongrass tea for under €5.',
      location: 'Ubud Central, Gianyar',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsh-oDKCbGlCvTjwL40tAbVHKZN9VYF7_Erm-Jy2ZXYAxXuN0Jfi4-yRn3dnDjD5e1sKljHHN_pXduit64dCxMEv7qAU066iVe6dXpPPofxzwZPJDvYzPCUK0efC53Qq7fHCh4PsIYp4b_skoWMyaeH_yjcF-JcFlEGsbntogQViRW-qG4Sb4Ajvj8gMPwJaN_uqNthzuU7rlhQ-UdO3EbAoNhdsApjaHhnO8Xo-lUbkfCqxaE-tXHmA',
      tag: 'Locals Choice'
    },
    days: [
      {
        dayNumber: 1,
        theme: 'Ubud Arrival & Campuhan Ridge Walk',
        dayBudgetEUR: 65,
        stops: [
          {
            id: 'b1-1',
            time: '10:00 AM',
            costEUR: 14.0,
            title: 'Airport Transfer to Ubud via Bluebird Taxi',
            note: 'Fixed price scenic drive past silver artisan villages',
            category: 'transit',
            colorClass: 'bg-primary'
          },
          {
            id: 'b1-2',
            time: '01:00 PM',
            costEUR: 6.0,
            title: 'Organic Dragonfruit Bowls at Clear Café',
            note: 'Floor seating with lotus pond view',
            category: 'food',
            colorClass: 'bg-secondary-container'
          },
          {
            id: 'b1-3',
            time: '04:30 PM',
            costEUR: 0,
            isFree: true,
            title: 'Campuhan Ridge Walk Sunset Stroll',
            note: 'Breathtaking hills between two jungle rivers',
            category: 'activity',
            colorClass: 'bg-tertiary'
          }
        ]
      }
    ]
  },
  {
    id: 'tokyo-japan',
    destination: 'Tokyo & Kyoto, Japan',
    country: 'Japan',
    region: 'East Asia',
    departure: 'Mumbai, India',
    durationDays: 9,
    travelers: 2,
    style: 'comfort',
    transportPreference: 'public',
    preferences: ['History & Culture', 'Food & Bistros', 'Photography', 'Shopping'],
    totalBudgetEUR: 1450,
    originalTargetBudgetEUR: 1520,
    savedEUR: 70,
    status: 'completed',
    daysUntil: 0,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmjSmOcQ4hC8c5kmdy25jVF2YBb_FVgsGznCByC6R8Ka-ZrJOoYVRFeZwRXAY7kJc_ExyqYpPX9sJBuWNCjPD-Ll9FJuZygg3SrlCpHWk85_cf8UkmzlA006e6GMcg_3tdJIVtI0-_rgIipQ13EC4OaIJ660z7DSOQXWSuC8JuzKkJXU51ps2STjszlx_OE6Sl_wHBYh31rrPsB5_yXrpWoQvEGPQ7cKkGoBLKHuZ6CaqgCQp51KDLLg',
    versionTag: 'AI Plan v1.9',
    createdAt: 'Sep 12, 2024',
    budgetBreakdown: {
      lodgingEUR: 680,
      lodgingPercent: 47,
      diningEUR: 390,
      diningPercent: 27,
      activitiesEUR: 175,
      activitiesPercent: 12,
      transitEUR: 145,
      transitPercent: 10,
      shoppingBufferEUR: 60,
      shoppingBufferPercent: 4
    },
    accommodation: {
      id: 'hotel-gracery-shinjuku',
      name: 'Hotel Gracery Shinjuku',
      neighborhood: 'Kabukicho • Shinjuku',
      city: 'Tokyo',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmjSmOcQ4hC8c5kmdy25jVF2YBb_FVgsGznCByC6R8Ka-ZrJOoYVRFeZwRXAY7kJc_ExyqYpPX9sJBuWNCjPD-Ll9FJuZygg3SrlCpHWk85_cf8UkmzlA006e6GMcg_3tdJIVtI0-_rgIipQ13EC4OaIJ660z7DSOQXWSuC8JuzKkJXU51ps2STjszlx_OE6Sl_wHBYh31rrPsB5_yXrpWoQvEGPQ7cKkGoBLKHuZ6CaqgCQp51KDLLg',
      rating: 4.7,
      reviewsCount: 840,
      nightlyRateEUR: 95,
      totalNights: 9,
      perks: 'Steps to JR Shinjuku Station, Godzilla head terrace view',
      badge: 'City Center'
    },
    highlights: [
      {
        id: 'sensoji',
        name: 'Senso-ji Temple & Nakamise Dori',
        category: 'Ancient Shrine',
        duration: '2.5 hrs',
        costEUR: 0,
        slotNote: 'Free entrance, incense ritual',
        icon: 'temple_buddhist',
        inItinerary: true
      },
      {
        id: 'shibuya-sky',
        name: 'Shibuya Sky Observation Deck',
        category: '360° Panorama',
        duration: '1.5 hrs',
        costEUR: 15,
        slotNote: 'Golden hour reserved ticket',
        inItinerary: true
      }
    ],
    diningSpotlight: {
      id: 'ichiran-shibuya',
      name: 'Ichiran Shibuya Tonkotsu Ramen',
      category: 'Japanese Ramen',
      priceLevel: '€€',
      rating: 4.8,
      description: 'Private flavor-focus booths with customizable rich pork broth and handmade noodles.',
      location: 'Shibuya Crossing, Tokyo',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmjSmOcQ4hC8c5kmdy25jVF2YBb_FVgsGznCByC6R8Ka-ZrJOoYVRFeZwRXAY7kJc_ExyqYpPX9sJBuWNCjPD-Ll9FJuZygg3SrlCpHWk85_cf8UkmzlA006e6GMcg_3tdJIVtI0-_rgIipQ13EC4OaIJ660z7DSOQXWSuC8JuzKkJXU51ps2STjszlx_OE6Sl_wHBYh31rrPsB5_yXrpWoQvEGPQ7cKkGoBLKHuZ6CaqgCQp51KDLLg',
      tag: 'Must Try'
    },
    days: [
      {
        dayNumber: 1,
        theme: 'Asakusa Historic District & Akihabara Electronics',
        dayBudgetEUR: 130,
        stops: [
          {
            id: 't1-1',
            time: '09:00 AM',
            costEUR: 0,
            isFree: true,
            title: 'Senso-ji Temple Morning Prayer',
            note: 'Oldest temple in Tokyo with giant red lantern',
            category: 'activity',
            colorClass: 'bg-primary'
          },
          {
            id: 't1-2',
            time: '12:00 PM',
            costEUR: 12.0,
            title: 'Asakusa Ningyo-yaki & Tempura Bowl Lunch',
            note: 'Crispy sesame oil fried prawns over warm rice',
            category: 'food',
            colorClass: 'bg-secondary-container'
          }
        ]
      }
    ]
  }
];
