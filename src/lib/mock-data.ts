import { MenuCategory, MenuItem, Zone } from '@/types';
import { MockOrder } from '@/types/order';

export const CAFE_INFO = {
  name: 'Koh-e-Cup Cafe',
  tagline: 'Fresh espresso, quiet corners & live seat check before you step out.',
  todayHours: '8:00 AM – 10:00 PM',
  locationLabel: 'Gilgit-Baltistan',
  address: 'Main Bazaar Road, Jutial / Gilgit',
  phone: '+92 5811 450000',
};

export const MOCK_ZONES: Zone[] = [
  {
    id: 'zone-work',
    name: 'Work/Quiet',
    totalSeats: 10,
    occupiedSeats: 4,
    activeHolds: 2,
    noiseLevel: 'Quiet',
    waitMinutes: 5,
    hasPower: true,
    updatedMinutesAgo: 2,
  },
  {
    id: 'zone-social',
    name: 'Social',
    totalSeats: 12,
    occupiedSeats: 7,
    activeHolds: 1,
    noiseLevel: 'Medium',
    waitMinutes: 7,
    hasPower: false,
    updatedMinutesAgo: 3,
  },
  {
    id: 'zone-window',
    name: 'Window',
    totalSeats: 6,
    occupiedSeats: 5,
    activeHolds: 1,
    noiseLevel: 'Quiet',
    waitMinutes: 5,
    hasPower: true,
    updatedMinutesAgo: 1,
  },
  {
    id: 'zone-takeaway',
    name: 'Takeaway',
    totalSeats: 0,
    occupiedSeats: 0,
    activeHolds: 0,
    noiseLevel: 'Lively',
    waitMinutes: 4,
    hasPower: false,
    updatedMinutesAgo: 2,
  },
];

export const MOCK_CATEGORIES: MenuCategory[] = [
  { id: 'cat-espresso', name: 'Espresso', sortOrder: 1 },
  { id: 'cat-cold', name: 'Cold', sortOrder: 2 },
  { id: 'cat-bakery', name: 'Bakery', sortOrder: 3 },
];

export const MOCK_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-1',
    categoryId: 'cat-espresso',
    name: 'Classic Cappuccino',
    note: 'Rich double shot with velvety micro-foam',
    price: 550,
    isAvailable: true,
  },
  {
    id: 'item-2',
    categoryId: 'cat-espresso',
    name: 'Flat White',
    note: 'Smooth espresso balanced with warm milk',
    price: 580,
    isAvailable: true,
  },
  {
    id: 'item-3',
    categoryId: 'cat-cold',
    name: 'Iced Americano',
    note: 'Chilled over ice for crisp refreshment',
    price: 480,
    isAvailable: true,
  },
  {
    id: 'item-4',
    categoryId: 'cat-bakery',
    name: 'Butter Croissant',
    note: 'Flaky, golden layers baked fresh',
    price: 420,
    isAvailable: true,
  },
];

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: 'ORD-104',
    customerName: 'Bilal Ahmed',
    phone: '0300-5550192',
    pickupTime: 'ASAP (~10-15 min)',
    paymentMethod: 'COD',
    zoneName: 'Work/Quiet',
    heldSeats: 2,
    status: 'Received',
    createdMinutesAgo: 2,
    items: [
      { name: 'Flat White', qty: 1, price: 580 },
      { name: 'Butter Croissant', qty: 1, price: 420 },
    ],
    total: 1000,
  },
  {
    id: 'ORD-103',
    customerName: 'Sana Karim',
    phone: '0312-4409811',
    pickupTime: 'In 20 minutes',
    paymentMethod: 'COUNTER',
    zoneName: 'Window',
    heldSeats: 1,
    status: 'Preparing',
    createdMinutesAgo: 7,
    items: [{ name: 'Classic Cappuccino', qty: 2, price: 550 }],
    total: 1100,
  },
  {
    id: 'ORD-102',
    customerName: 'Daniyal Baig',
    phone: '0345-8812304',
    pickupTime: 'ASAP (~10-15 min)',
    paymentMethod: 'COD',
    zoneName: 'Takeaway',
    heldSeats: 0,
    status: 'Ready',
    createdMinutesAgo: 12,
    items: [{ name: 'Iced Americano', qty: 2, price: 480 }],
    total: 960,
  },
];