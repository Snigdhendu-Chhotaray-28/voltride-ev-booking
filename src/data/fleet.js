export const VEHICLE_CLASSES = [
  {
    id: 'sedan',
    label: 'Sedan',
    pricePerHr: 18,
    rangeKm: 420,
    models: [
      {
        id: 'volt-s1',
        name: 'Volt S1 Performance',
        type: 'Sedan',
        battery: 94,
        range: 395,
        distance: '0.4 km away',
        station: 'Central Metro Hub • Bay 03',
        pricePerHr: 18,
        chargeSpeed: '150 kW',
        seats: 5,
      },
      {
        id: 'volt-s1-lite',
        name: 'Volt S1 City Touring',
        type: 'Sedan',
        battery: 88,
        range: 360,
        distance: '0.9 km away',
        station: 'Innovation Park • Bay 07',
        pricePerHr: 15,
        chargeSpeed: '120 kW',
        seats: 5,
      },
    ],
  },
  {
    id: 'suv',
    label: 'SUV',
    pricePerHr: 24,
    rangeKm: 480,
    models: [
      {
        id: 'volt-x9',
        name: 'Volt X9 Dual Motor',
        type: 'SUV',
        battery: 97,
        range: 465,
        distance: '0.6 km away',
        station: 'Skyline Plaza • Bay 01',
        pricePerHr: 24,
        chargeSpeed: '220 kW',
        seats: 7,
      },
    ],
  },
  {
    id: 'city',
    label: 'City',
    pricePerHr: 11,
    rangeKm: 280,
    models: [
      {
        id: 'volt-c2',
        name: 'Volt C2 Compact',
        type: 'City',
        battery: 91,
        range: 255,
        distance: '0.2 km away',
        station: 'Riverside Dock • Bay 12',
        pricePerHr: 11,
        chargeSpeed: '80 kW',
        seats: 4,
      },
    ],
  },
];

export const PICKUP_LOCATIONS = [
  'Central Metro Hub',
  'Skyline Plaza Station',
  'Airport Terminal 2 EV Deck',
  'Innovation Park Gate A',
  'Riverside Dock',
];

export const ALL_VEHICLES = VEHICLE_CLASSES.flatMap((c) => c.models);

export const HERO_STATS = [
  { value: '98%', label: 'Avg Fleet Battery' },
  { value: '480 km', label: 'Max Single Charge' },
  { value: '< 30s', label: 'Instant Unlock' },
];
