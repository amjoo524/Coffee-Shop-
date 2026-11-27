export type NoiseLevel = 'Quiet' | 'Medium' | 'Lively';

export type ZoneName = 'Work/Quiet' | 'Social' | 'Window' | 'Takeaway';

export interface Zone {
  id: string;
  name: ZoneName | string;
  totalSeats: number;
  occupiedSeats: number;
  activeHolds: number;
  noiseLevel: NoiseLevel;
  waitMinutes: number;
  hasPower: boolean;
  updatedMinutesAgo: number;
  isStale?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  note?: string;
  price: number;
  isAvailable: boolean;
}