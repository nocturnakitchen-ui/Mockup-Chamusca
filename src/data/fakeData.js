export const currentUser = {
  name: 'Carlos',
  lastName: 'García',
  initials: 'CG',
  phone: '+502 5555-1234',
};

export const nearbyGames = [
  {
    id: 1,
    campName: 'Estadio La Pedrera',
    neighborhood: 'Zona 10, Guatemala',
    time: 'Hoy · 7:00 PM',
    price: 45,
    totalSlots: 10,
    takenSlots: 7,
    sport: 'Fútbol 7',
  },
  {
    id: 2,
    campName: 'Campo Cayalá',
    neighborhood: 'Zona 16, Guatemala',
    time: 'Hoy · 9:00 PM',
    price: 45,
    totalSlots: 10,
    takenSlots: 4,
    sport: 'Fútbol 7',
  },
  {
    id: 3,
    campName: 'Cancha Miraflores',
    neighborhood: 'Zona 11, Guatemala',
    time: 'Mañana · 6:00 AM',
    price: 45,
    totalSlots: 10,
    takenSlots: 9,
    sport: 'Fútbol 7',
  },
];

export const exploreCamps = [
  {
    id: 1,
    name: 'Estadio La Pedrera',
    distance: '1.2 km',
    nextGame: 'Hoy 7:00 PM',
    rating: 4.8,
    reviews: 124,
    colorA: '#0D3B1E',
    colorB: '#1B5E35',
    emoji: '🏟️',
  },
  {
    id: 2,
    name: 'Campo Cayalá',
    distance: '2.4 km',
    nextGame: 'Hoy 9:00 PM',
    rating: 4.6,
    reviews: 89,
    colorA: '#1B5E35',
    colorB: '#2D6A4F',
    emoji: '⚽',
  },
  {
    id: 3,
    name: 'Cancha Miraflores',
    distance: '3.1 km',
    nextGame: 'Mañana 6:00 AM',
    rating: 4.5,
    reviews: 67,
    colorA: '#2D6A4F',
    colorB: '#40916C',
    emoji: '🌿',
  },
];

export const gameDetail = {
  id: 1,
  campName: 'Estadio La Pedrera',
  location: 'Zona 10, Ciudad de Guatemala',
  date: 'Sábado 31 Mayo',
  time: '7:00 PM',
  price: 45,
  totalSlots: 10,
  sport: 'Fútbol 7',
  waitlist: 2,
  players: [
    { initials: 'CG', color: '#0D3B1E', name: 'Carlos G.' },
    { initials: 'AL', color: '#1B5E35', name: 'Ana L.' },
    { initials: 'PM', color: '#2D6A4F', name: 'Pedro M.' },
    { initials: 'SR', color: '#40916C', name: 'Sofía R.' },
    { initials: 'DH', color: '#52B788', name: 'Diego H.' },
    { initials: 'MC', color: '#0D3B1E', name: 'María C.' },
    { initials: 'JA', color: '#1B5E35', name: 'Javier A.' },
  ],
};

export const myGames = [
  {
    id: 1,
    campName: 'Estadio La Pedrera',
    date: 'Sáb 24 Mayo · 7:00 PM',
    status: 'Jugado',
    rating: 5,
  },
  {
    id: 2,
    campName: 'Campo Cayalá',
    date: 'Mié 21 Mayo · 9:00 PM',
    status: 'Jugado',
    rating: 4,
  },
  {
    id: 3,
    campName: 'Estadio La Pedrera',
    date: 'Sáb 31 Mayo · 7:00 PM',
    status: 'Reservado',
    rating: null,
  },
];

export const adminStats = {
  totalGames: 3,
  totalBookings: 24,
  revenue: 1080,
};

export const adminGames = [
  {
    id: 1,
    time: '7:00 AM',
    camp: 'Cancha A',
    takenSlots: 10,
    totalSlots: 10,
    status: 'Confirmado',
    revenue: 450,
    occupancy: 100,
  },
  {
    id: 2,
    time: '10:00 AM',
    camp: 'Cancha B',
    takenSlots: 8,
    totalSlots: 10,
    status: 'Confirmado',
    revenue: 360,
    occupancy: 80,
  },
  {
    id: 3,
    time: '7:00 PM',
    camp: 'Cancha A',
    takenSlots: 6,
    totalSlots: 10,
    status: 'Abierto',
    revenue: 270,
    occupancy: 60,
  },
];
